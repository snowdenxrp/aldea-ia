# LAB-TH-P0 — A0 Android source-only prototype

> **Checkpoint §18 — SOURCE CORRECTION CANDIDATE, NOT BUILT / NOT RUN.** El propietario autorizó sólo R1/R2; parche fuente desde `9d8db008550f5ac2f07c91d442bc71eceeec3447` para recinto 0700 propio y capacidad efímera de avance en el proceso de seed confirmado. §17 preserva el contraejemplo de los blobs previos. P0-R3 testigo independiente sigue UNKNOWN/BLOCKING. No compilar, instalar ni ejecutar; no PASS por diff.

**Experimental only. NOT NCS Core, MED, SUP, M1, authorization, commissioning,
recovery, or protected effects. Do not install or run.**

Owner approved the source-only preparation following the protocol in
`NEXO_NCS/BUILD/NCS_M0_CLAUDE_ADVERSARIAL_CLOSURE_AUDIT_2026-12-28.md` §15.
Base: `47c0bee21ab140dc08de4d0588e2c1d59b4d5497`.
No build, compilation, dependency download, testing, CI, signing, installation,
device inspection, backup/restore, or execution is authorized by this checkpoint.

## Candidate shape (not an approved operational architecture)

- New candidate app ID/Java namespace: `org.nexo.lab.th01p0`; proposed API 33–36
  metadata (the actual installed identifier, UID, manifest and SDK are UNKNOWN).
- Platform Java and Android SDK only. No Gradle project/wrapper, project
  integration, dependencies, APK, signer, build recipe or host selection.
  Build configuration, toolchain, provenance and signing need separate decisions.
- One launcher activity. No service, receiver, provider, network permission,
  shared UID, external storage, JS loader, shell, IPC write API, Core or M1.
  A launch, intent, resume or refresh is observational; no intent fields are
  consumed. Android may create its own no-backup directory on first lookup.
- The two explicit UI actions are seed and one synthetic transition. A local
  confirmation is only a laboratory operator action, not owner authentication.
  Obscured touches are filtered; this is not protection against accessibility,
  automation, instrumentation, privileged inputs or all UI attacks.
- Two fixed fixture filenames inside child `lab_p0_fixture_v1` (mode 0700),
  under the Android-managed credential-protected `Context.getNoBackupFilesDir()`.
  Observe never creates the child; explicit seed alone calls mkdir(0700) once.
  Parent checks permit the AOSP 0771 parent or stricter subset with owner rwx,
  no owner/type mismatch and group-write condition on A0 effective GID; actual
  T0 group/MAC isolation is UNKNOWN. Parent identity omits nlink because
  mkdir changes it; child identity remains separate. Existing empty child or
  old direct-layout seed/event metadata stops; no import, chmod, reset,
  replacement, cleanup, arbitrary path or actual NCS path. No raw marker in UI/logs.
- Records use bounded canonical ASCII. A random fixture ID and private marker
  are generated only during the explicit seed action. Event binds to the exact
  seed SHA-256. Digests are observational, not signatures, freshness or an
  authority primitive. Writes use exclusive create, 0600, file fsync, close and
  fresh readback; a write failure is not retried or cleaned up. Read checks
  include regular type, ownership, link count, mode, descriptor/path identity
  and size. No directory fsync or cross-process locking is implemented.
- A private volatile advance permit is established only after successful seed
  creation/readback by that same process. It binds the exact observation,
  is consumed before any advance I/O and cleared on stop; readback after
  restart, refresh or intent never recreates it. The UI and store require it.
  Persisted LAB_SEEDED without this permit is observation-only. O0 must record
  an intended act before confirming and never retry an ambiguous window.
- The app compares successive observations in its single process, latches
  unexpected change or ambiguous I/O and shows LAB_INVALID. A0 displays the
  tuple read from persistence and only public run/fixture identifiers, object
  metadata and digests. O0 must compare against an independently held baseline.
  A0 self-reported package/UID and state are not independent evidence of T0's
  actions or of the platform. No raw canary is displayed.
- Complete loss of the lab child plus process death can appear LAB_EMPTY. Explicit
  seeding remains available for a separately identified new lab window only;
  O0 must stop if a run already existed. No anti-rollback, power-loss
  guarantee, cross-process fencing, recovery or automatic readmission claim.
  File/path checks are bounded observations, not protection from a hostile A0
  UID, descriptor-relative race proof or a guarantee about parent aliases.
- Source manifest disallows backup and configures cloud/D2D exclusions. It
  cannot prove manufacturer transfer/restore behavior or actual APK settings.
  No device has been inspected. The parent and strict 0700 child/mode checks
  may reject a legitimate platform configuration; rejection must remain UNKNOWN
  until understood, not be weakened to obtain a PASS.

## Source review boundary

| Source | Responsibility |
|---|---|
| `app/src/main/AndroidManifest.xml` | Candidate package, one launcher, no requested permissions, no shared UID, no debug/backup |
| `app/src/main/res/xml/lab_data_extraction_rules.xml` | Cloud and device-transfer exclusions, source only |
| `app/src/main/java/org/nexo/lab/th01p0/FixtureStore.java` | Explicit child create, synthetic record parse, exclusive create, readback, one-shot volatile permit, sticky lab stop |
| `app/src/main/java/org/nexo/lab/th01p0/MainActivity.java` | Observation-only lifecycle, explicit confirmed local actions, metadata display |

This is a source prototype, not a standalone buildable project at this step.
No T0 probe, automated test, harness or independent O0 observer is included.
The absence of such an observer is a material gap for P0-03/04/05/07:
an unchanged fixture cannot establish that a particular attempted access
occurred or was denied. All P0-00…09 and P1 remain NOT-RUN. A0 uses
bounded synchronous I/O on its UI thread only for the lab; device responsiveness,
storage behavior, compilation, UI behavior, Android packaging and actual
security properties have not been evaluated. No operational reuse without
separate design and review.

## Next step

Independent **patched source review and O0 evidence design first**. If accepted and separately authorized,
design an isolated, inspectable build recipe with exact SDK/toolchain,
artifact provenance, signing custody outside T0, and no workflow or NCS
integration. Before build/install, establish the evidence method for
the T0 attempts and O0 baseline. No execution or device access by inference.

Primary API references inspected during design:
- https://developer.android.com/reference/android/system/Os
- https://developer.android.com/reference/android/system/OsConstants
- https://developer.android.com/reference/android/system/StructStat
- https://developer.android.com/reference/android/content/Context#getNoBackupFilesDir()
- https://developer.android.com/identity/data/autobackup

M0 remains INCOMPLETE; authorization NOT_EVALUATED; protected effects STOP.
