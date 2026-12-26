# Development Guidelines

- Follow [PHASE1_FINAL_SCOPE.md](PHASE1_FINAL_SCOPE.md).
- Keep secrets in untracked `.env` files.
- Enforce authorization in the NestJS API, not only in the UI.
- Do not hard-code pending values such as COD limit, commission rates, or GST invoice legal format.
- Local development may use a clearly marked payment stub. Production must never simulate successful payments.
- Use feature branches from `develop`.
