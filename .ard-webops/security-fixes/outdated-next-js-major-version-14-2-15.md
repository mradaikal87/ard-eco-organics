# ARD WebOps Security Fix Proposal

- **Title:** Outdated Next.js major version (^14.2.15)
- **Severity:** HIGH
- **Category:** Outdated Dependency
- **Target File:** `package.json`
- **Breaking Change:** YES — staged plan only (never auto-upgraded)

## Impact
Potential exposure to unpatched framework vulnerabilities and slower builds.

## Recommended Remediation
Plan a staged upgrade on an isolated branch (never auto-upgrade breaking major versions).

## Verification Checklist
- [ ] Apply remediation on this isolated task branch
- [ ] Run `npm run typecheck` & `npm run build`
- [ ] Confirm staging preview before merging PR
