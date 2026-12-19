---
name: KrishiGateway Phase 1
overview: Revised planning-only architecture and delivery roadmap for KrishiGateway Phase 1. Preserves the approved modular-monolith direction while correcting credentials, payments, AWS environments, schema detail, pending business rules, collaboration, acceptance, and the 31 January delivery split.
todos:
  - id: write-architecture-docs
    content: After approval, write the 18 planning documents under docs/ from this revised architecture, including the integration matrix, schema, payment split, AWS environments, ownership, acceptance scenarios, and four-level roadmap. No application code.
    status: pending
  - id: confirm-open-business-rules
    content: Collect client confirmation for the remaining decisions listed in this plan, including integration readiness, checkout/COD, settlement, invoices, partners, SMS/DLT, AWS/domain, and brand content.
    status: pending
  - id: milestone-0-foundations
    content: After docs approval, initialize the monorepo, per-developer local databases, Prisma schema, auth/RBAC, shared contracts, and portal shell.
    status: pending
  - id: parallel-module-delivery
    content: Execute Seller, Buyer, Soil, Insurance/NBFC, Payments, and Admin milestones using the ownership model, with modules proceeding on adapters and manual fallbacks where live integrations are pending.
    status: pending
  - id: four-level-delivery
    content: Track delivery separately as working staging demonstration, production-ready core platform, live third-party integrations, and final production handover.
    status: pending
isProject: false
---

# KrishiGateway Phase 1 Architecture and Delivery Plan

## Source of truth and current state

The contracted scope is [Docs/KrishiGateway Phase1 FULL WORK.pdf](Docs/KrishiGateway%20Phase1%20FULL%20WORK.pdf). The workspace currently contains only that PDF and this plan. There is no application, git repository, or provisioned infrastructure.

This revision preserves the existing architecture, technology stack, module boundaries, and two-developer strategy. Changes below are limited to justified corrections.

Confirmed planning decisions:
- Phase 1 UI language: English only.
- Marketplace buyer/seller chain beyond the proposal remains open. Architecture follows the PDF: Farmers and Micro-Entrepreneurs buy; Manufacturers, Distributors, and Retailers sell.
- AWS is required from the beginning, with local, shared AWS development, staging, and production environments.
- Some third-party integrations may already be available and others pending. Exact readiness is not yet confirmed item by item and must not be treated as fully unavailable or fully ready.

Out of Phase 1 unless separately approved: DigiLocker, WhatsApp Business API, Aadhaar data retrieval, native mobile apps, Hindi UI, live simulated payments in production.

The proposal target remains 31 January 2027. That date is reassessed later in this plan as four distinct delivery levels, not one undifferentiated go-live.

## Contracted modules

- Seller Portal: registration, documents, bank details, admin approval, catalogue, MOQ, bulk pricing, inventory, orders, dispatch, enquiries, quotations, sales, commission, settlements, basic reports.
- Buyer Portal: Farmer and Micro-Entrepreneur accounts, browse/search, cart, checkout, orders, invoices, payment status, refund/cancellation visibility, enquiries and bulk quotations. Farmer profile is reused for soil, insurance, and loans.
- Soil testing: booking, farm/sample location, package, prepaid payment, partner handoff, status, PDF report, admin monitoring and partner settlement records.
- Insurance and NBFC: farmer forms, assisted admin entry by Farmer ID, assignment, partner dashboard or API, status tracking, provider-wise commission records.
- Payments: Razorpay, commission rules, seller payable, settlement workflow, refunds/reversals where supported, reconciliation. Soil payouts and insurance/NBFC referral commissions tracked separately.
- Central Admin: users, approvals, catalogue, orders, support, soil, insurance/NBFC, commissions, finance, staff RBAC.
- Shared: one backend, one database, common farmer login, responsive web, AWS, SMS/OTP.

## Recommended technology stack

Unchanged. Two developers, Cursor-assisted work, AWS, PostgreSQL, and a modular monolith favor one TypeScript language across the stack.

Frontend comparison:
- Next.js App Router: recommended. One responsive web app, route groups per portal, good mobile layouts, Cursor-friendly.
- React SPA + separate API: workable, weaker first load and SEO for public catalogue pages.
- Angular: heavier for a two-person team.

Backend comparison:
- NestJS: recommended. Module boundaries match Seller, Buyer, Soil, Insurance, Loans, Payments, Admin.
- Plain Express/Fastify: faster to start, weaker structure as modules grow.
- Django: strong admin, splits the team across Python and TypeScript.

ORM comparison:
- Prisma 7: recommended. Readable schema, reviewable SQL migrations, safer for two developers sharing one database.
- Drizzle: good SQL control, more migration conflict risk on a shared schema.
- TypeORM: avoid for a new codebase.

UI: Tailwind CSS + shadcn/ui. Accessible primitives, fast dashboards and forms, consistent across portals.

Final stack:
- Monorepo: `apps/web` Next.js, `apps/api` NestJS, `packages/shared` Zod contracts and types.
- PostgreSQL, Prisma, Redis only if job volume requires it. Phase 1 can start with a Postgres-backed job table.
- Auth: phone OTP plus password for staff/admin; JWT access token in memory or short-lived cookie, refresh token in httpOnly cookie.
- Tests: Vitest/Jest unit, NestJS integration tests, Playwright for checkout, booking, and admin approval paths.
- Payments: Razorpay Standard Checkout for collection. Route is a separate, approval-dependent transfer adapter.

## System architecture

Unchanged modular monolith. One deployable API per environment, one database per environment, clear NestJS modules. No microservices.

```mermaid
flowchart TB
  subgraph clients [Portals]
    SellerUI[SellerPortal]
    BuyerUI[BuyerPortal]
    PartnerUI[PartnerDashboards]
    AdminUI[AdminPanel]
  end

  Web[Next.jsWebApp]
  API[NestJSModularMonolith]
  Auth[AuthAndRBAC]
  DB[(PostgreSQL)]
  S3[AWSS3]
  Jobs[BackgroundJobs]
  Notify[SMSAndInAppNotifications]

  SellerUI --> Web
  BuyerUI --> Web
  PartnerUI --> Web
  AdminUI --> Web
  Web --> API
  API --> Auth
  API --> DB
  API --> S3
  API --> Jobs
  Jobs --> Notify
  API --> Razorpay[Razorpay]
  API --> SoilAdapter[SoilPartnerAdapter]
  API --> InsAdapter[InsuranceAdapter]
  API --> NbfcAdapter[NBFCAdapter]
```

Module boundaries:
- `identity`: users, OTP, sessions, roles, staff permissions.
- `sellers`: business profile, KYC documents, bank details, approval.
- `catalogue`: categories, products, pricing, MOQ, approval, inventory.
- `commerce`: cart, enquiries, quotations, orders, dispatch, invoices, cancellations.
- `payments`: Razorpay collection, webhooks, refunds, payment ledger.
- `settlements`: commission accounting, seller payable, transfer records, reconciliation.
- `soil`: packages, bookings, partner assignment, reports, partner payouts.
- `insurance` and `loans`: enquiries, consent, assignment, partner updates, referral commissions.
- `partners`: partner orgs and partner users.
- `admin`: dashboards, support, configuration.
- `files`, `notifications`, `audit`.

Each module owns its tables and service API. Cross-module calls go through exported services, not direct table writes. Shared contracts live in `packages/shared`.

## Business rules

Contracted facts from the proposal:
- Buyers named in Phase 1: Farmer and Micro-Entrepreneur.
- Sellers named in Phase 1: Manufacturer, Distributor, Retailer.
- Farmer profile is reused for soil testing, insurance, and agricultural loan services.
- Soil testing is prepaid.
- Buyer payments use Razorpay, subject to merchant onboarding.
- Route/marketplace settlement is subject to Razorpay approval and is not a promise of independent escrow or payment aggregation.
- Where a partner API is unavailable, a mutually agreed manual/admin workflow may be used.

Pending client approval. These are working recommendations only and must not be treated as decided:
- B2B buying by distributors or retailers from upstream sellers.
- Prepaid-only checkout versus Cash on Delivery.
- Seller-wise checkout, including whether one cart may contain multiple sellers and whether payment is one order per seller.
- Logistics model, including whether dispatch is seller-entered only.
- Soil package pricing owner: admin, partner, or both.
- Settlement hold period after delivery, and refund window.
- Invoice requirements: simple order invoice versus GSTIN/HSN fields.
- Commission base: item subtotal, shipping, tax, discounts.
- Whether micro-entrepreneurs can access soil, insurance, or loan flows. Proposal text assigns those services to the farmer profile.

Until the client approves a checkout model, implementation planning uses adapter-ready order and payment records that can support seller-wise prepaid checkout, without locking COD or multi-seller payment into the contracted scope.

Commission accounting, once rules are configured, snapshots the applied rule onto the order. Later rule changes do not rewrite history. Soil partner payouts and insurance/NBFC referral commissions remain separate finance records.

## Payment architecture

Payment collection, commission accounting, seller payable, and fund transfer are separate concerns.

```mermaid
flowchart LR
  BuyerPay[BuyerPaymentCollection]
  Capture[RazorpayCaptureAndWebhook]
  Ledger[InternalAccountingLedger]
  Commission[CommissionSnapshot]
  Payable[SellerPayableCalculation]
  RazorpaySettle[RazorpaySettlementToMerchantBank]
  TransferDecision{RouteApprovedAndConfirmed}
  RouteTransfer[RouteLinkedAccountTransfer]
  ManualTransfer[ManualBankTransferWithUTR]
  Reconcile[Reconciliation]

  BuyerPay --> Capture
  Capture --> Ledger
  Capture --> Commission
  Commission --> Payable
  Capture --> RazorpaySettle
  Payable --> TransferDecision
  RazorpaySettle --> TransferDecision
  TransferDecision -->|yes| RouteTransfer
  TransferDecision -->|no| ManualTransfer
  RouteTransfer --> Reconcile
  ManualTransfer --> Reconcile
```

### 1. Payment collection

- Razorpay Standard Checkout collects buyer or farmer payment into the KrishiGateway merchant account, subject to merchant onboarding.
- Server creates the Razorpay order, browser completes checkout, server verifies signature, webhook confirms capture.
- Collection success means the payment is captured by Razorpay. It does not mean the seller has been paid.
- Soil booking payment uses the same collection path, with a separate payable type for the soil partner.

### 2. Commission accounting

- After capture, the platform stores an immutable commission snapshot: rule id, rule type, rate or fixed amount, commission amount, and order reference.
- This is an accounting record of KrishiGateway's contracted marketplace fee.
- Changing a later commission rule does not alter historical snapshots.

### 3. Seller payable calculation

- Seller payable = captured order amount minus commission snapshot, minus successful refunds, plus or minus approved adjustments.
- Payable is a calculated liability in the internal ledger.
- The internal ledger is an accounting and reconciliation record. It is not a regulated escrow, wallet, or payment-aggregation account.
- The platform must not claim that buyer funds are held in trust for sellers.

### 4. Actual fund transfer

A standard Razorpay merchant account settles captured funds to KrishiGateway's own bank account on Razorpay's settlement cycle. It does not, by itself, authorize KrishiGateway to hold seller funds indefinitely or to split payouts to sellers.

Actual seller transfer happens only through one of these confirmed paths:
- Razorpay Route, after Route approval, linked-account onboarding, and written provider confirmation of the supported hold/transfer flow.
- Manual settlement from KrishiGateway's bank account after Razorpay has settled the collected funds to that account, using NEFT/IMPS/UPI and a recorded UTR.

Route approval and provider confirmation are explicit dependencies. Until both exist, the live transfer path is manual settlement. A Route adapter may be coded against sandbox only after Route test access is confirmed.

### Safe manual settlement procedure

1. Confirm payment `captured` and webhook-verified.
2. Confirm Razorpay settlement of those funds to the KrishiGateway merchant bank account, using settlement id and UTR.
3. Confirm the order is eligible under the client-approved hold/refund rule. If that rule is still pending, finance must not auto-release.
4. Confirm no open cancellation, refund, or dispute.
5. Recalculate seller payable from snapshots and refunds.
6. Admin with `settlements.execute` creates a settlement batch.
7. Finance transfers the payable from the company bank account to the verified seller bank account.
8. Record bank UTR, transfer date, amount, actor, and proof document.
9. Second admin or Super Admin marks the settlement reconciled against bank statement and Razorpay settlement report.
10. Seller dashboard shows pending, transferred, failed, or reconciled. Failed transfers remain open liabilities.

Refunds reverse collection through Razorpay where supported, then reverse commission and payable ledger rows. A seller transfer already completed requires a separate recovery workflow and must not be silently netted without audit.

## Database design

PostgreSQL, UUID primary keys, `created_at` and `updated_at` on all tables, `deleted_at` on master data only. Financial rows are append-only or status-transitioned. Amounts are integer paise and are never overwritten.

Developer 1 owns schema and migrations. Each table below lists module ownership and migration dependency.

### Users, buyer profiles, and farmer profiles

These are three different records.

- `users` is the login identity. One person, one phone, one user row.
- `buyer_profiles` is the marketplace purchasing profile. Created only for Farmer and Micro-Entrepreneur roles. Orders, carts, enquiries, and quotations belong to `buyer_profiles`.
- `farmer_profiles` is the farm-services profile. Created only for Farmer role. Soil bookings, insurance enquiries, and loan enquiries belong to `farmer_profiles`.
- A Farmer user has one `users` row, one `buyer_profiles` row, and one `farmer_profiles` row. `farmer_profiles.buyer_profile_id` points to that same user's buyer profile.
- A Micro-Entrepreneur user has one `users` row and one `buyer_profiles` row, and no `farmer_profiles` row, unless the client later approves farm-service access.
- Seller, partner, and staff users have a `users` row and role-specific records. They do not receive buyer or farmer profiles unless a later approved rule grants an additional role.
- Common farmer login means the same `users.id` is used across marketplace and farm services. Farm-service modules must authorize through `farmer_profiles`, not by creating a second account.

```mermaid
erDiagram
  users ||--o{ user_roles : has
  users ||--o| buyer_profiles : buyerIdentity
  users ||--o| farmer_profiles : farmerIdentity
  buyer_profiles ||--o| farmer_profiles : farmerExtension
  users ||--o| seller_businesses : owns
  buyer_profiles ||--o{ orders : places
  farmer_profiles ||--o{ soil_bookings : books
  farmer_profiles ||--o{ insurance_enquiries : submits
  farmer_profiles ||--o{ loan_enquiries : submits
```

### Identity tables

Owner: `identity`. Migration: `001_identity`. Depends on: none.

`users`
- `id uuid PK`
- `phone varchar(15) NOT NULL UNIQUE`
- `email varchar(255) UNIQUE NULL`
- `password_hash text NULL`
- `status varchar(20) NOT NULL` check in (`pending`,`active`,`suspended`,`closed`)
- `last_login_at timestamptz NULL`
- `created_at timestamptz NOT NULL`, `updated_at timestamptz NOT NULL`, `deleted_at timestamptz NULL`
- Indexes: `phone`, `email`, `status`

`user_roles`
- `id uuid PK`
- `user_id uuid NOT NULL FK users(id)`
- `role varchar(40) NOT NULL`
- `created_at timestamptz NOT NULL`
- Unique: (`user_id`,`role`)
- Index: `role`

`staff_permissions`
- `id uuid PK`
- `user_id uuid NOT NULL FK users(id)`
- `permission varchar(80) NOT NULL`
- Unique: (`user_id`,`permission`)

`otp_challenges`
- `id uuid PK`
- `phone varchar(15) NOT NULL`
- `code_hash text NOT NULL`
- `purpose varchar(30) NOT NULL`
- `expires_at timestamptz NOT NULL`
- `attempt_count int NOT NULL DEFAULT 0`
- `consumed_at timestamptz NULL`
- Index: (`phone`,`purpose`,`expires_at`)

`refresh_sessions`
- `id uuid PK`
- `user_id uuid NOT NULL FK users(id)`
- `token_hash text NOT NULL UNIQUE`
- `expires_at timestamptz NOT NULL`
- `revoked_at timestamptz NULL`
- `replaced_by uuid NULL FK refresh_sessions(id)`
- Index: `user_id`

`consent_records`
- `id uuid PK`
- `user_id uuid NOT NULL FK users(id)`
- `purpose varchar(80) NOT NULL`
- `partner_id uuid NULL`
- `granted_at timestamptz NOT NULL`
- `revoked_at timestamptz NULL`
- `evidence_document_id uuid NULL`
- Index: (`user_id`,`purpose`)

### Buyer and farmer tables

Owner: `identity` for profile creation, `commerce` for buyer usage, `soil`/`insurance`/`loans` for farmer usage. Migration: `002_profiles`. Depends on: `001_identity`.

`buyer_profiles`
- `id uuid PK`
- `user_id uuid NOT NULL UNIQUE FK users(id)`
- `buyer_type varchar(30) NOT NULL` check in (`farmer`,`micro_entrepreneur`)
- `display_name varchar(160) NOT NULL`
- `business_name varchar(160) NULL`
- `gstin varchar(15) NULL`
- `created_at timestamptz NOT NULL`, `updated_at timestamptz NOT NULL`, `deleted_at timestamptz NULL`

`farmer_profiles`
- `id uuid PK`
- `user_id uuid NOT NULL UNIQUE FK users(id)`
- `buyer_profile_id uuid NOT NULL UNIQUE FK buyer_profiles(id)`
- `farmer_code varchar(20) NOT NULL UNIQUE`
- `village varchar(120) NULL`, `district varchar(120) NULL`, `state varchar(120) NULL`, `pincode varchar(10) NULL`
- `landholding_acres numeric(10,2) NULL`
- `created_at timestamptz NOT NULL`, `updated_at timestamptz NOT NULL`, `deleted_at timestamptz NULL`
- Check: linked `buyer_profiles.buyer_type = farmer` and matching `user_id`

`addresses`
- `id uuid PK`
- `user_id uuid NOT NULL FK users(id)`
- `label varchar(40) NULL`
- `line1 varchar(200) NOT NULL`, `line2 varchar(200) NULL`
- `village varchar(120) NULL`, `district varchar(120) NOT NULL`, `state varchar(120) NOT NULL`, `pincode varchar(10) NOT NULL`
- `is_default boolean NOT NULL DEFAULT false`
- Index: `user_id`

`farm_parcels`
- `id uuid PK`
- `farmer_profile_id uuid NOT NULL FK farmer_profiles(id)`
- `name varchar(120) NULL`
- `area_acres numeric(10,2) NOT NULL`
- `survey_or_khasra varchar(80) NULL`
- `village varchar(120) NOT NULL`, `district varchar(120) NOT NULL`, `state varchar(120) NOT NULL`
- Index: `farmer_profile_id`

### Seller tables

Owner: `sellers`. Migration: `003_sellers`. Depends on: `001_identity`, `010_files`.

`seller_businesses`
- `id uuid PK`
- `owner_user_id uuid NOT NULL UNIQUE FK users(id)`
- `seller_type varchar(30) NOT NULL` check in (`manufacturer`,`distributor`,`retailer`)
- `legal_name varchar(200) NOT NULL`
- `trade_name varchar(200) NULL`
- `gstin varchar(15) NULL`
- `status varchar(20) NOT NULL` check in (`draft`,`submitted`,`approved`,`rejected`,`suspended`)
- `created_at timestamptz NOT NULL`, `updated_at timestamptz NOT NULL`, `deleted_at timestamptz NULL`
- Index: (`seller_type`,`status`)

`seller_documents`
- `id uuid PK`
- `seller_business_id uuid NOT NULL FK seller_businesses(id)`
- `document_id uuid NOT NULL FK documents(id)`
- `doc_type varchar(40) NOT NULL`
- `status varchar(20) NOT NULL`
- Unique: (`seller_business_id`,`doc_type`,`document_id`)

`seller_bank_accounts`
- `id uuid PK`
- `seller_business_id uuid NOT NULL FK seller_businesses(id)`
- `account_holder varchar(160) NOT NULL`
- `account_number_encrypted text NOT NULL`
- `ifsc varchar(11) NOT NULL`
- `verification_status varchar(20) NOT NULL` check in (`unverified`,`pending`,`verified`,`failed`)
- `is_primary boolean NOT NULL DEFAULT true`
- Index: `seller_business_id`

`seller_approval_events`
- `id uuid PK`
- `seller_business_id uuid NOT NULL FK seller_businesses(id)`
- `actor_user_id uuid NOT NULL FK users(id)`
- `from_status varchar(20) NOT NULL`, `to_status varchar(20) NOT NULL`
- `reason text NULL`
- `created_at timestamptz NOT NULL`

### Catalogue tables

Owner: `catalogue`. Migration: `004_catalogue`. Depends on: `003_sellers`.

`categories`
- `id uuid PK`
- `parent_id uuid NULL FK categories(id)`
- `name varchar(120) NOT NULL`
- `slug varchar(140) NOT NULL UNIQUE`
- `is_active boolean NOT NULL DEFAULT true`
- `deleted_at timestamptz NULL`

`products`
- `id uuid PK`
- `seller_business_id uuid NOT NULL FK seller_businesses(id)`
- `category_id uuid NOT NULL FK categories(id)`
- `name varchar(200) NOT NULL`
- `description text NULL`
- `unit varchar(30) NOT NULL`
- `moq numeric(12,3) NOT NULL`
- `base_price_paise bigint NOT NULL`
- `status varchar(20) NOT NULL` check in (`draft`,`submitted`,`approved`,`rejected`,`archived`)
- `created_at timestamptz NOT NULL`, `updated_at timestamptz NOT NULL`, `deleted_at timestamptz NULL`
- Indexes: (`seller_business_id`,`status`), (`category_id`,`status`), `name`

`product_images`
- `id uuid PK`
- `product_id uuid NOT NULL FK products(id)`
- `document_id uuid NOT NULL FK documents(id)`
- `sort_order int NOT NULL DEFAULT 0`

`product_price_tiers`
- `id uuid PK`
- `product_id uuid NOT NULL FK products(id)`
- `min_qty numeric(12,3) NOT NULL`
- `unit_price_paise bigint NOT NULL`
- Unique: (`product_id`,`min_qty`)

`inventory_lots`
- `id uuid PK`
- `product_id uuid NOT NULL FK products(id)`
- `quantity_available numeric(12,3) NOT NULL`
- `quantity_reserved numeric(12,3) NOT NULL DEFAULT 0`
- `updated_at timestamptz NOT NULL`
- Unique: `product_id`
- Check: quantities >= 0

`product_approval_events`
- `id uuid PK`
- `product_id uuid NOT NULL FK products(id)`
- `actor_user_id uuid NOT NULL FK users(id)`
- `from_status varchar(20) NOT NULL`, `to_status varchar(20) NOT NULL`
- `reason text NULL`
- `created_at timestamptz NOT NULL`

### Commerce tables

Owner: `commerce`. Migration: `005_commerce`. Depends on: `002_profiles`, `004_catalogue`.

`carts`
- `id uuid PK`
- `buyer_profile_id uuid NOT NULL FK buyer_profiles(id)`
- `status varchar(20) NOT NULL` check in (`active`,`checked_out`,`abandoned`)
- Unique partial index: one `active` cart per `buyer_profile_id`

`cart_items`
- `id uuid PK`
- `cart_id uuid NOT NULL FK carts(id)`
- `product_id uuid NOT NULL FK products(id)`
- `quantity numeric(12,3) NOT NULL`
- Unique: (`cart_id`,`product_id`)

`enquiries`
- `id uuid PK`
- `buyer_profile_id uuid NOT NULL FK buyer_profiles(id)`
- `seller_business_id uuid NOT NULL FK seller_businesses(id)`
- `product_id uuid NULL FK products(id)`
- `message text NOT NULL`
- `status varchar(20) NOT NULL`
- Index: (`seller_business_id`,`status`)

`quotations`
- `id uuid PK`
- `enquiry_id uuid NULL FK enquiries(id)`
- `buyer_profile_id uuid NOT NULL FK buyer_profiles(id)`
- `seller_business_id uuid NOT NULL FK seller_businesses(id)`
- `status varchar(20) NOT NULL`
- `valid_until timestamptz NULL`
- `total_paise bigint NULL`

`quotation_items`
- `id uuid PK`
- `quotation_id uuid NOT NULL FK quotations(id)`
- `product_id uuid NOT NULL FK products(id)`
- `quantity numeric(12,3) NOT NULL`
- `unit_price_paise bigint NOT NULL`

`orders`
- `id uuid PK`
- `order_number varchar(30) NOT NULL UNIQUE`
- `buyer_profile_id uuid NOT NULL FK buyer_profiles(id)`
- `seller_business_id uuid NOT NULL FK seller_businesses(id)`
- `status varchar(30) NOT NULL`
- `payment_status varchar(30) NOT NULL`
- `subtotal_paise bigint NOT NULL`
- `commission_paise bigint NULL`
- `seller_payable_paise bigint NULL`
- `shipping_address_id uuid NULL FK addresses(id)`
- `created_at timestamptz NOT NULL`, `updated_at timestamptz NOT NULL`
- Indexes: (`buyer_profile_id`,`created_at`), (`seller_business_id`,`status`), `payment_status`
- Note: seller-wise order shape is the working recommendation and remains pending client approval.

`order_items`
- `id uuid PK`
- `order_id uuid NOT NULL FK orders(id)`
- `product_id uuid NOT NULL FK products(id)`
- `product_name_snapshot varchar(200) NOT NULL`
- `quantity numeric(12,3) NOT NULL`
- `unit_price_paise bigint NOT NULL`
- `line_total_paise bigint NOT NULL`

`order_status_events`
- `id uuid PK`
- `order_id uuid NOT NULL FK orders(id)`
- `actor_user_id uuid NULL FK users(id)`
- `from_status varchar(30) NOT NULL`, `to_status varchar(30) NOT NULL`
- `note text NULL`
- `created_at timestamptz NOT NULL`

`invoices`
- `id uuid PK`
- `order_id uuid NOT NULL UNIQUE FK orders(id)`
- `invoice_number varchar(30) NOT NULL UNIQUE`
- `document_id uuid NULL FK documents(id)`
- `issued_at timestamptz NOT NULL`
- Invoice legal fields remain pending client approval.

`cancellation_requests`
- `id uuid PK`
- `order_id uuid NOT NULL FK orders(id)`
- `requested_by uuid NOT NULL FK users(id)`
- `reason text NOT NULL`
- `status varchar(20) NOT NULL`
- `created_at timestamptz NOT NULL`

`support_tickets`
- `id uuid PK`
- `created_by uuid NOT NULL FK users(id)`
- `subject varchar(200) NOT NULL`
- `status varchar(20) NOT NULL`
- `related_order_id uuid NULL FK orders(id)`
- Index: `status`

### Payment and settlement tables

Owner: `payments` and `settlements`. Migration: `006_payments`. Depends on: `005_commerce`.

`payment_intents`
- `id uuid PK`
- `purpose varchar(30) NOT NULL` check in (`marketplace_order`,`soil_booking`)
- `order_id uuid NULL FK orders(id)`
- `soil_booking_id uuid NULL`
- `amount_paise bigint NOT NULL`
- `currency char(3) NOT NULL DEFAULT 'INR'`
- `razorpay_order_id varchar(64) NULL UNIQUE`
- `status varchar(20) NOT NULL`
- `idempotency_key varchar(80) NOT NULL UNIQUE`
- Check: exactly one of `order_id` or `soil_booking_id` is present

`payments`
- `id uuid PK`
- `payment_intent_id uuid NOT NULL FK payment_intents(id)`
- `razorpay_payment_id varchar(64) NULL UNIQUE`
- `amount_paise bigint NOT NULL`
- `status varchar(20) NOT NULL`
- `captured_at timestamptz NULL`
- `raw_method varchar(40) NULL`

`payment_webhook_events`
- `id uuid PK`
- `provider_event_id varchar(80) NOT NULL UNIQUE`
- `event_type varchar(80) NOT NULL`
- `payload jsonb NOT NULL`
- `processed_at timestamptz NULL`
- `processing_error text NULL`

`refunds`
- `id uuid PK`
- `payment_id uuid NOT NULL FK payments(id)`
- `amount_paise bigint NOT NULL`
- `razorpay_refund_id varchar(64) NULL UNIQUE`
- `status varchar(20) NOT NULL`
- `reason text NULL`
- `created_at timestamptz NOT NULL`

`ledger_entries`
- `id uuid PK`
- `entry_type varchar(40) NOT NULL`
- `direction varchar(10) NOT NULL` check in (`debit`,`credit`)
- `amount_paise bigint NOT NULL`
- `order_id uuid NULL FK orders(id)`
- `payment_id uuid NULL FK payments(id)`
- `settlement_id uuid NULL`
- `soil_booking_id uuid NULL`
- `created_at timestamptz NOT NULL`
- Index: (`entry_type`,`created_at`)
- Ledger rows are accounting entries, not escrow balances.

`commission_rules`
- `id uuid PK`
- `scope varchar(20) NOT NULL` check in (`global`,`seller`)
- `seller_business_id uuid NULL FK seller_businesses(id)`
- `rule_type varchar(20) NOT NULL` check in (`percentage`,`fixed`)
- `percentage_bps int NULL`
- `fixed_paise bigint NULL`
- `is_active boolean NOT NULL DEFAULT true`
- `created_at timestamptz NOT NULL`

`order_commission_snapshots`
- `id uuid PK`
- `order_id uuid NOT NULL UNIQUE FK orders(id)`
- `commission_rule_id uuid NOT NULL FK commission_rules(id)`
- `rule_type varchar(20) NOT NULL`
- `commission_paise bigint NOT NULL`
- `seller_payable_paise bigint NOT NULL`
- `created_at timestamptz NOT NULL`

`seller_settlements`
- `id uuid PK`
- `seller_business_id uuid NOT NULL FK seller_businesses(id)`
- `status varchar(20) NOT NULL` check in (`draft`,`pending_transfer`,`transferred`,`failed`,`reconciled`)
- `method varchar(20) NOT NULL` check in (`manual_bank`,`razorpay_route`)
- `amount_paise bigint NOT NULL`
- `bank_utr varchar(64) NULL`
- `route_transfer_id varchar(64) NULL`
- `initiated_by uuid NOT NULL FK users(id)`
- `reconciled_by uuid NULL FK users(id)`
- `created_at timestamptz NOT NULL`, `updated_at timestamptz NOT NULL`

`settlement_items`
- `id uuid PK`
- `settlement_id uuid NOT NULL FK seller_settlements(id)`
- `order_id uuid NOT NULL UNIQUE FK orders(id)`
- `payable_paise bigint NOT NULL`

`reconciliation_runs`
- `id uuid PK`
- `period_start date NOT NULL`, `period_end date NOT NULL`
- `status varchar(20) NOT NULL`
- `notes text NULL`
- `created_by uuid NOT NULL FK users(id)`
- `created_at timestamptz NOT NULL`

### Soil, insurance, and loan tables

Owner: `soil`, `insurance`, `loans`, `partners`. Migration: `007_farm_services`. Depends on: `002_profiles`, `006_payments`, `010_files`.

`soil_partners`
- `id uuid PK`
- `name varchar(200) NOT NULL`
- `status varchar(20) NOT NULL`
- `api_mode varchar(20) NOT NULL` check in (`manual`,`sandbox`,`live`)

`soil_packages`
- `id uuid PK`
- `soil_partner_id uuid NULL FK soil_partners(id)`
- `name varchar(160) NOT NULL`
- `price_paise bigint NOT NULL`
- `is_active boolean NOT NULL DEFAULT true`
- Pricing owner remains pending client approval.

`soil_bookings`
- `id uuid PK`
- `booking_number varchar(30) NOT NULL UNIQUE`
- `farmer_profile_id uuid NOT NULL FK farmer_profiles(id)`
- `soil_package_id uuid NOT NULL FK soil_packages(id)`
- `soil_partner_id uuid NULL FK soil_partners(id)`
- `farm_parcel_id uuid NULL FK farm_parcels(id)`
- `status varchar(30) NOT NULL`
- `payment_status varchar(30) NOT NULL`
- `collection_address text NOT NULL`
- Index: (`farmer_profile_id`,`created_at`), (`soil_partner_id`,`status`)

`soil_booking_events`
- `id uuid PK`
- `soil_booking_id uuid NOT NULL FK soil_bookings(id)`
- `actor_user_id uuid NULL FK users(id)`
- `from_status varchar(30) NOT NULL`, `to_status varchar(30) NOT NULL`
- `created_at timestamptz NOT NULL`

`soil_reports`
- `id uuid PK`
- `soil_booking_id uuid NOT NULL UNIQUE FK soil_bookings(id)`
- `document_id uuid NOT NULL FK documents(id)`
- `uploaded_by uuid NOT NULL FK users(id)`
- `received_at timestamptz NOT NULL`

`soil_partner_payouts`
- `id uuid PK`
- `soil_partner_id uuid NOT NULL FK soil_partners(id)`
- `soil_booking_id uuid NOT NULL UNIQUE FK soil_bookings(id)`
- `amount_paise bigint NOT NULL`
- `status varchar(20) NOT NULL`
- `bank_utr varchar(64) NULL`

`finance_partners`
- `id uuid PK`
- `partner_type varchar(20) NOT NULL` check in (`insurance`,`nbfc`)
- `name varchar(200) NOT NULL`
- `status varchar(20) NOT NULL`
- `api_mode varchar(20) NOT NULL`

`partner_users`
- `id uuid PK`
- `user_id uuid NOT NULL FK users(id)`
- `soil_partner_id uuid NULL FK soil_partners(id)`
- `finance_partner_id uuid NULL FK finance_partners(id)`
- Check: exactly one partner reference is present

`insurance_enquiries`
- `id uuid PK`
- `enquiry_number varchar(30) NOT NULL UNIQUE`
- `farmer_profile_id uuid NOT NULL FK farmer_profiles(id)`
- `created_by_user_id uuid NOT NULL FK users(id)`
- `crop_name varchar(120) NOT NULL`
- `season varchar(40) NULL`
- `cultivated_area numeric(10,2) NOT NULL`
- `area_unit varchar(20) NOT NULL`
- `village varchar(120) NOT NULL`, `district varchar(120) NOT NULL`, `state varchar(120) NOT NULL`
- `sowing_period varchar(80) NULL`, `harvesting_period varchar(80) NULL`
- `requested_coverage_paise bigint NULL`
- `soil_report_id uuid NULL FK soil_reports(id)`
- `status varchar(30) NOT NULL`
- `assisted_entry boolean NOT NULL DEFAULT false`

`loan_enquiries`
- `id uuid PK`
- `enquiry_number varchar(30) NOT NULL UNIQUE`
- `farmer_profile_id uuid NOT NULL FK farmer_profiles(id)`
- `created_by_user_id uuid NOT NULL FK users(id)`
- `amount_paise bigint NOT NULL`
- `purpose varchar(200) NOT NULL`
- `crop_details text NULL`
- `landholding_acres numeric(10,2) NULL`
- `farm_location text NOT NULL`
- `income_details text NULL`
- `status varchar(30) NOT NULL`
- `assisted_entry boolean NOT NULL DEFAULT false`

`enquiry_documents`
- `id uuid PK`
- `insurance_enquiry_id uuid NULL FK insurance_enquiries(id)`
- `loan_enquiry_id uuid NULL FK loan_enquiries(id)`
- `document_id uuid NOT NULL FK documents(id)`
- Check: exactly one enquiry reference is present

`enquiry_assignments`
- `id uuid PK`
- `finance_partner_id uuid NOT NULL FK finance_partners(id)`
- `insurance_enquiry_id uuid NULL FK insurance_enquiries(id)`
- `loan_enquiry_id uuid NULL FK loan_enquiries(id)`
- `assigned_by uuid NOT NULL FK users(id)`
- `consent_record_id uuid NOT NULL FK consent_records(id)`
- `assigned_at timestamptz NOT NULL`
- Check: exactly one enquiry reference is present

`enquiry_status_events`
- `id uuid PK`
- `insurance_enquiry_id uuid NULL`
- `loan_enquiry_id uuid NULL`
- `actor_user_id uuid NOT NULL FK users(id)`
- `from_status varchar(30) NOT NULL`, `to_status varchar(30) NOT NULL`
- `note text NULL`
- `created_at timestamptz NOT NULL`

`referral_commissions`
- `id uuid PK`
- `finance_partner_id uuid NOT NULL FK finance_partners(id)`
- `insurance_enquiry_id uuid NULL`
- `loan_enquiry_id uuid NULL`
- `amount_paise bigint NOT NULL`
- `status varchar(20) NOT NULL`
- `received_at timestamptz NULL`

### Platform tables

Owner: `files`, `notifications`, `audit`, `jobs`. Migration: `010_files` before seller documents; `011_platform` after core modules.

`documents`
- `id uuid PK`
- `owner_user_id uuid NOT NULL FK users(id)`
- `bucket_key text NOT NULL UNIQUE`
- `mime_type varchar(120) NOT NULL`
- `byte_size bigint NOT NULL`
- `visibility varchar(20) NOT NULL` check in (`private`,`partner_assigned`,`public_catalogue`)
- `created_at timestamptz NOT NULL`, `deleted_at timestamptz NULL`

`notifications`
- `id uuid PK`
- `user_id uuid NOT NULL FK users(id)`
- `channel varchar(20) NOT NULL`
- `template_key varchar(80) NOT NULL`
- `status varchar(20) NOT NULL`
- `created_at timestamptz NOT NULL`

`audit_logs`
- `id uuid PK`
- `actor_user_id uuid NULL FK users(id)`
- `action varchar(80) NOT NULL`
- `entity_type varchar(80) NOT NULL`
- `entity_id uuid NULL`
- `metadata jsonb NULL`
- `created_at timestamptz NOT NULL`
- Index: (`entity_type`,`entity_id`), `created_at`

`job_queue`
- `id uuid PK`
- `job_type varchar(80) NOT NULL`
- `payload jsonb NOT NULL`
- `status varchar(20) NOT NULL`
- `run_after timestamptz NOT NULL`
- `attempt_count int NOT NULL DEFAULT 0`
- Index: (`status`,`run_after`)

### Constraints and transaction boundaries

- One active cart per buyer profile.
- Unique order, booking, enquiry, invoice, Razorpay payment, and webhook event identifiers.
- Inventory reserve/decrement and order creation in one transaction.
- After webhook verification: insert webhook event, mark payment captured, mark payable purpose paid, write ledger rows, write commission snapshot.
- Refund success writes refund and reversing ledger rows in one transaction.
- Settlement batch freezes payable snapshots; later refunds cannot silently change a reconciled settlement.
- Soft-deleted products remain referenced by historical order items.

## Authentication and RBAC

Unchanged in principle. Common login. Farmer identity is shared across marketplace, soil, insurance, and loans through `users` + `farmer_profiles`.

Roles: Super Admin, Admin, Staff, Manufacturer, Distributor, Retailer, Farmer, Micro-Entrepreneur, Soil Testing Partner, Insurance Partner, NBFC Partner.

Authorization is enforced in NestJS guards on every protected route. Frontend route hiding is only UX.

Permission model:
- Role grants portal access.
- Staff uses explicit permissions such as `sellers.approve`, `products.approve`, `orders.read`, `settlements.execute`, `soil.manage`, `enquiries.assign`, `finance.read`.
- Sellers access only their business data.
- Partners access only assigned bookings or leads, and only after farmer consent is recorded.
- Farmers access only their own orders, bookings, enquiries, documents, and reports.
- Marketplace orders authorize through `buyer_profiles`. Farm services authorize through `farmer_profiles`.

## API contracts

Unchanged conventions. REST, JSON, version prefix `/api/v1`.

Success: `{ "data": ..., "meta": { "requestId": "..." } }`
List: `{ "data": [...], "meta": { "page", "pageSize", "total", "requestId" } }`
Error: `{ "error": { "code", "message", "details" }, "meta": { "requestId" } }`

- Auth: Bearer access token. Refresh via httpOnly cookie.
- Pagination: `page`, `pageSize`, max 100.
- Validation: Zod schemas shared by web and API.
- Idempotency-Key required on checkout, payment confirmation, refund, and settlement execute.
- Webhooks verified by provider signature.

Full request/response schemas belong in `API_CONTRACTS.md` after approval.

## Third-party integrations

Every adapter has `manual`, `sandbox`, and `live` modes. Production never uses fake successful payments. Readiness below is unknown until the owner confirms each cell.

### Integration readiness matrix

| Integration | Documentation available | Credentials available | Sandbox available | Production access | Owner | Pending actions |
| --- | --- | --- | --- | --- | --- | --- |
| Razorpay Standard Checkout | Requires confirmation | Requires confirmation | Requires confirmation | Requires confirmation | Client + Dev 1 | Confirm merchant account, test keys, webhook secret, domain whitelist |
| Razorpay Route | Requires confirmation | Requires confirmation | Requires confirmation | Requires confirmation | Client + Razorpay | Confirm Route application status, turnover eligibility, linked-account process |
| SMS/OTP provider | Requires confirmation | Requires confirmation | Requires confirmation | Requires confirmation | Client | Confirm provider, DLT entity, sender ID, templates |
| AWS account | Requires confirmation | Requires confirmation | Requires confirmation | Requires confirmation | Client + Dev 1 | Confirm account owner, billing, IAM users, region |
| Domain and DNS | Requires confirmation | Requires confirmation | Not applicable | Requires confirmation | Client | Confirm krishigateway.com ownership and DNS access |
| AWS S3 | Requires confirmation | Requires confirmation | Requires confirmation | Requires confirmation | Dev 1 | Create after AWS account confirmation |
| Soil-testing partner API | Requires confirmation | Requires confirmation | Requires confirmation | Requires confirmation | Client + partner | Confirm partner list, docs, credentials, field mapping |
| Insurance partner API | Requires confirmation | Requires confirmation | Requires confirmation | Requires confirmation | Client + partner | Confirm partner list, docs, credentials, consent fields |
| NBFC/loan partner API | Requires confirmation | Requires confirmation | Requires confirmation | Requires confirmation | Client + partner | Confirm partner list, docs, credentials, consent fields |
| Bank verification API | Requires confirmation | Requires confirmation | Requires confirmation | Requires confirmation | Client | Confirm whether an authorised provider will be used in Phase 1 |

### Adapter requirements

Razorpay Standard Checkout:
- Needed: merchant account, keys, webhook secret, domain whitelist.
- Flow: create order server-side, checkout, verify signature, trust webhook for capture.
- Webhooks: `payment.captured`, `payment.failed`, `refund.processed`, `refund.failed`, `settlement.processed`.
- Test-mode requirement: staging and shared AWS development use test keys only.
- Fallback: collection cannot be marked paid without verified provider confirmation. Admin exception marking is forbidden in production.

Razorpay Route:
- Needed: Route approval, linked accounts, transfer webhooks, provider confirmation of hold/transfer behavior.
- If unavailable: manual settlement procedure above.
- Risk: high. Optional for collection; required only for automated seller transfer.

SMS/OTP:
- Needed: provider, DLT registration, sender ID, approved templates.
- Non-production fallback: logged OTP only in local and shared AWS development, and only if SMS sandbox is not yet confirmed.
- Production login cannot depend on a stub.

Soil, insurance, NBFC:
- If API readiness is unconfirmed or unavailable: admin assignment, partner dashboard, in-platform status updates, manual PDF upload, consent before share.

Bank verification:
- Manual admin review of cancelled cheque or passbook remains available.
- No Aadhaar fetch.

## Modules that can proceed without live integrations

These can be built and demonstrated on local and shared AWS development using adapters, seed data, and manual partner workflows:
- Auth/RBAC, using non-production OTP fallback until SMS is confirmed.
- Seller onboarding, document upload to environment S3 or local file adapter, admin approval.
- Catalogue, inventory, product approval.
- Buyer browse, cart, enquiry, quotation.
- Order lifecycle, dispatch, cancellation request, invoice PDF generation.
- Commission rules, payable calculation, ledger, manual settlement recording.
- Soil booking workflow, partner dashboard, manual report upload.
- Insurance/NBFC forms, assisted admin entry, consent, assignment, partner dashboard.
- Admin queues, staff permissions, audit logs.

These cannot be called complete for production until the matching integration is confirmed:
- Live OTP login: SMS/DLT.
- Live buyer payment: Razorpay merchant production access.
- Automated seller transfer: Route approval and provider confirmation.
- Automated partner handoff: respective partner API readiness.
- Public production domain: DNS and SSL.

## AWS environments

Region: `ap-south-1` Mumbai. AWS from the beginning. Four environments.

### Local development
- Each developer runs an independent Docker PostgreSQL and local file/S3 adapter or personal bucket prefix.
- No shared mutable local database.
- Each developer applies migrations to their own database.
- Secrets stay in local untracked env files.
- Razorpay and SMS use sandbox or explicit non-production fallbacks.

### Shared AWS development
- Shared integration environment for merged `develop` builds.
- Own compute, own database, own S3 bucket, own secrets.
- Developers do not use this database as their daily local workspace.
- Test-mode third-party keys only.
- Resettable seed data. Daily backups with short retention.

### Staging
- Client demonstration and pre-production verification.
- Own compute, database, bucket, secrets, and DNS name such as `staging.krishigateway.com` if DNS is available.
- Razorpay test mode. No live charges.
- Production-like IAM, HTTPS, backups, and restore check.

### Production
- Live users and live payments only after handover approval.
- Own compute, RDS, bucket, secrets, domain.
- No developer laptop access to the production database except audited break-glass.
- Automated backups, deletion protection, longer retention.

Isolation rules:
- Separate databases, buckets, parameter paths, and third-party keys per AWS environment.
- Live keys never stored in local, shared AWS development, or staging.
- RDS is not publicly open. Access through the application role or audited admin path.
- Production and staging must not share a database instance with local development.

Recommended services, still cost-conscious:
- Compute: ECS Express Mode on Fargate, or Lightsail containers if a fixed low bill is required. Avoid App Runner for a new account. Avoid EKS.
- Database: RDS PostgreSQL. Production Single-AZ with automated backups for Phase 1. Shared AWS development and staging may use smaller RDS instances. A cost option, pending client approval, is separate databases on one non-production RDS instance; production remains isolated.
- Files: S3. CloudFront for public catalogue images. Signed URLs for private documents.
- DNS/SSL: Route 53 + ACM after domain access is confirmed.
- Secrets: SSM Parameter Store SecureString, path-prefixed by environment.
- Logs/monitoring: CloudWatch, alarms on 5xx, webhook failures, backup failures.
- Jobs: in-API worker or a second small task.
- CI/CD: GitHub Actions. `develop` deploys shared AWS development. Tagged release candidates deploy staging. Production deploy is manual approval after staging acceptance.
- Network: public tasks plus security groups remain acceptable for Phase 1 to avoid NAT Gateway cost.

Backups:
- Shared AWS development: daily, 3-day retention.
- Staging: daily, 7-day retention, restore drill before production handover.
- Production: automated RDS backups, 14 to 30 day retention pending client confirmation, snapshot before each release.

Indicative cost cannot be finalized until AWS account ownership and environment sizing are confirmed. AWS Activate credits are not assumed.

## Two-developer collaboration

Ownership model retained.

Developer 1:
- Architecture coordination, repo standards, Prisma schema, auth/RBAC.
- Seller Portal, payments, commission, settlements, finance admin, AWS.

Developer 2:
- Design system and buyer/marketplace UI.
- Soil, insurance, NBFC, partner dashboards, notifications UI, module integration.

### Shared file ownership

Developer 1 owns:
- `apps/api/prisma/schema.prisma`
- `apps/api/prisma/migrations/**`
- `apps/api/src/modules/identity/**`
- `apps/api/src/modules/sellers/**`
- `apps/api/src/modules/catalogue/**`
- `apps/api/src/modules/payments/**`
- `apps/api/src/modules/settlements/**`
- `apps/api/src/modules/audit/**`
- `infra/**`
- `.github/workflows/**`

Developer 2 owns:
- `apps/web/src/components/ui/**`
- `apps/web/src/app/(buyer)/**`
- `apps/web/src/app/(partner)/**`
- `apps/api/src/modules/commerce/**` buyer-facing services after order contracts are agreed
- `apps/api/src/modules/soil/**`
- `apps/api/src/modules/insurance/**`
- `apps/api/src/modules/loans/**`
- `apps/api/src/modules/partners/**`
- `apps/api/src/modules/notifications/**`

Joint ownership, change requires both developers:
- `packages/shared/**`
- `apps/api/src/app.module.ts`
- `apps/web/src/app/layout.tsx` and portal route registration
- `docs/API_CONTRACTS.md`
- `docs/DATABASE_SCHEMA.md`

Admin UI follows domain: seller/finance/admin RBAC screens to Dev 1; buyer/soil/enquiry screens to Dev 2.

### Migrations, contracts, and pull requests

- Only Developer 1 creates migration files. Developer 2 requests schema changes in the PR description or a schema ticket; Developer 1 writes the migration.
- Shared contract changes are proposed in `packages/shared` and approved by both developers before dependent UI or API work merges.
- Feature branches from `develop`: `feat/<module>-<short-name>`.
- No direct commits to `main` or `develop`.
- Every PR needs one reviewer. Schema PRs are reviewed by Developer 2. Shared-contract PRs need both approvals.
- CI must pass lint, unit tests, and migration check.
- Integration order: contract PR, then API PR, then UI PR, unless a single PR contains all three and both developers approve.
- `develop` is merged to shared AWS development daily.
- Conflict rule: schema and approved contracts win. Stop and re-agree before rewriting the other developer's module.

## UI/UX direction

Unchanged. Professional, mobile-first, English, large tap targets, visible status, shadcn/ui, farmer bottom nav, business sidebar, required empty/loading/error states.

## Security and data protection

Unchanged controls, with environment isolation added:
- argon2id passwords, hashed OTP, refresh-token rotation.
- Rate limits, server-side validation, RBAC plus resource ownership.
- Private S3 and signed URLs. Partner access only to assigned records after consent.
- Razorpay webhook HMAC on raw body.
- Separate secrets per environment. No production secrets on laptops.
- Audit log for approvals, document views, enquiry assignment, refunds, settlements, permission changes.
- Backup restore drill on staging before production handover.

## End-to-end acceptance scenarios

These scenarios are the Phase 1 acceptance backbone. Staging demonstration may use test-mode payments and manual partner workflows. Production handover requires the live-integration variants where the client has confirmed access.

1. Seller onboarding
- Manufacturer, distributor, or retailer registers, uploads documents and bank details, submits for approval.
- Unapproved seller cannot publish products.
- Admin approves or rejects with reason. Seller sees status.

2. Product approval
- Approved seller creates a product with category, price, MOQ, bulk tier, and stock.
- Product remains hidden from buyers until admin approval.
- Rejected product shows reason and can be resubmitted.

3. Farmer checkout
- Farmer logs in with the common account, browses an approved product, adds it to cart, and checks out under the client-approved checkout rule.
- Payment remains unpaid until verified collection succeeds.
- Farmer sees order, payment status, and invoice after capture.

4. Seller order fulfilment
- Seller sees the paid order, confirms, enters dispatch details, and updates status.
- Farmer sees tracking status.
- Cancellation request is visible to buyer, seller, and admin.

5. Soil booking
- Farmer uses the same login, enters farm/sample details, selects a package, and completes prepaid payment.
- Booking appears in farmer dashboard and admin monitor.
- Partner receives the booking by API if confirmed, otherwise by partner dashboard.

6. Partner reporting
- Soil partner updates collection/testing status.
- Partner or admin uploads the report PDF.
- Farmer views and downloads the report. Unrelated users cannot access it.

7. Insurance/NBFC lead assignment
- Farmer submits an enquiry, or admin creates/updates it by Farmer ID after a call.
- Farmer grants consent. Admin assigns the lead to one onboarded partner.
- Assigned partner sees only that lead and permitted documents, then updates contact/status.
- Farmer sees status and provider contact. Other partners cannot see the lead.

8. Payment reconciliation
- Captured marketplace payment creates ledger rows and a commission snapshot.
- Seller payable is visible and distinct from transfer status.
- If Route is not confirmed, admin records manual settlement with UTR after merchant-bank settlement.
- Refund updates payment, ledger, and payable.
- Finance can reconcile Razorpay settlement, platform ledger, and bank UTR for a date range.

## Delivery roadmap

31 January 2027 is reassessed as four delivery levels.

### Level A. Working staging demonstration
Target: 31 January 2027, high risk but the only realistic January outcome.
- Shared AWS development and staging exist.
- English responsive portals, RBAC, seller onboarding, catalogue, buyer order flow, soil and enquiry workflows with manual partner handling.
- Razorpay test-mode collection if test credentials are confirmed; otherwise staging demo uses only confirmed non-production payment access.
- Commission ledger and manual settlement recording.
- Acceptance scenarios 1 to 8 demonstrated on staging with the confirmed fallbacks.

### Level B. Production-ready core platform
Target: after Level A hardening. Not assumed complete on 31 January.
- Production AWS environment, backups, restore drill, monitoring, security pass.
- No stub OTP or fake payment success.
- Manual settlement procedure operational.
- Core modules stable without live partner APIs.

### Level C. Live third-party integrations
Target: depends on credential and approval confirmation.
- Live SMS/OTP.
- Live Razorpay collection.
- Route transfers only if approved and provider-confirmed.
- Live soil, insurance, and NBFC APIs where documentation and credentials exist.
- Each integration goes live independently. Missing APIs remain on manual fallback.

### Level D. Final production handover
Target: after Level B, plus every live integration the client confirms as in-scope for launch.
- Production domain, runbooks, admin training, backup restore evidence, reconciliation sample, access handover.

### Milestone sequence

Milestone 0, foundations: repo, per-developer local DBs, schema, auth, design system, shared AWS development skeleton after AWS confirmation.
Milestone 1, Seller Portal.
Milestone 2, Buyer Portal.
Milestone 3, Soil testing with manual partner fallback.
Milestone 4, Insurance and NBFC with manual partner fallback.
Milestone 5, payment collection, commission accounting, payable, manual settlement, Route adapter only if sandbox is confirmed.
Milestone 6, admin completion, staging demonstration.
Later gates: production-ready core, live integrations, final handover.

Honest schedule assessment:
- 31 January 2027 can at best be Level A, and only if architecture approval, content, and at least staging credentials arrive immediately.
- Level B is unlikely to be honestly complete on the same date as first staging demo.
- Level C cannot be dated until the readiness matrix is confirmed.
- Level D cannot precede Level B and the launch-critical subset of Level C.

Updated task notes:
- T0.2 uses per-developer local databases, not a shared local database.
- T0.5 creates shared AWS development after AWS access is confirmed.
- T2.3 checkout follows the client-approved model; until then, order/payment contracts stay adapter-ready.
- T5.x separates collection, ledger, payable, and transfer.
- T6.4 is Level A staging demonstration, not final production handover.

Each task after approval will carry ID, module, owner, files, acceptance criteria, tests, estimate, and checkpoint in `DEVELOPMENT_ROADMAP.md` and `TASK_TRACKER.md`.

## Documentation to produce after approval

Create these files under `docs/` before application coding. Each document must reflect this revision.

1. `PROJECT_OVERVIEW.md`
2. `PROJECT_ARCHITECTURE.md`
3. `TECHNOLOGY_STACK.md`
4. `DATABASE_SCHEMA.md` with the implementation-ready tables in this plan
5. `DATABASE_ER_DIAGRAM.md` including users, buyer profiles, and farmer profiles
6. `API_CONTRACTS.md`
7. `RBAC_MATRIX.md`
8. `MODULE_BREAKDOWN.md`
9. `MODULE_OWNERSHIP.md` with the shared-file ownership list
10. `DEVELOPMENT_GUIDELINES.md`
11. `GIT_WORKFLOW.md`
12. `INTEGRATION_PLAN.md` with readiness matrix, fallbacks, and test-mode rules
13. `AWS_INFRASTRUCTURE.md` with four environments
14. `SECURITY_PLAN.md`
15. `TESTING_STRATEGY.md` including the eight acceptance scenarios
16. `DEVELOPMENT_ROADMAP.md` with Levels A to D
17. `TASK_TRACKER.md`
18. `THIRD_PARTY_DEPENDENCIES.md` with the readiness matrix and pending actions

## Remaining decisions requiring client confirmation

Integration readiness:
- For each matrix row: documentation, credentials, sandbox, production access, owner, and pending action.

Payments and commerce:
- Razorpay merchant status and whether test keys can be issued now.
- Route application status and provider confirmation of any hold/transfer behavior.
- Checkout model, including COD and seller-wise versus multi-seller payment.
- Settlement hold period, refund window, and who may execute manual transfers.
- Invoice legal fields.

Marketplace and operations:
- Whether distributors or retailers may buy upstream in Phase 1.
- Logistics responsibility and dispatch fields.
- Soil package pricing owner.
- Launch partner list for soil, insurance, and NBFC.
- Whether micro-entrepreneurs may use farm services.

Platform access:
- SMS provider and DLT timeline.
- AWS account owner, billing, and IAM access.
- Domain DNS access.
- GitHub organization.
- Backup retention for production.
- Whether non-production AWS databases may share one RDS instance.

Content:
- Brand assets, category list, policy pages, commission defaults.

Until answered, those items remain pending. They are not treated as approved business rules.

## Recommendations outside contracted scope

Track separately; do not build unless approved:
- Hindi UI.
- B2B ordering between manufacturers, distributors, and retailers.
- WhatsApp notifications.
- DigiLocker.
- Logistics tracking integration.
- GST e-invoice.
- Automated bank penny-drop.
- Native apps.

## Approval gate

No application code, dependency install, database creation, AWS provisioning, or live integration until this revised architecture is reviewed and approved. After approval, the first execution step is writing the 18 documents, then Milestone 0 foundations.
