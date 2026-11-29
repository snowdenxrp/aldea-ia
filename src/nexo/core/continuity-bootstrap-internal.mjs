import { createNexoContinuityStoreInternal } from "./continuity-store-internal.mjs";
import { resolveNexoContinuityBootstrapInputs } from "./continuity-bootstrap-contract.mjs";
import { NEXO_CONTINUITY_SCHEMA } from "./continuity-snapshot.mjs";
function emptySnapshot() {
  return { schema: NEXO_CONTINUITY_SCHEMA, schemaVersion: 1, missions: [], attempts: [], doNotRepeat: [], executions: [], effectJournal: [] };
}
/** Internal first-publication primitive; production reachability is limited to the foreground CLI. */
export async function bootstrapNexoContinuityStoreInternal(options = {}) {
  const { values, destination } = await resolveNexoContinuityBootstrapInputs(options);
  if (values.expectedDestination !== undefined &&
      (typeof values.expectedDestination !== "string" || values.expectedDestination !== destination.filePath)) {
    const error = new Error("NEXO_CONTINUITY_BOOTSTRAP_DESTINATION_CHANGED");
    error.code = "NEXO_CONTINUITY_BOOTSTRAP_DESTINATION_CHANGED";
    throw error;
  }
  const store = createNexoContinuityStoreInternal({
    filePath: destination.filePath,
    ...(values.lockDeadline !== undefined ? { lockDeadline: values.lockDeadline } : {}),
    ...(values.lockWaitMs !== undefined ? { lockWaitMs: values.lockWaitMs } : {})
  });
  const result = await store.initializeExclusive(emptySnapshot());
  return Object.freeze({ ...result, destination });
}
