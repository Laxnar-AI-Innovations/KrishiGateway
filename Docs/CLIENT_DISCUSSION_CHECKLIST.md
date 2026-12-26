# KrishiGateway Phase 1 — Client Discussion and Decision Checklist

**Meeting document for client confirmation before development proceeds**

| Field | Detail |
| --- | --- |
| Project | KrishiGateway.com — Phase 1 |
| Client | Mr. Nadeem / KrishiGateway |
| Prepared by | LAXNAR AI INNOVATIONS PRIVATE LIMITED |
| Proposal source of truth | `Docs/KrishiGateway Phase1 FULL WORK.pdf` |
| Technical interpretation | `.cursor/plans/krishigateway_phase_1_57f80238.plan.md` |
| Meeting date | _______________________ |
| Attendees | _______________________ |
| Facilitator | _______________________ |
| Document status | Open — answers to be filled during the meeting |

---

## How to use this checklist

1. Follow the sections in order. Tick **Discussed** when the item has been covered.
2. Write the client’s answer in **Client answer**. Do not leave critical items blank.
3. Mark **Decision** as one of: `Approved` / `Rejected` / `Deferred` / `Needs follow-up`.
4. Record **Owner** and **Due date** for every follow-up.
5. Do not treat a LAXNAR recommendation as approved until the client marks it `Approved`.

### Labels used in this document

| Label | Meaning |
| --- | --- |
| **Contracted** | Written in the Phase 1 proposal. Confirm understanding; do not silently change scope. |
| **Pending** | Not decided in the proposal. Development should not lock this rule until the client answers. |
| **Recommendation** | LAXNAR technical suggestion only. Not an approved requirement. |
| **Out of Phase 1** | Excluded unless separately estimated and approved. |
| **Dependency** | Needed from the client, a partner, or a provider before a module can go live. |

### Meeting outcome summary

| Item | Result |
| --- | --- |
| Phase 1 scope confirmed? | Yes / No / Partial |
| 31 January 2027 still expected? | Yes / No / Revised date: ________ |
| Staging demonstration vs production launch understood? | Yes / No |
| Critical blockers remaining | |
| Next meeting / written confirmation date | |

---

## A. Project overview and scope confirmation

**Purpose:** Confirm that the client and LAXNAR share the same understanding of Phase 1.

### A1. Phase 1 understanding

| # | Item | Type | Discussed | Client answer | Decision | Owner | Due date |
| --- | --- | --- | --- | --- | --- | --- | --- |
| A1.1 | Confirm KrishiGateway is a unified agricultural marketplace and farmer-services web platform. | Contracted | [ ] | | | | |
| A1.2 | Confirm one common backend, database, user accounts, and central administration. | Contracted | [ ] | | | | |
| A1.3 | Confirm primary domain is `krishigateway.com`, subject to ownership and DNS access. | Contracted / Dependency | [ ] | | | | |
| A1.4 | Confirm Phase 1 is a responsive web application for mobile, tablet, laptop, and desktop. | Contracted | [ ] | | | | |
| A1.5 | Confirm English-only UI for Phase 1. | Recommendation previously selected for planning; confirm with client | [ ] | | | | |
| A1.6 | Confirm native Android and iOS applications are excluded from Phase 1. | Out of Phase 1 | [ ] | | | | |
| A1.7 | Confirm Hindi language support is excluded from Phase 1 unless separately approved. | Out of Phase 1 unless approved | [ ] | | | | |
| A1.8 | Confirm DigiLocker is excluded from Phase 1. | Contracted exclusion | [ ] | | | | |
| A1.9 | Confirm WhatsApp Business API is excluded from Phase 1. | Contracted exclusion | [ ] | | | | |
| A1.10 | Confirm Aadhaar-based data retrieval is not included. | Contracted exclusion | [ ] | | | | |

### A2. Contracted modules and deliverables

Confirm each module is in Phase 1 and capture any client change.

| # | Module | Contracted deliverable | In Phase 1? | Client notes | Decision |
| --- | --- | --- | --- | --- | --- |
| A2.1 | Seller Portal | Registration, documents, bank details, admin approval, catalogue, MOQ, bulk pricing, inventory, orders, dispatch, enquiries, quotations, sales, commission, settlements, basic reports | [ ] Yes [ ] No | | |
| A2.2 | Buyer Portal | Farmer and Micro-Entrepreneur accounts, browse/search, cart, checkout, orders, invoices, payment status, refund/cancellation visibility, enquiries, bulk quotations | [ ] Yes [ ] No | | |
| A2.3 | Soil testing | Booking, farm/sample location, package, prepaid payment, partner handoff, status, PDF report, admin monitoring, partner settlement records | [ ] Yes [ ] No | | |
| A2.4 | Crop insurance | Farmer forms, assisted admin entry, assignment, partner dashboard or API, status tracking, commission records | [ ] Yes [ ] No | | |
| A2.5 | Agricultural loan / NBFC | Farmer forms, assisted admin entry, assignment, partner dashboard or API, status tracking, commission records | [ ] Yes [ ] No | | |
| A2.6 | Payments and settlements | Razorpay, commission rules, seller payable, settlement workflow, refunds/reversals where supported, reconciliation | [ ] Yes [ ] No | | |
| A2.7 | Central Admin Panel | Users, approvals, catalogue, orders, support, soil, insurance/NBFC, commissions, finance, staff RBAC | [ ] Yes [ ] No | | |
| A2.8 | Partner dashboards | Soil, insurance, and NBFC partner views or agreed API process | [ ] Yes [ ] No | | |
| A2.9 | AWS hosting | Application, database, file storage, backups, security | [ ] Yes [ ] No | | |
| A2.10 | SMS/OTP and notifications | Login OTP and transactional alerts | [ ] Yes [ ] No | | |
| A2.11 | Document management | KYC, land/crop documents, soil reports, invoices | [ ] Yes [ ] No | | |

### A3. Module priority

Ask the client to rank importance for the 31 January 2027 discussion. Rank 1 = highest.

| Module | Client priority rank | Must be in first demonstration? | Notes |
| --- | --- | --- | --- |
| Seller Portal | | [ ] Yes [ ] No | |
| Buyer Portal / Marketplace | | [ ] Yes [ ] No | |
| Soil testing | | [ ] Yes [ ] No | |
| Crop insurance | | [ ] Yes [ ] No | |
| NBFC / loans | | [ ] Yes [ ] No | |
| Razorpay payments | | [ ] Yes [ ] No | |
| Commission and settlement | | [ ] Yes [ ] No | |
| Central Admin | | [ ] Yes [ ] No | |
| Partner dashboards | | [ ] Yes [ ] No | |
| Notifications and documents | | [ ] Yes [ ] No | |

### A4. Timeline and delivery levels

Explain these four levels before asking the client to confirm the date.

| Level | Meaning | What it is not |
| --- | --- | --- |
| **A. Working staging demonstration** | Contracted happy paths shown on a staging site, using test payments and manual partner workflows where live APIs are not ready. | Not a public production launch. |
| **B. Production-ready core platform** | Production AWS, backups, security, real OTP, no fake payment success, manual settlement operational. | Does not require every partner API to be live. |
| **C. Live third-party integrations** | Live Razorpay, SMS/DLT, and any partner APIs whose credentials and approvals exist. | Cannot be dated until readiness is confirmed. |
| **D. Final production handover** | Domain, runbooks, admin training, restore evidence, reconciliation sample, access handover. | Cannot precede Level B and the launch-critical part of Level C. |

| # | Item | Type | Discussed | Client answer | Decision | Owner | Due date |
| --- | --- | --- | --- | --- | --- | --- | --- |
| A4.1 | Is 31 January 2027 still the expected target? | Contracted target | [ ] | | | | |
| A4.2 | Does the client understand that 31 January 2027 can at best be a staging demonstration if inputs and credentials arrive immediately? | Planning assessment | [ ] | | | | |
| A4.3 | Which delivery level does the client expect on 31 January 2027: A, B, C, or D? | Pending | [ ] | | | | |
| A4.4 | If the date cannot cover a full production launch, what is the revised production date? | Pending | [ ] | | | | |
| A4.5 | Confirm the proposal condition: delays from partners, APIs, approvals, or missing client inputs can affect dates. | Contracted | [ ] | | | | |
| A4.6 | Confirm milestone sequence may be adjusted by mutual agreement. | Contracted | [ ] | | | | |

### A5. Additional requirements not in the proposal

Record anything the client expects that is **not** written in the proposal. These items are not in Phase 1 unless separately estimated and approved.

| # | Additional requirement raised by client | In proposal? | Estimate needed? | Client priority | Notes |
| --- | --- | --- | --- | --- | --- |
| A5.1 | | [ ] Yes [ ] No | [ ] Yes [ ] No | | |
| A5.2 | | [ ] Yes [ ] No | [ ] Yes [ ] No | | |
| A5.3 | | [ ] Yes [ ] No | [ ] Yes [ ] No | | |
| A5.4 | | [ ] Yes [ ] No | [ ] Yes [ ] No | | |
| A5.5 | | [ ] Yes [ ] No | [ ] Yes [ ] No | | |

**Section A notes:**

___________________________________________________________________________

___________________________________________________________________________

---

## B. Marketplace business model

**Contracted starting point:** Farmers and Micro-Entrepreneurs are named buyers. Manufacturers, Distributors, and Retailers are named sellers. B2B buying is **not** written in the proposal and remains open.

### B1. Buyer registration

| #    | Question                                                    | Type       | Discussed | Client answer | Decision | Owner | Due date |
| ---- | ----------------------------------------------------------- | ---------- | --------- | ------------- | -------- | ----- | -------- |
| B1.1 | Can Farmers register as buyers?                             | Contracted | [ ]       |               |          |       |          |
| B1.2 | Can Micro-Entrepreneurs register as buyers?                 | Contracted | [ ]       |               |          |       |          |
| B1.3 | Can Distributors register as buyers in Phase 1?             | Pending    | [ ]       | yes           |          |       |          |
| B1.4 | Can Retailers register as buyers in Phase 1?                | Pending    | [ ]       | yes           |          |       |          |
| B1.5 | Are any other buyer categories required? If yes, list them. | Pending    | [ ]       |               |          |       |          |

### B2. B2B buying

| #    | Question                                                                                                | Type                                       | Discussed | Client answer | Decision | Owner | Due date |
| ---- | ------------------------------------------------------------------------------------------------------- | ------------------------------------------ | --------- | ------------- | -------- | ----- | -------- |
| B2.1 | Can distributors purchase from manufacturers in Phase 1?                                                | Pending                                    | [ ]       |               |          |       |          |
| B2.2 | Can retailers purchase from manufacturers in Phase 1?                                                   | Pending                                    | [ ]       |               |          |       |          |
| B2.3 | Can retailers purchase from distributors in Phase 1?                                                    | Pending                                    | [ ]       |               |          |       |          |
| B2.4 | If B2B buying is excluded, confirm Phase 1 marketplace buyers are Farmers and Micro-Entrepreneurs only. | Pending confirmation of contracted reading | [ ]       | yes           |          |       |          |
| B2.5 | If B2B buying is required, confirm this is additional scope to be estimated separately.                 | Out of current proposal unless approved    | [ ]       | yes           |          |       |          |

### B3. Seller registration

| #    | Question                                                 | Type                                    | Discussed | Client answer              | Decision | Owner | Due date |
| ---- | -------------------------------------------------------- | --------------------------------------- | --------- | -------------------------- | -------- | ----- | -------- |
| B3.1 | Can Manufacturers register as sellers?                   | Contracted                              | [ ]       | yes                        |          |       |          |
| B3.2 | Can Distributors register as sellers?                    | Contracted                              | [ ]       | yes                        |          |       |          |
| B3.3 | Can Retailers register as sellers?                       | Contracted                              | [ ]       | yes                        |          |       |          |
| B3.4 | Are any other seller categories required?                | Pending                                 | [ ]       |                            |          |       |          |
| B3.5 | Is seller approval mandatory before publishing products? | Contracted: admin verification/approval | [ ]       |                            |          |       |          |
| B3.6 | Can an unapproved seller save draft products?            | Pending                                 | [ ]       | no only after the approval |          |       |          |
| B3.7 | Can a rejected seller resubmit?                          | Pending                                 | [ ]       | yes                        |          |       |          |

### B4. Dual buyer and seller accounts

| #    | Question                                                          | Type    | Discussed | Client answer         | Decision | Owner | Due date |
| ---- | ----------------------------------------------------------------- | ------- | --------- | --------------------- | -------- | ----- | -------- |
| B4.1 | Can one business have both a buyer account and a seller account?  | Pending | [ ]       | yes                   |          |       |          |
| B4.2 | If yes, is it one login with two roles, or two separate accounts? | Pending | [ ]       | two seperate accounts |          |       |          |
| B4.3 | Can a farmer also register as a seller?                           | Pending | [ ]       | No                    |          |       |          |

### B5. Product catalogue

| #    | Question                                                                         | Type                                                                | Discussed | Client answer                                                            | Decision | Owner | Due date |
| ---- | -------------------------------------------------------------------------------- | ------------------------------------------------------------------- | --------- | ------------------------------------------------------------------------ | -------- | ----- | -------- |
| B5.1 | Who provides the initial categories and subcategories?                           | Dependency — proposal says client will help with product categories | [ ]       |                                                                          |          |       |          |
| B5.2 | Who approves new categories: Super Admin, Admin, or Staff with permission?       | Pending                                                             | [ ]       |                                                                          |          |       |          |
| B5.3 | Who approves product listings?                                                   | Contracted: product approval; confirm actor                         | [ ]       | No approval not required, admin will ahve the option to delete a product |          |       |          |
| B5.4 | Are product images, descriptions, and specifications supplied by sellers?        | Pending                                                             | [ ]       |                                                                          |          |       |          |
| B5.5 | What are the minimum product listing requirements?                               | Pending                                                             | [ ]       |                                                                          |          |       |          |
| B5.6 | Are restricted or licensed products excluded, for example certain agrochemicals? | Pending                                                             | [ ]       |                                                                          |          |       |          |
| B5.7 | Can a seller edit an approved product without re-approval?                       | Pending                                                             | [ ]       |                                                                          |          |       |          |

**Initial category list to be attached or written here:**

___________________________________________________________________________

### B6. MOQ and bulk pricing

| #    | Question                                                   | Type                                              | Discussed | Client answer | Decision | Owner | Due date |
| ---- | ---------------------------------------------------------- | ------------------------------------------------- | --------- | ------------- | -------- | ----- | -------- |
| B6.1 | Can sellers define their own MOQ?                          | Contracted: MOQ supported; confirm seller control | [ ]       | seller        |          |       |          |
| B6.2 | Can sellers configure multiple quantity-based price slabs? | Contracted: bulk pricing; confirm slab rules      | [ ]       |               |          |       |          |
| B6.3 | Can buyers request custom quotations?                      | Contracted, particularly for micro-entrepreneurs  | [ ]       | no            |          |       |          |
| B6.4 | Can a quotation be converted into an order?                | Pending                                           | [ ]       |               |          |       |          |
| B6.5 | Is a quotation binding for a validity period?              | Pending                                           | [ ]       |               |          |       |          |

### B7. Inventory

| #    | Question                                                                     | Type                                    | Discussed | Client answer | Decision | Owner | Due date |
| ---- | ---------------------------------------------------------------------------- | --------------------------------------- | --------- | ------------- | -------- | ----- | -------- |
| B7.1 | Should sellers manage stock manually?                                        | Contracted: inventory and stock updates | [ ]       |               |          |       |          |
| B7.2 | Is automatic inventory deduction required after successful orders?           | Pending                                 | [ ]       | yes           |          |       |          |
| B7.3 | Should stock be reserved at checkout or only deducted after payment capture? | Pending                                 | [ ]       |               |          |       |          |
| B7.4 | What should happen when stock becomes unavailable during checkout?           | Pending                                 | [ ]       |               |          |       |          |
| B7.5 | Should out-of-stock products remain visible?                                 | Pending                                 | [ ]       | no            |          |       |          |

**Section B notes:**

___________________________________________________________________________

___________________________________________________________________________

---

## C. Buyer checkout, ordering and delivery

Ask the client to **approve or reject each recommended assumption**. Recommendations are not approved until marked.

### C1. Checkout model

| #    | Assumption / question                                                                            | Type                     | Approve | Reject | Client answer                                                                                                                | Decision | Owner | Due date |
| ---- | ------------------------------------------------------------------------------------------------ | ------------------------ | ------- | ------ | ---------------------------------------------------------------------------------------------------------------------------- | -------- | ----- | -------- |
| C1.1 | Prepaid Razorpay checkout only; Cash on Delivery excluded from Phase 1.                          | Recommendation / Pending | [ ]     | [ ]    |                                                                                                                              |          |       |          |
| C1.2 | If COD is required, confirm it is additional scope and explain commission/settlement handling.   | Pending                  | [ ]     | [ ]    | only for short amounts, and commission and settlement will be handles based on the price and logistics aggregrator commision |          |       |          |
| C1.3 | Seller-wise checkout is acceptable.                                                              | Recommendation / Pending | [ ]     | [ ]    |                                                                                                                              |          |       |          |
| C1.4 | If a cart contains products from three sellers, create three separate orders and three payments. | Recommendation / Pending | [ ]     | [ ]    | No                                                                                                                           |          |       |          |
| C1.5 | Alternative: one payment for a multi-seller cart, with internal seller-wise order split.         | Pending                  | [ ]     | [ ]    |                                                                                                                              |          |       |          |
| C1.6 | Buyers cannot place orders without creating an account.                                          | Recommendation / Pending | [ ]     | [ ]    |                                                                                                                              |          |       |          |
| C1.7 | Guest checkout is required.                                                                      | Pending                  | [ ]     | [ ]    |                                                                                                                              |          |       |          |

### C2. Address, contact, and delivery

Clearly distinguish **seller-managed dispatch** from any **logistics aggregator integration**. The proposal includes seller dispatch details and order status tracking. It does not name a logistics partner integration.

| # | Question | Type | Discussed | Client answer | Decision | Owner | Due date |
| --- | --- | --- | --- | --- | --- | --- | --- |
| C2.1 | What address fields must be collected? Name, phone, line 1, village, district, state, PIN, landmark? | Pending | [ ] | | | | |
| C2.2 | Is a separate billing address required? | Pending | [ ] | | | | |
| C2.3 | Who is responsible for delivery: seller, KrishiGateway, or buyer pickup? | Pending | [ ] | | | | |
| C2.4 | Does the seller arrange delivery independently? | Recommendation / Pending | [ ] | | | | |
| C2.5 | Should sellers enter courier name, tracking number, and dispatch date? | Contracted: dispatch details; confirm fields | [ ] | | | | |
| C2.6 | Is delivery tracking limited to seller-entered status updates? | Recommendation / Pending | [ ] | | | | |
| C2.7 | Is a logistics aggregator or delivery-partner integration expected in Phase 1? | Out of proposal unless approved | [ ] | | | | |
| C2.8 | Are shipping charges collected on the platform, paid offline, or included in product price? | Pending | [ ] | | | | |
| C2.9 | Is buyer pickup allowed? | Pending | [ ] | | | | |

### C3. Cancellation, refunds, returns, and order lifecycle

| #    | Question                                                                                                                                          | Type       | Discussed | Client answer                             | Decision | Owner | Due date |
| ---- | ------------------------------------------------------------------------------------------------------------------------------------------------- | ---------- | --------- | ----------------------------------------- | -------- | ----- | -------- |
| C3.1 | Who handles cancellations: buyer request, seller, admin, or a combination?                                                                        | Pending    | [ ]       | cancellation can be done within 5-7 hours |          |       |          |
| C3.2 | Who handles refunds?                                                                                                                              | Pending    | [ ]       |                                           |          |       |          |
| C3.3 | At what point can a buyer request cancellation? Before payment, after payment, before dispatch, after dispatch?                                   | Pending    | [ ]       |                                           |          |       |          |
| C3.4 | What is the expected order status lifecycle? Example: placed → paid → confirmed → packed → dispatched → delivered → cancelled / refund requested. | Pending    | [ ]       |                                           |          |       |          |
| C3.5 | Are returns required in Phase 1?                                                                                                                  | Pending    | [ ]       | No, only replacement allowed              |          |       |          |
| C3.6 | Are replacements required in Phase 1?                                                                                                             | Pending    | [ ]       |                                           |          |       |          |
| C3.7 | Confirm buyers can see refund/cancellation request status.                                                                                        | Contracted | [ ]       |                                           |          |       |          |

**Approved order status list:**

___________________________________________________________________________

**Section C notes:**

___________________________________________________________________________

___________________________________________________________________________

---

## D. Commission, payments and seller settlements

This section is critical. Obtain explicit answers.

**Explain to the client before asking questions:**

- Razorpay Standard Checkout collects buyer payment into the KrishiGateway merchant account, subject to merchant onboarding.
- Payment capture does **not** mean the seller has been paid.
- Commission and seller payable are accounting calculations.
- The internal ledger is a record for reconciliation. It is **not** a regulated escrow, wallet, or payment-aggregation account. It does not itself hold or transfer funds.
- A standard Razorpay merchant account settles captured funds to KrishiGateway’s own bank account. It does not by itself authorize holding seller funds or splitting payouts.
- Razorpay Route approval is **not guaranteed**. Route also has eligibility conditions, including turnover and provider review.
- If Route is unavailable, seller transfer must be a manual bank transfer from KrishiGateway’s bank account after Razorpay settlement, with UTR recorded.
- The proposal states that KrishiGateway will not independently operate a regulated escrow or payment aggregation service.

### D1. Revenue and commission rules

| #     | Question                                                                                             | Type                                    | Discussed | Client answer           | Decision | Owner | Due date |
| ----- | ---------------------------------------------------------------------------------------------------- | --------------------------------------- | --------- | ----------------------- | -------- | ----- | -------- |
| D1.1  | How should KrishiGateway earn marketplace revenue: percentage commission, fixed commission, or both? | Contracted: percentage/fixed as agreed  | [ ]       | category wise commssion |          |       |          |
| D1.2  | Should commission differ by seller?                                                                  | Contracted: seller-wise rates as agreed | [ ]       |                         |          |       |          |
| D1.3  | Should commission differ by category?                                                                | Pending                                 | [ ]       | yes                     |          |       |          |
| D1.4  | Who decides the commission percentage or amount?                                                     | Pending                                 | [ ]       | admin                   |          |       |          |
| D1.5  | Should commission be configurable by admin?                                                          | Contracted                              | [ ]       | yes                     |          |       |          |
| D1.6  | Is commission calculated on product value, order value, or another basis?                            | Pending                                 | [ ]       | product value           |          |       |          |
| D1.7  | Should shipping charges be included in commission calculation?                                       | Pending                                 | [ ]       |                         |          |       |          |
| D1.8  | Should taxes be included in commission calculation?                                                  | Pending                                 | [ ]       |                         |          |       |          |
| D1.9  | Should discounts be deducted before commission calculation?                                          | Pending                                 | [ ]       |                         |          |       |          |
| D1.10 | What is the default commission value for launch?                                                     | Dependency                              | [ ]       |                         |          |       |          |

### D2. Settlement eligibility and timing

| # | Question | Type | Discussed | Client answer | Decision | Owner | Due date |
| --- | --- | --- | --- | --- | --- | --- | --- |
| D2.1 | When does a seller become eligible for settlement: payment captured, dispatched, delivered, or N days after delivery? | Pending | [ ] | | | | |
| D2.2 | What is the settlement hold period? | Pending | [ ] | | | | |
| D2.3 | What is the refund window? | Pending | [ ] | | | | |
| D2.4 | Who bears refund-related charges, including Razorpay fees? | Pending | [ ] | | | | |
| D2.5 | Is partial refund required? | Pending | [ ] | | | | |
| D2.6 | Should sellers see pending, eligible, completed, and failed settlements? | Contracted: settlement view and transfer status | [ ] | | | | |
| D2.7 | How frequently should seller settlements be processed: daily, weekly, fortnightly, on request? | Pending | [ ] | | | | |
| D2.8 | Minimum settlement amount, if any? | Pending | [ ] | | | | |

### D3. Razorpay account and Route

| # | Question | Type | Discussed | Client answer | Decision | Owner | Due date |
| --- | --- | --- | --- | --- | --- | --- | --- |
| D3.1 | Does the client already have a Razorpay merchant account? | Dependency | [ ] | | | | |
| D3.2 | Can the client provide Razorpay test credentials now? | Dependency | [ ] | | | | |
| D3.3 | Can the client provide webhook configuration access? | Dependency | [ ] | | | | |
| D3.4 | Has Razorpay Route been applied for? | Dependency | [ ] | | | | |
| D3.5 | Has Route been approved? | Dependency | [ ] | | | | |
| D3.6 | Can the client confirm turnover eligibility or current Route status in writing? | Dependency | [ ] | | | | |
| D3.7 | If Route is unavailable, is manual settlement acceptable as the Phase 1 fallback? | Pending / required fallback | [ ] | | | | |
| D3.8 | Who will execute manual bank transfers if Route is unavailable? | Pending | [ ] | | | | |
| D3.9 | Should admin record UTR/reference number, transfer date, and amount? | Recommendation for safe manual settlement | [ ] | | | | |
| D3.10 | Should a second admin reconcile the transfer against bank statement and Razorpay settlement report? | Recommendation | [ ] | | | | |
| D3.11 | Confirm the client understands that LAXNAR will not represent the platform ledger as escrow. | Contracted note | [ ] | | | | |

### D4. Soil payouts and referral commissions

| # | Question | Type | Discussed | Client answer | Decision | Owner | Due date |
| --- | --- | --- | --- | --- | --- | --- | --- |
| D4.1 | Confirm soil-testing partner payouts are tracked separately from marketplace seller settlement. | Contracted | [ ] | | | | |
| D4.2 | Confirm insurance/NBFC referral commissions are tracked separately. | Contracted | [ ] | | | | |
| D4.3 | Who calculates soil partner payout: full package price, package minus platform fee, or another rule? | Pending | [ ] | | | | |
| D4.4 | Are written partner agreements available for referral commissions? | Contracted dependency | [ ] | | | | |

**Section D notes:**

___________________________________________________________________________

___________________________________________________________________________

---

## E. GST, invoices and financial records

The proposal requires invoices and payment receipts. It does **not** explicitly require GST-compliant tax invoices or full GST e-invoicing. Treat those as additional unless the client confirms they are required and separately approved if outside the current quotation.

| # | Question | Type | Discussed | Client answer | Decision | Owner | Due date |
| --- | --- | --- | --- | --- | --- | --- | --- |
| E1 | Should the platform generate a simple order invoice PDF? | Contracted: invoices; confirm format | [ ] | | | | |
| E2 | Is GSTIN required for sellers? | Pending | [ ] | | | | |
| E3 | Is GSTIN required for buyers? | Pending | [ ] | | | | |
| E4 | Should HSN codes be captured for products? | Pending | [ ] | | | | |
| E5 | Who supplies tax rates and product tax information? | Pending | [ ] | | | | |
| E6 | Is a GST-compliant tax invoice expected in Phase 1? | Pending | [ ] | | | | |
| E7 | Is full GST e-invoicing required? If yes, mark as additional requirement unless later confirmed as already covered. | Out of explicit proposal scope unless approved | [ ] | | | | |
| E8 | Should the invoice be issued by the seller or by KrishiGateway? | Pending | [ ] | | | | |
| E9 | What business name, address, GSTIN, logo, and legal details should appear on invoices? | Dependency | [ ] | | | | |
| E10 | What financial reports are required by admin? Sales, commission, settlement, refund, soil payout, referral commission? | Contracted: financial reports; confirm list | [ ] | | | | |
| E11 | Are credit notes required? | Pending | [ ] | | | | |
| E12 | Are debit notes required? | Pending | [ ] | | | | |
| E13 | Should buyers download payment receipts separately from invoices? | Contracted: receipts | [ ] | | | | |

**Invoice legal details to be supplied by client:**

| Field | Value |
| --- | --- |
| Legal business name | |
| Trade name | |
| Registered address | |
| GSTIN | |
| PAN | |
| Invoice logo received? | Yes / No |
| Support email / phone | |

**Section E notes:**

___________________________________________________________________________

___________________________________________________________________________

---

## F. Soil testing module

**Contracted facts:** Farmers book a soil test, enter farm/sample location and land details, select a package, and pay prepaid. After payment, booking details go to the partner by API where supported. The partner performs sample collection, laboratory testing, and report preparation. Admin monitors bookings, reports, and partner settlement records.

| # | Question | Type | Discussed | Client answer | Decision | Owner | Due date |
| --- | --- | --- | --- | --- | --- | --- | --- |
| F1 | Which soil testing companies/laboratories are confirmed partners? | Dependency | [ ] | | | | |
| F2 | How many partners are expected at launch? | Pending | [ ] | | | | |
| F3 | Who creates and manages soil testing packages? | Pending | [ ] | | | | |
| F4 | Who determines package prices: admin or individual partners? | Pending | [ ] | | | | |
| F5 | Are prices different based on location, soil type, or test package? | Pending | [ ] | | | | |
| F6 | What farm and sample location details are required? | Contracted fields exist; confirm exact list | [ ] | | | | |
| F7 | Who collects the soil sample? | Contracted: partner operational scope | [ ] | | | | |
| F8 | Who coordinates sample pickup and laboratory delivery? | Contracted: partner | [ ] | | | | |
| F9 | How does the partner receive a booking: API, dashboard, or both? | Contracted: API where supported | [ ] | | | | |
| F10 | Will partners use a dashboard, API integration, or both for the initial release? | Pending | [ ] | | | | |
| F11 | What booking statuses are required? | Pending | [ ] | | | | |
| F12 | Who uploads the final PDF report: partner, admin, or both? | Pending | [ ] | | | | |
| F13 | What is the expected report format? PDF only? | Contracted: PDF | [ ] | | | | |
| F14 | Should farmers receive notifications when reports are ready? | Contracted: transactional alerts; confirm channel | [ ] | | | | |
| F15 | How will partner payouts be calculated and recorded? | Pending | [ ] | | | | |
| F16 | Are existing partner APIs, credentials, or documentation available? | Dependency | [ ] | | | | |
| F17 | Is manual partner assignment, dashboard updates, and PDF upload acceptable for the initial release if API is unavailable? | Contracted fallback | [ ] | | | | |
| F18 | Can micro-entrepreneurs book soil tests, or farmers only? | Pending; proposal assigns farm services to farmer profile | [ ] | | | | |

**Confirmed soil partners:**

| Partner name | Contact person | API available? | Dashboard acceptable? | Packages / prices received? |
| --- | --- | --- | --- | --- |
| | | Yes / No / Unknown | Yes / No | Yes / No |
| | | Yes / No / Unknown | Yes / No | Yes / No |
| | | Yes / No / Unknown | Yes / No | Yes / No |

**Required farm / sample fields:**

___________________________________________________________________________

**Required booking statuses:**

___________________________________________________________________________

**Section F notes:**

___________________________________________________________________________

___________________________________________________________________________

---

## G. Crop insurance module

**Contracted clarification to state in the meeting:** Insurance underwriting, approval, and policy issuance remain the responsibility of the insurance provider. KrishiGateway’s Phase 1 role is lead aggregation and coordination.

Proposal form fields: crop name/type, season, cultivated area (acre/hectare), village/district/state, sowing/harvesting period, requested coverage if known, land/crop documents, and available soil report.

| # | Question | Type | Discussed | Client answer | Decision | Owner | Due date |
| --- | --- | --- | --- | --- | --- | --- | --- |
| G1 | Which insurance providers are confirmed? | Dependency | [ ] | | | | |
| G2 | What types of crop insurance products will be supported? | Pending | [ ] | | | | |
| G3 | What information must farmers submit? Confirm proposal fields and any extras. | Contracted + Pending extras | [ ] | | | | |
| G4 | What land, crop, location, and document information is mandatory? | Pending | [ ] | | | | |
| G5 | Will the client provide the application forms and field requirements? | Dependency | [ ] | | | | |
| G6 | Can admin staff submit enquiries on behalf of farmers using Farmer ID? | Contracted | [ ] | | | | |
| G7 | How will enquiries be assigned to insurance partners: manual admin assignment, automatic by location, or partner self-claim? | Pending | [ ] | | | | |
| G8 | Will partners use a dashboard, API, or both? | Contracted options | [ ] | | | | |
| G9 | What statuses should farmers see? | Pending | [ ] | | | | |
| G10 | What status updates can partners provide? | Pending | [ ] | | | | |
| G11 | How will partner commissions or referral commissions work? | Contracted tracking; rules pending | [ ] | | | | |
| G12 | Is written farmer consent required before sharing documents and personal information? | Contracted: consent and applicable law | [ ] | | | | |
| G13 | Are partner API documents, credentials, and agreements available? | Dependency | [ ] | | | | |
| G14 | Confirm underwriting, approval, and policy issuance stay with the insurer. | Contracted | [ ] | | | | |
| G15 | Should provider contact information be shown to the farmer? | Contracted | [ ] | | | | |

**Confirmed insurance partners:**

| Provider | Contact | Agreement available? | API docs available? | Dashboard acceptable? |
| --- | --- | --- | --- | --- |
| | | Yes / No | Yes / No | Yes / No |
| | | Yes / No | Yes / No | Yes / No |

**Farmer-visible insurance statuses:**

___________________________________________________________________________

**Section G notes:**

___________________________________________________________________________

___________________________________________________________________________

---

## H. NBFC / loan enquiry module

**Contracted clarification to state in the meeting:** Loan assessment, approval, sanction, and disbursement remain the NBFC’s responsibility. KrishiGateway’s Phase 1 role is lead aggregation and coordination.

Proposal form fields: required loan amount, purpose, crop details, landholding/area, farm location, agricultural income/other requested financial details, and supporting documents.

| # | Question | Type | Discussed | Client answer | Decision | Owner | Due date |
| --- | --- | --- | --- | --- | --- | --- | --- |
| H1 | Which NBFCs or lending institutions are confirmed? | Dependency | [ ] | | | | |
| H2 | What loan categories will be supported? | Pending | [ ] | | | | |
| H3 | What eligibility information must be collected? | Pending | [ ] | | | | |
| H4 | What financial, land, and identity documents are required? | Pending | [ ] | | | | |
| H5 | What fields must be included in the loan enquiry form? Confirm proposal fields and extras. | Contracted + Pending extras | [ ] | | | | |
| H6 | Can admin staff create enquiries for farmers using Farmer ID? | Contracted | [ ] | | | | |
| H7 | How will leads be assigned to NBFC partners? | Pending | [ ] | | | | |
| H8 | Will NBFC partners use a dashboard, API, or both? | Contracted options | [ ] | | | | |
| H9 | What status updates can partners provide? | Pending | [ ] | | | | |
| H10 | How will referral commissions be calculated and tracked? | Contracted tracking; rules pending | [ ] | | | | |
| H11 | What consent is required before sharing farmer information? | Contracted | [ ] | | | | |
| H12 | Are partner API documents and credentials available? | Dependency | [ ] | | | | |
| H13 | Confirm loan approval, assessment, sanction, and disbursement stay with the NBFC. | Contracted | [ ] | | | | |
| H14 | What identity documents, if any, may be collected without Aadhaar retrieval? | Pending; Aadhaar retrieval excluded | [ ] | | | | |

**Confirmed NBFC / lenders:**

| Institution | Contact | Agreement available? | API docs available? | Dashboard acceptable? |
| --- | --- | --- | --- | --- |
| | | Yes / No | Yes / No | Yes / No |
| | | Yes / No | Yes / No | Yes / No |

**Farmer-visible loan statuses:**

___________________________________________________________________________

**Section H notes:**

___________________________________________________________________________

___________________________________________________________________________

---

## I. Registration, login, verification and user roles

Do **not** assume Aadhaar data retrieval is included. The proposal allows bank or identity verification APIs only where a legally authorised provider, access, credentials, approvals, and consent are available.

| # | Question | Type | Discussed | Client answer | Decision | Owner | Due date |
| --- | --- | --- | --- | --- | --- | --- | --- |
| I1 | Confirm Farmer registration fields. | Pending | [ ] | | | | |
| I2 | Confirm Micro-Entrepreneur registration fields. | Pending | [ ] | | | | |
| I3 | Confirm seller registration and business details. | Contracted: business registration; confirm fields | [ ] | | | | |
| I4 | Which KYC documents are required for sellers? | Pending | [ ] | | | | |
| I5 | Which KYC documents, if any, are required for farmers or micro-entrepreneurs? | Pending | [ ] | | | | |
| I6 | What bank account information is required from sellers? | Contracted: bank details; confirm fields | [ ] | | | | |
| I7 | Will admin manually verify bank details using cancelled cheque or passbook? | Recommendation / Pending | [ ] | | | | |
| I8 | Is a bank account verification API available and authorised for Phase 1? | Contracted: only if provider available | [ ] | | | | |
| I9 | Is phone OTP mandatory for all user types? | Pending; SMS/OTP is contracted for login | [ ] | | | | |
| I10 | Should staff/admin use password-based authentication in addition to OTP? | Recommendation / Pending | [ ] | | | | |
| I11 | Confirm a single Farmer account is reused across marketplace, soil, insurance, and NBFC. | Contracted | [ ] | | | | |
| I12 | Are additional staff roles or permissions needed beyond Super Admin, Admin, and Staff? | Pending | [ ] | | | | |
| I13 | Who will manage admin and staff accounts? | Pending | [ ] | | | | |
| I14 | Confirm Aadhaar retrieval is excluded. | Contracted exclusion | [ ] | | | | |
| I15 | Confirm DigiLocker is excluded from Phase 1. | Contracted exclusion | [ ] | | | | |

**Farmer registration fields:**

___________________________________________________________________________

**Micro-Entrepreneur registration fields:**

___________________________________________________________________________

**Seller KYC document list:**

___________________________________________________________________________

**Staff permission notes:**

___________________________________________________________________________

**Section I notes:**

___________________________________________________________________________

___________________________________________________________________________

---

## J. SMS, OTP and notifications

**Contracted facts:** SMS/OTP is required for login and transactional alerts. SMS usage and message charges are paid separately by the client. WhatsApp is a future-phase item.

India transactional SMS requires DLT entity registration, sender ID, and approved templates. Without DLT, production OTP cannot be relied upon.

| # | Question | Type | Discussed | Client answer | Decision | Owner | Due date |
| --- | --- | --- | --- | --- | --- | --- | --- |
| J1 | Does the client have a preferred SMS provider? | Pending | [ ] | | | | |
| J2 | Does the client already have an MSG91 or other transactional SMS account? | Dependency | [ ] | | | | |
| J3 | Who will complete DLT entity registration? | Dependency | [ ] | | | | |
| J4 | Is a DLT sender ID already available? | Dependency | [ ] | | | | |
| J5 | Are approved SMS templates available? | Dependency | [ ] | | | | |
| J6 | Confirm the client will bear SMS usage and message charges. | Contracted | [ ] | | | | |
| J7 | Is in-app notification also required? | Pending | [ ] | | | | |
| J8 | Confirm WhatsApp Business API is excluded from Phase 1 unless separately approved. | Contracted exclusion | [ ] | | | | |
| J9 | Is email notification required in Phase 1? Proposal lists email delivery charges as a third-party cost, but does not specify email workflows. | Pending | [ ] | | | | |

### J10. Events that may require SMS

Mark Yes / No for each event.

| Event | SMS required? | In-app required? | Notes |
| --- | --- | --- | --- |
| OTP login | | | |
| Registration | | | |
| Seller approval / rejection | | | |
| Order placement | | | |
| Payment success | | | |
| Payment failure | | | |
| Dispatch | | | |
| Soil booking confirmation | | | |
| Soil report ready | | | |
| Insurance enquiry update | | | |
| Loan enquiry update | | | |
| Settlement completed | | | |
| Refund processed | | | |

**Section J notes:**

___________________________________________________________________________

___________________________________________________________________________

---

## K. Partner and third-party integration readiness

The original request heading was truncated at “Partner and third”. This section completes partner, payment, SMS, storage, and verification readiness.

Fill every cell. Use `Yes`, `No`, or `Unknown`. Do not assume an integration is ready.

| Integration | Documentation available | Credentials available | Sandbox available | Production access | Owner | Pending actions | Manual fallback acceptable? |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Razorpay Standard Checkout | | | | | | | Not applicable for live paid orders |
| Razorpay Route | | | | | | | Manual bank settlement: Yes / No |
| SMS/OTP provider | | | | | | | Non-production only |
| AWS account | | | | | | | |
| Domain and DNS | | | | | | | |
| AWS S3 / file storage | | | | | | | |
| Soil-testing partner API | | | | | | | Dashboard + PDF upload: Yes / No |
| Insurance partner API | | | | | | | Partner dashboard: Yes / No |
| NBFC / loan partner API | | | | | | | Partner dashboard: Yes / No |
| Bank verification API | | | | | | | Admin manual review: Yes / No |

### K1. Integration questions

| # | Question | Type | Discussed | Client answer | Decision | Owner | Due date |
| --- | --- | --- | --- | --- | --- | --- | --- |
| K1.1 | Which integrations are available now, and which are pending? | Dependency | [ ] | | | | |
| K1.2 | Who is the client-side owner for each provider relationship? | Pending | [ ] | | | | |
| K1.3 | Confirm modules may proceed with manual partner workflows where APIs are unavailable. | Contracted fallback | [ ] | | | | |
| K1.4 | Confirm production will not use simulated successful payments. | Planning / security rule | [ ] | | | | |
| K1.5 | Confirm staging and development will use test-mode payment keys only. | Planning rule | [ ] | | | | |
| K1.6 | Who will whitelist domains in Razorpay? | Dependency | [ ] | | | | |
| K1.7 | Are partner commercial agreements signed? | Dependency | [ ] | | | | |

### K2. Modules that can proceed without live integrations

These can be built and demonstrated with adapters and manual workflows, subject to the business decisions above:

- Authentication and role-based access, with non-production OTP fallback until SMS is confirmed
- Seller onboarding, catalogue, inventory, and admin approval
- Buyer browse, cart, enquiry, quotation, and order lifecycle
- Commission rules, payable calculation, ledger, and manual settlement recording
- Soil booking, partner dashboard, and manual report upload
- Insurance and NBFC forms, assisted admin entry, consent, assignment, and partner dashboard
- Admin queues, staff permissions, and audit logs

These cannot be called production-complete until the matching integration is confirmed:

- Live OTP login: SMS/DLT
- Live buyer payment: Razorpay production access
- Automated seller transfer: Route approval and provider confirmation
- Automated partner handoff: respective partner API readiness
- Public production domain: DNS and SSL

**Section K notes:**

___________________________________________________________________________

___________________________________________________________________________

---

## L. AWS, domain, environments and operating costs

The proposal requires AWS hosting. Infrastructure usage charges are borne by the client. AWS Activate credits are application-based and not guaranteed.

| # | Question | Type | Discussed | Client answer | Decision | Owner | Due date |
| --- | --- | --- | --- | --- | --- | --- | --- |
| L1 | Who owns the AWS account: client or LAXNAR during build? | Dependency | [ ] | | | | |
| L2 | Who will pay AWS monthly charges? | Contracted: client | [ ] | | | | |
| L3 | Should LAXNAR assist with AWS Activate credit application? | Contracted assistance; approval not guaranteed | [ ] | | | | |
| L4 | Is `krishigateway.com` owned by the client? | Dependency | [ ] | | | | |
| L5 | Who can change DNS records? | Dependency | [ ] | | | | |
| L6 | Confirm four environments: local development, shared AWS development, staging, production. | Planning recommendation | [ ] | | | | |
| L7 | Confirm developers will not share one mutable local database. | Planning recommendation | [ ] | | | | |
| L8 | May non-production AWS databases share one RDS instance to reduce cost, with production isolated? | Pending cost decision | [ ] | | | | |
| L9 | What production backup retention is required: 14 days, 30 days, or other? | Pending | [ ] | | | | |
| L10 | Preferred AWS region: Mumbai (`ap-south-1`)? | Recommendation | [ ] | | | | |
| L11 | Is a fixed low monthly bill preferred over more scalable managed services? | Pending | [ ] | | | | |
| L12 | Who receives production access at handover? | Pending | [ ] | | | | |

**Section L notes:**

___________________________________________________________________________

___________________________________________________________________________

---

## M. Content, brand, policies and client inputs

The proposal states that the client will help with business content, product categories, policies, partner details, brand assets, domain access, and timely approvals.

| # | Input | Type | Received? | Owner | Due date | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| M1 | Logo and brand colours | Dependency | [ ] Yes [ ] No | | | |
| M2 | Product category and subcategory list | Dependency | [ ] Yes [ ] No | | | |
| M3 | Initial seller list, if any | Dependency | [ ] Yes [ ] No | | | |
| M4 | Terms of use | Dependency | [ ] Yes [ ] No | | | |
| M5 | Privacy policy | Dependency | [ ] Yes [ ] No | | | |
| M6 | Refund and cancellation policy | Dependency | [ ] Yes [ ] No | | | |
| M7 | Shipping / delivery policy | Dependency | [ ] Yes [ ] No | | | |
| M8 | Consent text for sharing farmer data with partners | Dependency | [ ] Yes [ ] No | | | |
| M9 | Support contact details | Dependency | [ ] Yes [ ] No | | | |
| M10 | Commission defaults | Dependency | [ ] Yes [ ] No | | | |
| M11 | Soil package catalogue | Dependency | [ ] Yes [ ] No | | | |
| M12 | Insurance and NBFC partner list | Dependency | [ ] Yes [ ] No | | | |
| M13 | Named Super Admin / Admin users | Dependency | [ ] Yes [ ] No | | | |
| M14 | Sample product data for demonstration | Dependency | [ ] Yes [ ] No | | | |

**Section M notes:**

___________________________________________________________________________

___________________________________________________________________________

---

## N. Legal, consent, security and data sharing

| # | Question | Type | Discussed | Client answer | Decision | Owner | Due date |
| --- | --- | --- | --- | --- | --- | --- | --- |
| N1 | Confirm farmer personal, land, crop, identity, and financial information is shared with providers only with consent and applicable law. | Contracted | [ ] | | | | |
| N2 | Who drafts consent language? | Pending | [ ] | | | | |
| N3 | Can a farmer revoke consent after a lead is assigned? | Pending | [ ] | | | | |
| N4 | How long should KYC, land documents, and soil reports be retained? | Pending | [ ] | | | | |
| N5 | Who may download farmer documents: assigned partner, admin, farmer? | Pending | [ ] | | | | |
| N6 | Confirm KrishiGateway is not the insurer, lender, soil laboratory, or regulated escrow operator. | Contracted | [ ] | | | | |
| N7 | Are there regulatory constraints the client wants reflected in Phase 1 workflows? | Pending | [ ] | | | | |

**Section N notes:**

___________________________________________________________________________

___________________________________________________________________________

---

## O. Items recommended outside contracted Phase 1 scope

These must **not** be treated as included unless the client approves a separate estimate.

| # | Item | Client wants this in Phase 1? | Separate estimate required? | Decision |
| --- | --- | --- | --- | --- |
| O1 | Hindi UI | [ ] Yes [ ] No | [ ] Yes [ ] No | |
| O2 | Additional regional languages | [ ] Yes [ ] No | [ ] Yes [ ] No | |
| O3 | Native Android / iOS apps | [ ] Yes [ ] No | [ ] Yes [ ] No | |
| O4 | B2B ordering between manufacturers, distributors, and retailers | [ ] Yes [ ] No | [ ] Yes [ ] No | |
| O5 | WhatsApp notifications | [ ] Yes [ ] No | [ ] Yes [ ] No | |
| O6 | DigiLocker | [ ] Yes [ ] No | [ ] Yes [ ] No | |
| O7 | Logistics aggregator / live courier tracking | [ ] Yes [ ] No | [ ] Yes [ ] No | |
| O8 | GST e-invoicing | [ ] Yes [ ] No | [ ] Yes [ ] No | |
| O9 | Automated bank penny-drop verification | [ ] Yes [ ] No | [ ] Yes [ ] No | |
| O10 | Cash on Delivery | [ ] Yes [ ] No | [ ] Yes [ ] No | |
| O11 | Guest checkout | [ ] Yes [ ] No | [ ] Yes [ ] No | |
| O12 | Returns and replacements workflow | [ ] Yes [ ] No | [ ] Yes [ ] No | |
| O13 | Aadhaar-based retrieval | Excluded | Not applicable | |

---

## P. Critical decisions that block development rules

These items should be closed in the meeting or given a written due date. Until then they remain pending and must not be implemented as if approved.

| Priority | Decision | Why it blocks | Client answer | Due date |
| --- | --- | --- | --- | --- |
| P1 | Buyer categories and B2B buying | Determines who can purchase | | |
| P2 | Prepaid vs COD | Determines checkout and settlement | | |
| P3 | Seller-wise vs multi-seller payment | Determines order and payment structure | | |
| P4 | Delivery responsibility and dispatch fields | Determines order fulfilment | | |
| P5 | Commission basis and default rates | Determines finance calculations | | |
| P6 | Settlement eligibility, hold period, refund window | Determines when sellers can be paid | | |
| P7 | Manual settlement accepted if Route is unavailable | Determines live payout path | | |
| P8 | Invoice type: simple PDF vs GST tax invoice | Determines invoice fields | | |
| P9 | Soil package pricing owner and partner list | Determines soil booking | | |
| P10 | Insurance and NBFC partner list and fallback dashboard | Determines lead workflow | | |
| P11 | Razorpay merchant and test-key access | Determines payment integration testing | | |
| P12 | SMS provider and DLT status | Determines production login | | |
| P13 | AWS account and domain DNS access | Determines hosting and staging URL | | |
| P14 | Meaning of 31 January 2027: Level A, B, C, or D | Determines delivery commitment | | |

---

## Q. Action register

| # | Action | Owner | Due date | Status |
| --- | --- | --- | --- | --- |
| Q1 | | | | Open |
| Q2 | | | | Open |
| Q3 | | | | Open |
| Q4 | | | | Open |
| Q5 | | | | Open |
| Q6 | | | | Open |
| Q7 | | | | Open |
| Q8 | | | | Open |
| Q9 | | | | Open |
| Q10 | | | | Open |

---

## R. Meeting confirmation

By signing or confirming in writing, the client acknowledges that:

1. The Phase 1 proposal remains the contracted scope.
2. Recommendations in this checklist are not approved unless marked `Approved`.
3. Additional requirements will be estimated separately.
4. Live integrations depend on credentials, documentation, partner cooperation, and provider approval.
5. Manual partner and settlement workflows may be used where APIs or Route are unavailable, if the client accepts that fallback.
6. 31 January 2027 delivery depends on timely decisions, content, credentials, and feedback.

| Role | Name | Signature / confirmation | Date |
| --- | --- | --- | --- |
| Client | | | |
| LAXNAR representative | | | |
| Technical lead | | | |

**Final meeting notes:**

___________________________________________________________________________

___________________________________________________________________________

___________________________________________________________________________
