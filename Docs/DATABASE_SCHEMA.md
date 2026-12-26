# Database Schema — Seller and Buyer Slice

PostgreSQL with UUID primary keys. Money is stored in paise.

## Identity

- `users`: phone, email, password hash, status
- `user_roles`: farmer, micro_entrepreneur, distributor, retailer, manufacturer, admin, staff
- `otp_challenges`, `refresh_sessions`
- `buyer_profiles`: buyer_type farmer | micro_entrepreneur | distributor | retailer
- `farmer_profiles`: only for farmer buyers
- `addresses`

Buyer and seller accounts are separate user rows.

## Sellers and catalogue

- `seller_businesses`: type, legal name, GSTIN, status draft/submitted/approved/rejected/suspended
- `seller_documents`, `seller_bank_accounts`, `seller_approval_events`
- `categories`
- `products`: seller-defined MOQ, base price, status draft/live/deleted
- `product_images`, `product_price_tiers`, `inventory_lots`

Approved sellers can publish products without per-product approval. Admin can soft-delete a product.

## Commerce

- `carts`, `cart_items`
- `enquiries`
- `orders`: one seller per order
- `order_items`, `order_status_events`
- `invoices`
- `cancellation_requests`
- `replacement_requests`

## Payments and commission

- `payment_intents`, `payments`, `refunds`, `ledger_entries`
- `commission_rules`: category-wise
- `order_commission_snapshots`
- `seller_settlements`

COD fields exist, but COD checkout stays disabled until the rupee limit is confirmed.
