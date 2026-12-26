const API = "http://localhost:4000/api/v1";

async function req(path, { method = "GET", token, body, form } = {}) {
  const headers = {};
  if (token) headers.Authorization = `Bearer ${token}`;
  let payload;
  if (form) payload = form;
  else if (body) {
    headers["Content-Type"] = "application/json";
    payload = JSON.stringify(body);
  }
  const res = await fetch(`${API}${path}`, { method, headers, body: payload });
  const text = await res.text();
  let json;
  try {
    json = JSON.parse(text);
  } catch {
    json = { raw: text };
  }
  return { status: res.status, json };
}

async function otp(phone, purpose) {
  const r = await req("/auth/otp/request", { method: "POST", body: { phone, purpose } });
  if (!r.json.data?.devOtp) throw new Error(`OTP failed ${JSON.stringify(r.json)}`);
  return r.json.data.devOtp;
}

async function register(phone, role, accountKind, displayName) {
  const code = await otp(phone, "register");
  const r = await req("/auth/register", {
    method: "POST",
    body: { phone, otp: code, role, accountKind, displayName },
  });
  if (r.status >= 400) throw new Error(`register ${phone} ${JSON.stringify(r.json)}`);
  return r.json.data.accessToken;
}

function assert(cond, msg) {
  if (!cond) throw new Error(msg);
  console.log("OK", msg);
}

const stamp = Date.now().toString().slice(-8);
const phones = {
  mfr: `91${stamp}01`,
  distSeller: `91${stamp}02`,
  farmer: `91${stamp}03`,
  distBuyer: `91${stamp}04`,
  retBuyer: `91${stamp}05`,
  pending: `91${stamp}06`,
};

const results = [];

try {
  const guest = await req("/buyer/cart");
  assert(guest.status === 401, "no guest checkout / cart");

  const farmerSell = await otp(phones.farmer + "9", "register");
  const farmerSeller = await req("/auth/register", {
    method: "POST",
    body: {
      phone: phones.farmer + "9",
      otp: farmerSell,
      role: "farmer",
      accountKind: "seller",
      displayName: "Farmer Seller",
    },
  });
  assert(farmerSeller.status >= 400, "farmer cannot register as seller");

  const mfr = await register(phones.mfr, "manufacturer", "seller", "Green Mills");
  const pending = await register(phones.pending, "retailer", "seller", "Pending Shop");
  const distSeller = await register(phones.distSeller, "distributor", "seller", "Agri Distro");
  const farmer = await register(phones.farmer, "farmer", "buyer", "Ramesh Farmer");
  const distBuyer = await register(phones.distBuyer, "distributor", "buyer", "Dist Buyer");
  const retBuyer = await register(phones.retBuyer, "retailer", "buyer", "Retail Buyer");

  const cats = await req("/catalog/categories");
  const categoryId = cats.json.data[0].id;

  const unapprovedList = await req("/seller/products", {
    method: "POST",
    token: pending,
    body: {
      categoryId,
      name: "Should Fail",
      unit: "kg",
      moq: 1,
      basePricePaise: 1000,
      quantityAvailable: 5,
    },
  });
  assert(unapprovedList.status === 403, "unapproved seller cannot list");

  async function onboard(token, type, name) {
    await req("/seller/onboarding", {
      method: "PATCH",
      token,
      body: { sellerType: type, legalName: name },
    });
    await req("/seller/bank", {
      method: "POST",
      token,
      body: { accountHolder: name, accountNumber: "1234567890", ifsc: "SBIN0001234" },
    });
    const form = new FormData();
    form.append("file", new Blob(["kyc"], { type: "text/plain" }), "kyc.txt");
    form.append("docType", "kyc");
    const up = await req("/seller/documents", { method: "POST", token, form });
    if (up.status >= 400) throw new Error(`upload ${JSON.stringify(up.json)}`);
    const sub = await req("/seller/submit", { method: "POST", token });
    if (sub.status >= 400) throw new Error(`submit ${JSON.stringify(sub.json)}`);
    return sub.json.data.id;
  }

  const mfrId = await onboard(mfr, "manufacturer", "Green Mills");
  const distId = await onboard(distSeller, "distributor", "Agri Distro");

  const adminOtp = await otp("9999999999", "login");
  const adminLogin = await req("/auth/staff/login", {
    method: "POST",
    body: { phone: "9999999999", password: "Admin@12345", otp: adminOtp },
  });
  if (adminLogin.status >= 400) throw new Error(`admin login ${JSON.stringify(adminLogin.json)}`);
  const admin = adminLogin.json.data.accessToken;
  await req(`/admin/sellers/${mfrId}/approve`, { method: "POST", token: admin });
  await req(`/admin/sellers/${distId}/approve`, { method: "POST", token: admin });

  const listed = await req("/seller/products", {
    method: "POST",
    token: mfr,
    body: {
      categoryId,
      name: "Wheat Seed",
      unit: "kg",
      moq: 2,
      basePricePaise: 5000,
      quantityAvailable: 20,
      priceTiers: [{ minQty: 10, unitPricePaise: 4500 }],
    },
  });
  assert(listed.status < 400 && listed.json.data.status === "live", "approved seller lists without product approval");
  const wheatId = listed.json.data.id;

  const distProduct = await req("/seller/products", {
    method: "POST",
    token: distSeller,
    body: {
      categoryId,
      name: "Urea Bag",
      unit: "bag",
      moq: 1,
      basePricePaise: 30000,
      quantityAvailable: 8,
    },
  });
  const ureaId = distProduct.json.data.id;

  const oos = await req("/seller/products", {
    method: "POST",
    token: mfr,
    body: {
      categoryId,
      name: "Empty Stock",
      unit: "kg",
      moq: 1,
      basePricePaise: 1000,
      quantityAvailable: 0,
    },
  });
  const catalog = await req("/catalog/products");
  assert(
    !catalog.json.data.some((p) => p.id === oos.json.data.id),
    "out-of-stock products hidden",
  );

  const farmerBuy = await req("/buyer/cart", {
    method: "POST",
    token: farmer,
    body: { productId: wheatId, quantity: 2 },
  });
  assert(farmerBuy.status < 400, "farmer can buy from approved seller");

  const distBuyMfr = await req("/buyer/cart", {
    method: "POST",
    token: distBuyer,
    body: { productId: wheatId, quantity: 2 },
  });
  assert(distBuyMfr.status < 400, "distributor buyer can buy from manufacturer");

  const distBuyDist = await req("/buyer/cart", {
    method: "POST",
    token: distBuyer,
    body: { productId: ureaId, quantity: 1 },
  });
  assert(distBuyDist.status === 403, "distributor buyer cannot buy from distributor");

  const retBuyMfr = await req("/buyer/cart", {
    method: "POST",
    token: retBuyer,
    body: { productId: wheatId, quantity: 2 },
  });
  const retBuyDist = await req("/buyer/cart", {
    method: "POST",
    token: retBuyer,
    body: { productId: ureaId, quantity: 1 },
  });
  assert(retBuyMfr.status < 400 && retBuyDist.status < 400, "retailer buyer can buy from manufacturer or distributor");

  await req("/buyer/cart", { method: "POST", token: farmer, body: { productId: ureaId, quantity: 1 } });
  const checkout = await req("/buyer/checkout", {
    method: "POST",
    token: farmer,
    body: {
      address: {
        fullName: "Ramesh Farmer",
        phone: phones.farmer,
        line1: "Farm road 1",
        villageOrCity: "Rampur",
        district: "Meerut",
        state: "Uttar Pradesh",
        pincode: "250001",
        landmark: "Near well",
      },
    },
  });
  assert(checkout.status < 400 && checkout.json.data.orders.length === 2, "multi-seller cart creates separate orders");

  const orderId = checkout.json.data.orders[0].id;
  const cancel = await req(`/buyer/orders/${orderId}/cancel`, {
    method: "POST",
    token: farmer,
    body: { reason: "Changed mind" },
  });
  assert(cancel.status < 400 && cancel.json.data.status === "cancelled", "cancellation inside window works");

  const remaining = checkout.json.data.orders[1].id;
  const replace = await req(`/buyer/orders/${remaining}/replace`, {
    method: "POST",
    token: farmer,
    body: { reason: "Damaged bag" },
  });
  assert(replace.status < 400 && replace.json.data.status === "replacement_requested", "replacement request works");

  const del = await req(`/admin/products/${wheatId}`, { method: "DELETE", token: admin });
  assert(del.status < 400, "admin can delete a product");
  const afterDelete = await req("/catalog/products");
  assert(!afterDelete.json.data.some((p) => p.id === wheatId), "deleted product hidden from catalog");

  console.log("ALL CHECKS PASSED");
} catch (err) {
  console.error("FAIL", err);
  process.exit(1);
}
