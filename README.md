# Reanimate Shop Workload

Reference workload for [Project Reanimate](https://github.com/chandrakantdubey/project-reanimate) incident investigation demos.

This repository is the **target for Reanimate's verified remediation pull requests**.

## Services

- **Checkout** — HTTP service, calls Payment with a configurable deadline
- **Payment** — HTTP service, synthetic processing latency

## Incident scenarios

| Scenario | Change | Reanimate outcome |
|---|---|---|
| A — Client timeout regression | `PAYMENT_TIMEOUT_MS` reduced 800→100 | Evidence-backed patch proposed, PR opened |
| B — Downstream degradation | Payment latency increased to 1500ms | Downstream cause identified, no patch |

## Configuration

`src/config/checkout.ts` — the only file targeted by Reanimate's remediation policy.

```typescript
const PAYMENT_TIMEOUT_MS = 800; // healthy baseline
```

Reanimate will propose restoring this value when it identifies a client timeout regression
from deployment evidence and metric telemetry.

> Synthetic only — no real payments, no PII.
