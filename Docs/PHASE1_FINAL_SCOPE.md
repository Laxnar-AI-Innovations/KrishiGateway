# KrishiGateway Phase 1 — Finalized Scope

| Field | Detail |
| --- | --- |
| Project | KrishiGateway.com — Phase 1 |
| Client | Mr. Nadeem / KrishiGateway |
| Prepared by | LAXNAR AI INNOVATIONS PRIVATE LIMITED |
| Status | Scope freeze after meeting review and written confirmation |
| Sources used | Phase 1 proposal PDF; client meeting transcript; discussion checklist; confirmation answers dated 25 December 2026 |
| Date prepared | 25 December 2026 |

This document records only items that are:

1. Written in the contracted Phase 1 proposal and not later removed, or
2. Explicitly discussed in the client meeting, closed, and mutually agreed.

Ambiguous discussion, future business ideas, and unanswered checklist notes are **not** treated as approved scope.

---

## 1. How to read this document

| Label | Meaning |
| --- | --- |
| **In scope** | Build in Phase 1. |
| **Out of scope** | Do not build in Phase 1 unless separately approved. |
| **Pending** | Discussion started or still open. Not approved. Listed in Section 12. |
| **Contracted baseline** | Still in the signed proposal and not reversed in the meeting. |

The signed proposal remains the commercial baseline. Where the meeting clearly changed a rule, the meeting decision is recorded here.

---

## 2. Product definition

KrishiGateway Phase 1 is a responsive web platform with:

- One common backend, database, authentication system, and central administration
- Seller Portal
- Buyer Portal
- Agricultural marketplace
- Soil testing booking and partner coordination
- Crop insurance enquiries
- Agricultural loan / NBFC enquiries
- Razorpay payment collection
- Marketplace commission and seller settlement records
- Partner dashboards or agreed manual partner workflows
- AWS hosting
- SMS/OTP and document management

Primary domain: `krishigateway.com`, subject to domain ownership and DNS access.

Phase 1 UI language remains English unless later changed in writing. Native Android/iOS apps are not in this scope.

---

## 3. User roles

### 3.1 Confirmed roles

| Role | Can register | Marketplace action |
| --- | --- | --- |
| Farmer | Yes | Buy from approved sellers. Use soil testing, crop insurance, and loan enquiry with the same farmer account. |
| Micro-Entrepreneur | Yes | Buy from approved sellers. May also use soil testing, crop insurance, and loan enquiry. |
| Manufacturer | Yes | Sell after admin approval. |
| Distributor | Yes | Sell after admin approval. May also buy from manufacturers through a separate buyer registration. |
| Retailer | Yes | Sell after admin approval. May also buy from manufacturers or distributors through a separate buyer registration. |
| Super Admin / Admin / Staff | Yes, created by administration | Operate the central admin panel according to permissions. |
| Soil Testing Partner | Yes, onboarded partner | Handle assigned soil bookings. |
| Insurance Partner | Yes, onboarded partner | Handle assigned insurance leads. |
| NBFC Partner | Yes, onboarded partner | Handle assigned loan leads. |

### 3.2 Account rules agreed in the meeting

- A business that both buys and sells must keep **two separate accounts**: one buyer account and one seller account.
- Seller and buyer experiences remain separate portals.
- A farmer **cannot** register as a seller in Phase 1.
- Seller categories stay limited to Manufacturer, Distributor, and Retailer.

### 3.3 Marketplace buying agreed in the meeting

B2B buying is in Phase 1:

- A distributor may buy from a manufacturer.
- A retailer may buy from a distributor or manufacturer.
- Farmers and micro-entrepreneurs remain consumer/business buyers as already contracted.

B2G / PSU tender supply was discussed as a future business direction. It is **not** a Phase 1 software feature.

---

## 4. Seller onboarding and catalogue

### 4.1 Seller approval

- Seller registration, document upload, bank details, and admin verification remain mandatory.
- Admin due diligence includes company compliance checks such as GST and bank details.
- Target operational verification window discussed: about 1 to 2 working days. This is an operating target, not an automated SLA in software.
- An unapproved seller is not a live KrishiGateway seller.
- An unapproved seller **cannot** publish products. Product listing starts after approval.
- Products of an unapproved seller must not appear to buyers.

### 4.2 Rejection and resubmission

- A rejected seller may correct compliance issues and resubmit.
- Rejection reason must be communicated so the seller can rectify it.
- Permanent ban after first rejection was rejected.

### 4.3 Categories

- The platform will have categories and subcategories.
- Client direction: categories should be crop-wise / seed-wise where relevant.
- The actual category list is **not finalized**. LAXNAR will research current agri platforms and propose a category document for client approval.

### 4.4 Product listing

- Approved sellers list products with images, pricing, and related catalogue details.
- **Per-product admin approval is not required.**
- Admin must be able to **delete** a non-compliant or incorrect product.
- Admin should be able to review newly listed or updated products.
- Sellers must accept platform terms and restricted-product compliance before onboarding.

### 4.5 MOQ, bulk pricing, quotations

- Seller defines MOQ.
- Bulk / quantity pricing remains in the contracted catalogue scope.
- **Custom quotation workflow is excluded for now.** It may be reconsidered later.
- Contracted product enquiry visibility was not reversed in the meeting. Custom quotation sending is the item that was removed.

### 4.6 Inventory

- Sellers manage their own stock. KrishiGateway does not hold vendor inventory in Phase 1.
- Confirmed after review: deduct stock after successful payment.
- Confirmed after review: hide out-of-stock products from buyers.

---

## 5. Cart, checkout, orders, cancellation, replacement

### 5.1 Multi-seller cart

Mutually agreed:

- A buyer may add products from multiple sellers.
- Checkout creates **separate orders**, one per seller.
- Each seller order has its own order ID and billing.
- Delivery remains seller-wise / source-wise, even if the destination address is the same.

### 5.2 Payment collection

- Online payment through Razorpay remains in scope.
- Prepaid collection into the KrishiGateway merchant account remains the primary online path, subject to merchant onboarding.
- Payment capture does not mean the seller has already been paid.
- The internal ledger is an accounting record. It is not escrow.
- Confirmed after review: buyer must create an account before placing an order. Guest checkout is not in Phase 1.
- Confirmed address fields: name, phone, address line, village/city, district, state, PIN, landmark.

### 5.3 Cash on Delivery

Confirmed:

- COD is in Phase 1.
- COD is intended for short amounts, not bulk amounts.

Confirmed money flow:

- Logistics partner collects COD cash, deducts charges, and remits the balance.
- KrishiGateway records commission from that remittance.

Still pending:

- Exact rupee limit

Until the limit is confirmed, COD must not be hard-coded to an invented amount.

### 5.4 Cancellation and refund

Confirmed:

- Buyer may cancel within **5 to 7 hours** after order placement.
- Refund is available when cancellation happens inside that window.
- Confirmed after review: buyer bears refund/payment charges. Refund is net of charges.
- After that window, cancellation is not the path for quality issues.

### 5.5 Returns and replacement

- Full returns with refund are **not** offered in this early stage.
- **Replacement** is the quality-issue remedy.
- Replacement is for the same quantity or same amount of goods.
- Replacement does not create a refund.
- Policy may be revised later as operating experience grows.

### 5.6 Order tracking

- Buyer order history, status tracking, invoices, payment status, and cancellation/refund visibility remain contracted.
- Exact status names were not finalized in the meeting.

---

## 6. Logistics

Agreed:

- KrishiGateway is a platform. It does not operate its own warehouse or vendor inventory in this stage.
- Delivery responsibility and movement differ by product type. Bulk items such as urea are not the same as seeds or chemical bottles.
- Transit / logistics insurance is **not** in current scope. Crop/human insurance remains a separate module.

Confirmed:

- Multiple logistics partners will be used. Product type affects which partner is suitable.
- Shiprocket is not locked as the sole Phase 1 partner.

Still pending:

- Named logistics partners
- Whether Phase 1 includes live aggregator APIs or only seller-entered dispatch plus later partner onboarding

Until partner APIs are confirmed, development can support seller-entered dispatch details and a logistics-partner record, without claiming a live aggregator integration.

---

## 7. Commission, GST, invoices, settlement

### 7.1 Commission

Mutually agreed:

- Marketplace commission is **category-wise**.
- Admin can set and later change commission from the admin panel.
- Commission is shown in invoicing.

Not finalized:

- Default percentage for each category
- Whether seller-wise override also exists
- Whether shipping, tax, or discount is inside the commission base
- The client’s later markup example (`buy 100, add 10%, sell 110 + GST`) was not adopted as the commission rule after category-wise commission was confirmed

Working implementation rule until category rates are supplied: commission engine supports admin-configured category rates; launch rates remain a client input.

### 7.2 GST and invoices

Discussed, not closed:

- GST slabs and HSN were mentioned.
- GST invoice generation was mentioned in the logistics discussion.
- Invoice issuer, GSTIN capture, and e-invoicing were not finalized.

Contracted baseline still requires order invoices and payment receipts. GST-compliant tax invoice and GST e-invoicing remain pending confirmation.

### 7.3 Seller settlement

Confirmed:

- If Razorpay Route is approved, automated Route settlement is the intended payout path.
- If Route is unavailable, Phase 1 uses manual bank transfer with UTR.
- Route approval is not guaranteed.
- Soil partner payouts and insurance/NBFC referral commissions stay separate from marketplace seller settlement.

Confirmed after review:

- Prepaid seller settlement follows the Razorpay settlement cycle only.
- No extra platform hold period after delivery.

Still pending:

- Whether Razorpay Route is actually approved on the merchant account

---

## 8. Soil testing, insurance, and loans

These modules remain in contracted Phase 1 scope. The meeting did **not** close their operating details.

### 8.1 Soil testing

Still contracted:

- Farmer or micro-entrepreneur books a soil test from the existing account
- Farm / sample location and land details
- Package selection and prepaid payment
- Partner coordination by API where supported, otherwise agreed manual workflow
- Status on farmer dashboard
- PDF report view/download
- Admin monitoring and partner settlement records
- Sample collection, lab testing, and report preparation remain partner operations

Still pending:

- Final partner names
- Package list and prices
- Who sets package price
- API vs dashboard for launch
- Payout formula

Client said two soil companies are identified but not finalized. LAXNAR will review partner fit after names are shared.

Confirmed after review: do not start soil module build until partner names and prices are confirmed.

### 8.2 Crop insurance

Still contracted:

- Farmer or micro-entrepreneur submits enquiry from existing dashboard
- Proposal fields remain the baseline form
- Assisted admin entry by Farmer ID
- Admin assignment to onboarded insurer
- Partner dashboard or API
- Farmer sees status and provider contact
- Underwriting, approval, and policy issuance remain the insurer’s responsibility
- Referral commission tracking, subject to written partner agreements and regulation

Partner list, statuses, and commission rules were not finalized in this meeting.

Confirmed after review: do not start the insurance module until partner names are confirmed.

### 8.3 Agricultural loan / NBFC

Still contracted:

- Farmer or micro-entrepreneur submits loan enquiry from existing dashboard
- Proposal fields remain the baseline form
- Assisted admin entry by Farmer ID
- Admin assignment to onboarded NBFC
- Partner dashboard or API
- Loan assessment, approval, sanction, and disbursement remain the NBFC’s responsibility
- Referral commission tracking, subject to written agreements and regulation

Partner list, statuses, and commission rules were not finalized in this meeting.

Confirmed after review: do not start the NBFC module until partner names are confirmed.

---

## 9. Admin, notifications, documents, hosting

### 9.1 Central admin

In scope:

- User, seller, buyer, product, order, and transaction overview
- Seller onboarding and approval
- Category management
- Product deletion / moderation
- Order and support handling
- Soil bookings, partners, reports, partner settlements
- Insurance/NBFC providers, assisted entry, lead assignment, commission tracking
- Category commission configuration
- Payment, settlement, refund, and financial reports
- Staff accounts and role-based permissions

### 9.2 Notifications

Contracted:

- SMS/OTP for login and transactional alerts
- SMS charges paid by the client
- Confirmed after review: SMS provider and/or DLT are still pending. Staging may use a non-production OTP fallback. Production login cannot depend on a stub.
- Confirmed after review: Phase 1 SMS is for OTP login only. Other updates can be in-app.

Not approved in this meeting:

- WhatsApp Business API
- A finalized SMS event matrix
- DigiLocker

Email was mentioned for rejection communication. Email as a full notification channel was not specified as a complete Phase 1 matrix.

### 9.3 Verification

- Seller KYC and bank details remain part of onboarding.
- Manual admin verification is acceptable.
- GST / bank / KYC APIs may be used only if an authorised provider, credentials, and consent exist.
- DigiLocker remains out of Phase 1 unless separately approved. It was discussed as a later possibility after company incorporation.
- Aadhaar retrieval remains excluded.

### 9.4 AWS and environments

Contracted: AWS hosting, database, file storage, backups, security.

Development environments remain:

- Local development on this workspace, with a local PostgreSQL database
- Shared AWS development, later
- Staging, later
- Production, later

Confirmed after review: LAXNAR hosts on AWS during build, then transfers access at handover. Monthly AWS charges remain a client cost under the proposal.

Current build stance: seller and buyer portal development starts on localhost. AWS hosting happens later on the client AWS account, with LAXNAR access. Shared AWS development is not required to start local coding.

Domain DNS access is still pending.

---

## 10. Explicitly out of Phase 1

Do not build these unless a separate written approval is given:

- Native Android / iOS apps
- Hindi or other regional language UI, unless later approved
- WhatsApp Business API
- DigiLocker
- Aadhaar data retrieval
- Farmer-as-seller registration
- Custom quotation workflow
- Product-level admin approval queue
- Full returns with refund
- Transit / logistics insurance
- Physical farmer cards
- B2G / PSU tender workflow
- Own warehouse / private-label inventory
- Farmer produce buy-back, millet branding, or retail supply to NAFED / NCCF / Kendriya Bhandar
- Logistics aggregator live integration, until partner and API are confirmed
- GST e-invoicing, unless later confirmed as required

---

## 11. Checklist vs meeting conflicts

These checklist notes are **not** treated as final where the meeting record is clearer:

| Topic | Checklist note | Meeting outcome used |
| --- | --- | --- |
| B2B buying | B2.4 marked “yes” to excluding B2B | Meeting agreed retailers/distributors can buy upstream. B2B buying is in scope. |
| COD | Short amounts; commission via logistics aggregator | Later confirmed: COD is in Phase 1 for short amounts. Limit still pending. |
| Cancellation | “within 5-7 hours” | Later confirmed: 5 to 7 hours. |
| Quotations | Custom quotations: no | Meeting closed this: exclude for now. |

---

## 12. Items still pending

These are not approved scope rules yet:

1. COD amount limit
2. Named logistics partners and whether Phase 1 includes live aggregator APIs
3. Whether Razorpay Route is actually approved
4. Category list and category-wise commission rates
5. GST invoice type and invoice legal details
6. Soil partner names, packages, prices, and payout formula — soil build waits for this
7. Insurance and NBFC partner lists, statuses, and commission rules — those module builds wait for partner names
8. Domain ownership and DNS access

Closed after confirmation on 25 December 2026:

- B2B buying, separate buyer/seller accounts, farmer cannot sell
- Seller approval before listing; no per-product approval; admin can delete; rejected sellers can resubmit
- Seller-defined MOQ; custom quotations excluded
- Separate seller-wise orders; replacement instead of returns
- Category-wise admin-configurable commission
- Cancellation window: 5 to 7 hours
- COD in Phase 1 for short amounts, limit pending
- Multiple logistics partners, APIs not confirmed
- Route if approved, otherwise manual UTR settlement
- 31 January 2027 means working staging demonstration
- COD money flow: logistics partner collects cash and remits balance; commission recorded from remittance
- Stock deducted after successful payment; out-of-stock products hidden
- Prepaid settlement follows Razorpay cycle only; no extra platform hold
- Account required before order; no guest checkout
- Checkout address fields: name, phone, address line, village/city, district, state, PIN, landmark
- Micro-entrepreneurs may use soil, insurance, and loan services
- SMS/DLT still pending; staging OTP fallback allowed
- Buyer bears refund charges; refund is net of charges
- Standard checkout address fields confirmed
- Phase 1 SMS is OTP only; other updates in-app
- LAXNAR hosts AWS during build, then transfers access
- Soil, insurance, and NBFC module builds wait for partner names

---

## 13. Acceptance view of finalized Phase 1

Phase 1 is acceptable when the following agreed flows work:

1. Manufacturer, distributor, or retailer registers, is approved by admin, and only then lists products.
2. Admin can delete a listed product. Product-by-product approval is not required.
3. Farmer or micro-entrepreneur registers and buys from an approved seller.
4. Distributor can buy from a manufacturer through a separate buyer account.
5. Retailer can buy from a manufacturer or distributor through a separate buyer account.
6. Farmer cannot register as a seller.
7. Seller sets MOQ. Custom quotation is not offered.
8. Multi-seller cart creates separate seller orders and separate billing.
9. Buyer can cancel within 5 to 7 hours of order placement; in-window refund is net of payment charges.
10. Quality issues use replacement, not return-refund.
11. Admin configures category-wise commission.
12. Buyer must have an account. Checkout collects name, phone, address line, village/city, district, state, PIN, and landmark.
13. Farmer or micro-entrepreneur can use soil, insurance, and loan services after those modules start. Those modules start only after partner names are confirmed.
14. Admin can operate approvals, moderation, orders, commission, and finance records. Soil and lead administration is included once those modules start.

---

## 14. Development team approach

This section is the internal build approach after the scope freeze above.

### 14.1 Team

Phase 1 development is currently a **single-developer** effort on this workspace.

- One developer owns architecture, schema, backend, frontend, integrations, and AWS coordination.
- Developer 2 is **not** part of the current plan.
- A second developer will be involved only if explicitly requested later, and only if necessary.
- If that happens, it is expected only after about 70–80% of the work is complete.
- Until that explicit instruction, do not split modules, ownership, or branches for a second developer.

The same architecture still applies: modular monolith, shared contracts, one repository, and sequential module delivery by the current developer.

### 14.2 Build order

1. Keep remaining pending decisions configurable: COD limit, logistics APIs, GST invoice type.
2. Write/update architecture documents against this scope.
3. Foundations: repo, local database, auth, roles, separate buyer/seller accounts, admin shell.
4. Seller onboarding and catalogue without product-approval queue.
5. Buyer marketplace with B2B buyer accounts and seller-wise orders.
6. Category commission snapshots and settlement records. Live Razorpay comes after test keys exist.
7. Soil, insurance, and NBFC only after partner names are confirmed. Until then, those modules stay unstarted.
8. Staging demonstration.
9. Production hardening and live integrations as credentials arrive.

Because one developer is building the full platform, modules are delivered sequentially rather than in parallel.

### 14.3 What development can start now

Can start without waiting for every pending commercial number:

- Role model, including B2B buyer accounts
- Seller approval before listing
- Catalogue without per-product approval
- Admin product deletion
- Seller-defined MOQ
- Seller-wise orders
- Replacement instead of returns
- Category commission configuration, with rates to be filled later
- Marketplace, seller, buyer, payments, and admin foundations

Must not be hard-coded until confirmed:

- COD limit
- Logistics partner APIs
- Category commission percentages
- GST invoice legal format
- Soil package prices
- Soil / insurance / NBFC partner names

Confirmed and implementable now:

- Cancellation window is 5 to 7 hours
- First development slice is seller portal, buyer portal, and the minimum admin needed to approve sellers and moderate products
- Local development uses a non-production payment stub until Razorpay test keys exist
- Production must never use simulated successful payments

### 14.4 Delivery stance

31 January 2027 is confirmed as a working staging demonstration of the agreed flows. It is not a full production launch. Live Razorpay, SMS/DLT, logistics APIs, and partner APIs depend on credentials and approvals.

### 14.5 Change control

Any item in Section 10 or Section 12 becomes scope only after written client confirmation. Meeting ideas about PSU supply, farmer cards, warehouses, or future brands stay outside Phase 1.

---

## 15. Confirmation

| Role | Name | Confirmation | Date |
| --- | --- | --- | --- |
| Client | | | |
| LAXNAR representative | | | |
| Technical lead | | | |
