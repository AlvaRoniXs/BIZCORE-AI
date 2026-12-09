# Shared Business Core

All BIZCORE AI modules use the same central business context.

## Files
- CORE.md: Shared operating principles and approval rules.
- ../schemas/business-context.schema.json: Shared business context structure.
- ../schemas/opportunity.schema.json: Standard opportunity structure.

## Design principle
Each specialist module contributes findings to the shared business picture.
The Business Core helps organize, compare and prioritize those findings.

These files define the initial architecture. They do not yet implement automated data synchronization.
