# Technology Stack

- Monorepo: npm workspaces
- Frontend: Next.js App Router, Tailwind CSS
- Backend: NestJS modular monolith
- Database: PostgreSQL
- ORM: Prisma
- Shared contracts: `packages/shared`
- Auth: phone OTP with local development fallback; staff password plus OTP
- Payments: adapter with local non-production stub until Razorpay test keys exist
- Files: local disk in development; S3 later
