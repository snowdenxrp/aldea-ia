import { createNexoContinuityStoreInternal } from "./continuity-store-internal.mjs";
export { NEXO_CONTINUITY_STORE_SCHEMA, NEXO_CONTINUITY_STORE_VERSION } from "./continuity-store-internal.mjs";

/** Production facade: no first-creation primitive is exposed. */
export function createNexoContinuityStore(options = {}) {
  const store = createNexoContinuityStoreInternal(options);
  return Object.freeze({ loadCurrent: store.loadCurrent, commitIfCurrent: store.commitIfCurrent });
}
