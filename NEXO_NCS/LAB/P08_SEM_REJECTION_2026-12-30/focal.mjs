import assert from 'node:assert/strict';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { runNexoChronicleAppend } from '../../../src/nexo/application/chronicle-append.mjs';
import { parseNexoChronicleArguments } from '../../../scripts/nexo-chronicle-session.mjs';

// Only synthetic labels, no actual store, no successful append executed.
const root = fileURLToPath(new URL('../../..', import.meta.url));
const fixture = path.join(root, 'UNPROVISIONED_SYNTHETIC_P08');
const request = { continuityPath: path.join(fixture, 'C.json'), chroniclePath: path.join(fixture, 'J.json'), missionId: 'LAB', stepId: 'P08', content: 'synthetic' };
assert.equal(process.permission.has('fs.write', fixture), false);
assert.equal(process.permission.has('fs.read', fixture), false);
const blocked = async (options, code) => {
  const result = await runNexoChronicleAppend(options);
  assert.equal(result.status, 'blocked');
  assert.equal(result.code, code);
  assert.equal(result.dispatchAttempted, false);
  assert.equal(result.redispatchAuthorized, false);
  assert.equal(result.authorization, 'NOT_EVALUATED');
};
await blocked({ ...request, initializeChronicle: true }, 'NEXO_CHRONICLE_SESSION_INPUT_INVALID');
await blocked({ ...request, initializeContinuity: true }, 'NEXO_M0_CONTINUITY_BOOTSTRAP_OPERATION_SEPARATION_REQUIRED');
await blocked({ ...request, initializeContinuity: true, initializeChronicle: true }, 'NEXO_M0_CONTINUITY_BOOTSTRAP_OPERATION_SEPARATION_REQUIRED');
await blocked({ ...request, initializeChronicle: 'invalid' }, 'NEXO_CHRONICLE_SESSION_INPUT_INVALID');
const argv = ['--continuity', request.continuityPath, '--chronicle', request.chroniclePath, '--mission', 'LAB', '--step', 'P08', '--content-stdin'];
assert.throws(() => parseNexoChronicleArguments([...argv, '--initialize-chronicle']), { code: 'NEXO_CHRONICLE_CLI_ARGUMENTS_INVALID' });
const normal = parseNexoChronicleArguments(argv);
assert.equal(normal.contentFromStdin, true);
assert.equal(normal.initializeContinuity, false);
assert.equal(Object.hasOwn(normal, 'initializeChronicle'), false);
assert.equal(normal.chroniclePath, request.chroniclePath);
console.log('PASS: four blocked API cases; CLI rejects combined request; normal argument parsing preserved; synthetic store access denied by permission policy.');
