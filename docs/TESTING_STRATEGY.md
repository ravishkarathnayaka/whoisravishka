# Verification & Quality Gates

All releases pass four automated quality gates before deployment:

1. **Type Safety**: `tsc --noEmit` under TypeScript strict mode.
2. **Schema Audit**: `node scripts/audit-schemas.js` verifying all domain datasets and module exports.
3. **URL Hygiene**: `node scripts/check-links.js` ensuring HTTPS-only external references.
4. **Production Bundle**: `vite build` confirming clean tree-shaking and zero chunk warnings.
