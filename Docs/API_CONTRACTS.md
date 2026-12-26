# API Contracts — Seller and Buyer Slice

Base path: `/api/v1`

Success: `{ "data": ..., "meta": { "requestId": "..." } }`
Error: `{ "error": { "code": "...", "message": "..." }, "meta": { "requestId": "..." } }`

## Auth

- `POST /auth/otp/request`
- `POST /auth/otp/verify`
- `POST /auth/register`
- `POST /auth/login`
- `POST /auth/refresh`
- `POST /auth/logout`
- `GET /auth/me`

## Seller

- `POST /seller/onboarding`
- `POST /seller/documents`
- `POST /seller/bank`
- `POST /seller/submit`
- `GET /seller/me`
- `POST /seller/products`
- `PATCH /seller/products/:id`
- `PATCH /seller/products/:id/inventory`
- `GET /seller/orders`
- `PATCH /seller/orders/:id/status`

## Buyer

- `GET /products`
- `GET /products/:id`
- `GET /cart`
- `POST /cart/items`
- `POST /checkout`
- `GET /orders`
- `GET /orders/:id`
- `POST /orders/:id/cancel`
- `POST /orders/:id/replace`
- `POST /enquiries`

## Admin

- `GET /admin/sellers`
- `POST /admin/sellers/:id/approve`
- `POST /admin/sellers/:id/reject`
- `GET /admin/categories`
- `POST /admin/categories`
- `DELETE /admin/products/:id`
- `GET /admin/orders`
- `PUT /admin/categories/:id/commission`
