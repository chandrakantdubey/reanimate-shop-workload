// Checkout service configuration — REGRESSED REVISION (Scenario A)
// This is the fault revision: timeout reduced from 800ms to 100ms.
// The Reanimate investigation should identify this change and propose restoration.
const PAYMENT_TIMEOUT_MS = 100;
export default { PAYMENT_TIMEOUT_MS };
