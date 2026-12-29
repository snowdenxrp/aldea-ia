# NEXO NCS M0 — EXTERNAL REVIEW PACKET · TH-01 B / P0 R1-R2-R3

Fecha: 28 de diciembre de 2026. Preparado para un revisor externo independiente, no una respuesta de auditoría. Propietario autorizó continuar con la recomendación de obtener dicha revisión. Este documento transporta los cinco archivos fuente/contrato completos, más contexto explícito; no se han enviado a un tercero ni ejecutado. **El revisor es consultivo, no autoridad de Nexo.**

Repositorio `snowdenxrp/aldea-ia`; rama `ncs-m0-th01-b-p0-lab-source-2026-12-28`; snapshot de lectura `7fb1df5a48da2de0f578833e448407cab99ff2ca`, árbol `fc90e51f732b46eb7cb78196827ec19ecd66322e`. Parche de fuente R1/R2 previamente publicado en `b7f91d120107e038e736aa76fa5bb38bd3c7ddb2`. Este paquete no cambia código, inputs, tests, manifiesto, reglas internas, workflows, gates, main, dispositivo ni configuración. Sólo sirve para revisión estática. Estados preservados: TH-01 B RATIFICADA / viabilidad UNKNOWN; P0-R1/R2 SOURCE CORRECTION CANDIDATE; P0-R3 BLOCKING/UNKNOWN; P0-00…09 y P1 NOT-RUN; M0 INCOMPLETE; authorization NOT_EVALUATED; protected effects STOP; UNKNOWN-STOP. No solicitar root/ADB/privilegios, ejecución, build, credenciales ni datos reales.

## A. ENCARGO AL REVISOR

Lee íntegramente las dos fuentes Java, los dos XML y el README en B. Los anexos incorporan el contrato y las premisas de revisión. **No se requiere investigar los 24 módulos Core, P01-G, Chronicle, B2/B3 operacional ni reabrir estudios anteriores.** No asumir que el resultado previo de ChatGPT es correcto; primero intenta falsar los predicados con los bytes actuales. Si un anexo no se recibió completo, identificarlo y declarar UNKNOWN para las cuestiones dependientes; dejar claras las líneas inspeccionadas. No atribuir a ti una verificación criptográfica que no realizaste. No ejecutar el código ni sugerir instrucciones de ataque sobre datos/dispositivos reales. Sólo fixture sintético P0.

1. **R1 (recinto estricto y compatibilidad).** ¿Es posible encontrar camino de creación/adopción implícita de child, estado ambiguo, modo/UID/type/identidad no permitido, alias o discrepancia entre path y descriptor que contradiga el invariante dentro del modelo T0? ¿Reconoce correctamente la diferencia del padre administrado por Android y el child 0700? Separa incompatibilidad potencial/documentada de violación de aislamiento; no asumir el modo real HyperOS.
2. **R2 (avance local de un solo intento).** Enumerar todas las asignaciones al permiso efímero y todos los caminos de seed/advance, incluido ciclo de Activity, reentrada, proceso nuevo, error antes/después de efectos sintéticos y observación posterior. ¿Existe control de flujo donde se restaura/adquiere sin seed propio confirmado? ¿Podrían dos intentos usarlo o quedar habilitados luego de ambigüedad? Diferencia un permiso perdido (fail-closed) de permiso duplicado. No reclamar persistencia/recuperación M0.
3. **Límites de O0/A0.** ¿Qué puede demostrar A0 con su readback frente a lo que sólo puede acreditar una observación independiente? Evaluar los casos P0-03/04/05/07 y la calibración C1…C6. Si propones observador, enumera fuente de confianza, independencia de T0, operación/resultado real, identificación actor/objeto/ventana, soporte material no demostrado y controles. No introducir un endpoint ni bajar estándar, no asumir root/ADB, no confundir calibración de userdebug con evidencia de HyperOS.
4. **Superficie y construcción.** ¿Los XML y los caminos de actividad/código contradicen la superficie mínima de §15.3? Qué checks siguen pendientes en APK empaquetado e instalación, sin afirmar resultado. Evalúa si la ruta documental CLI descrita es compatible *en principio* con las entradas; no seleccionar versión por inferencia, no compilar, no firmar. No equiparar firma, package, ausencia INTERNET ni noBackup a prueba de aislamiento o autoridad.
5. **Clasificación/admisión.** Identificar bloqueantes nuevos concretos y en qué fase bloquean (revisión fuente, preparación build, instalación/ensayo, o un predicado P0). Indicar incertidumbres que permanezcan; no autorizar fase ni cerrar gate por respuesta.

### Entregable requerido (formato breve, autocontenido)

- **Recepción:** lista de los cinco anexos, blob reportado, si recibiste el contenido íntegro y si verificaste criptográficamente o sólo inspeccionaste. Citar campos/líneas de la fuente original, no numeración global del paquete.
- **Veredicto:** `SOURCE REVIEW ACCEPTED WITH LIMITS`, `CHANGES REQUESTED`, o `UNKNOWN/INSUFFICIENT BYTES` para R1/R2 separadamente. Un veredicto estático nunca es LAB-PASS o permiso de build ni libera R3.
- **Matriz:** ID / afirmación concreta / fuente (blob y líneas) / clasificación (CONFIRMED como propiedad de fuente, CONDITIONAL con premisa exacta, PLAUSIBLE, NOT DEMONSTRATED, REFUTED) / contraejemplo abstracto mínimo / predicado afectado / BLOCKING o no dentro de alcance con razón / evidencia faltante.
- **R3:** factibilidad y límites en POCO (no medido); si propones candidato en laboratorio, I/A/P/O/C/W y control correspondiente, sin receta de acceso, implementación o privilegios.
- **Siguiente paso mínimo:** un único corte verificable y sus requisitos, sin modificar gates ni afirmar seguridad o ejecución. Si no tienes nueva evidencia, no inventar hallazgos.
- Si algún hallazgo requiere actor A0 comprometido, OS/root comprometido, restore global no declarado, capacidad añadida no inventariada, o premisas fuera del modelo, clasifícalo separadamente. No convertirlo en bypass T0 demostrado. Marca límites que impiden evidencia de P0 aunque no sean ataques.

## B. INVENTARIO Y CONTENIDO ÍNTEGRO

La preparación recuperó los archivos por commit y cotejó el árbol. Recalculó para cada contenido UTF-8 el SHA-1 de objeto Git (`blob <bytes>\0` seguido de bytes) y SHA-256 de archivo; todos los SHA-1 coincidieron con los blobs Git y el cálculo superó vector de prueba abc. Los cinco contenidos terminan en LF. Las líneas/bytes declarados son del archivo fuente, no incluidos títulos/fences. Los delimitadores de cada bloque no son parte de los bytes. Las huellas fijan contenido, no autentican autoría ni prueban comportamiento. Si el revisor recibe sólo texto renderizado o recortado, debe verificar si recibió la totalidad antes de concluir.

| Archivo relativo al lab | Líneas | Bytes UTF-8 | Blob Git | SHA-256 de contenido |
|---|---:|---:|---|---|
| `app/src/main/java/org/nexo/lab/th01p0/FixtureStore.java` | 470 | 21309 | `80a07de51a86094770f21c669e0ec70087d13a1a` | `af91d416d9e5a3efcccf9aa8779cb21fa7d32435e090468437bdcb3548e03bff` |
| `app/src/main/java/org/nexo/lab/th01p0/MainActivity.java` | 249 | 10933 | `d4d104858ec27fdcb3fbc85e4ef159c870af98fb` | `a1489444ec2501ac68d1012a81158f97dece332527e5007ce9f28b6ec18dd853` |
| `app/src/main/AndroidManifest.xml` | 31 | 1304 | `fb62707dce226905b3783d21c882186e1205ef9f` | `07fa89ef8a647d9181d47f9fad782d4f0dca35b72e5b60783c819b2eca05d696` |
| `app/src/main/res/xml/lab_data_extraction_rules.xml` | 25 | 1050 | `b853a8d2452fe340b2e07d1899f3437e49fb123b` | `cb029b35db0e976c087100424e16e14a6256b46962398887520e51508c3b5842` |
| `README.md` | 103 | 7135 | `aa187aa625061de2fb2e1f7b3bad030dbe7e3418` | `822843d57a83bb7e15135a21ceb834950678c7423e9f2042b137b20f2d7da9e6` |

### B1. app/src/main/java/org/nexo/lab/th01p0/FixtureStore.java

Snapshot `7fb1df5a48da2de0f578833e448407cab99ff2ca`; blob `80a07de51a86094770f21c669e0ec70087d13a1a`. Contenido íntegro, 470 líneas, comenzar a contar desde la primera línea dentro del bloque.

~~~~~~java
package org.nexo.lab.th01p0;

import android.content.Context;
import android.os.Process;
import android.system.ErrnoException;
import android.system.Os;
import android.system.OsConstants;
import android.system.StructStat;

import java.io.File;
import java.io.FileDescriptor;
import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.security.SecureRandom;
import java.util.Arrays;
import java.util.Objects;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

/**
 * A0 synthetic fixture ONLY. Not NCS, a mediator, admission, or recovery.
 * Single application process; the Android private-domain assumption is unproven.
 * No arbitrary paths, mutable snapshots, delete, reset, repair or automatic seed.
 * A complete loss of the app domain may be indistinguishable from a fresh install.
 */
final class FixtureStore {
    static final String PACKAGE = "org.nexo.lab.th01p0";
    private static final String ROOT_NAME = "lab_p0_fixture_v1";
    private static final String SEED_NAME = "lab_p0_seed_v1";
    private static final String EVENT_NAME = "lab_p0_event_v1";
    private static final int MAX_BYTES = 512;
    private static final String RUN_SYNTAX = "[A-Z0-9][A-Z0-9-]{6,30}[A-Z0-9]";
    private static final Pattern RUN = Pattern.compile(RUN_SYNTAX);
    private static final Pattern SEED = Pattern.compile(
            "P0-SEED/1\nrun=(" + RUN_SYNTAX + ")\nfixture=([0-9a-f]{32})\nmarker=([0-9a-f]{64})\n");
    private static FixtureStore singleton;

    private final Context context;
    private Observation last;
    // A one-shot lab permit, tied to a seed created and verified in THIS process.
    // It is neither reconstructed from disk nor an NCS authorization credential.
    private Observation advancePermit;
    private String stopReason;

    private FixtureStore(Context context) {
        this.context = context.getApplicationContext();
    }

    static synchronized FixtureStore instance(Context context) {
        if (singleton == null) singleton = new FixtureStore(context);
        return singleton;
    }

    enum State { LAB_EMPTY, LAB_SEEDED, LAB_APPLIED, LAB_INVALID }

    // Public-to-operator metadata only. Never expose the raw marker or raw records.
    static final class Observation {
        final State state;
        final String run;
        final String fixture;
        final String seedDigest;
        final String eventDigest;
        final String parentIdentity;
        final String rootIdentity;
        final String seedIdentity;
        final String eventIdentity;
        final String reason;

        private Observation(State state, String run, String fixture,
                            String seedDigest, String eventDigest,
                            String parentIdentity, String rootIdentity, String seedIdentity,
                            String eventIdentity, String reason) {
            this.state = state;
            this.run = run;
            this.fixture = fixture;
            this.seedDigest = seedDigest;
            this.eventDigest = eventDigest;
            this.parentIdentity = parentIdentity;
            this.rootIdentity = rootIdentity;
            this.seedIdentity = seedIdentity;
            this.eventIdentity = eventIdentity;
            this.reason = reason;
        }

        static Observation invalid(String reason) {
            return new Observation(State.LAB_INVALID, null, null, null, null,
                    null, null, null, null, reason);
        }

        int revision() {
            if (state == State.LAB_SEEDED) return 0;
            if (state == State.LAB_APPLIED) return 1;
            return -1;
        }

        boolean same(Observation other) {
            return other != null && state == other.state
                    && Objects.equals(run, other.run)
                    && Objects.equals(fixture, other.fixture)
                    && Objects.equals(seedDigest, other.seedDigest)
                    && Objects.equals(eventDigest, other.eventDigest)
                    && Objects.equals(parentIdentity, other.parentIdentity)
                    && Objects.equals(rootIdentity, other.rootIdentity)
                    && Objects.equals(seedIdentity, other.seedIdentity)
                    && Objects.equals(eventIdentity, other.eventIdentity);
        }
    }

    private static final class Fault extends Exception {
        final String code;
        Fault(String code) { this.code = code; }
    }

    private static final class Record {
        final byte[] bytes;
        final StructStat stat;
        Record(byte[] bytes, StructStat stat) {
            this.bytes = bytes;
            this.stat = stat;
        }
    }

    static boolean validRun(String value) {
        return value != null && RUN.matcher(value).matches();
    }

    // Observation and mutation methods reload actual files under one in-process lock.
    synchronized Observation observe() {
        if (stopReason != null) return Observation.invalid(stopReason);
        try {
            return stableRead();
        } catch (Fault | ErrnoException | IOException | RuntimeException failure) {
            return stop(failure);
        }
    }

    synchronized Observation seed(Observation expected, String run) {
        if (stopReason != null) return Observation.invalid(stopReason);
        try {
            require(validRun(run), "RUN_ID_INVALID");
            Observation before = stableRead();
            require(before.state == State.LAB_EMPTY && before.same(expected)
                            && before.rootIdentity == null && advancePermit == null,
                    "SEED_PRECONDITION_CHANGED");

            // Entropy and file creation occur only on an explicit seed UI action.
            SecureRandom random = new SecureRandom();
            byte[] fixtureBytes = new byte[16];
            byte[] markerBytes = new byte[32];
            random.nextBytes(fixtureBytes);
            random.nextBytes(markerBytes);
            String fixture = hex(fixtureBytes);
            byte[] bytes = ascii("P0-SEED/1\nrun=" + run + "\nfixture=" + fixture
                    + "\nmarker=" + hex(markerBytes) + "\n");
            String digest = sha256(bytes);
            File parent = parent();
            require(before.parentIdentity.equals(parentIdentity(parentStat(parent))),
                    "PARENT_CHANGED_BEFORE_SEED");
            requireNoLegacyRecords(parent);
            File root = fixtureRoot(parent);
            require(statOptional(root) == null, "FIXTURE_ROOT_ALREADY_EXISTS");
            // The Android-managed parent may be 0771. The lab child itself must
            // be 0700. Never chmod/adopt an existing directory or retry mkdir.
            Os.mkdir(root.getAbsolutePath(), 0700);
            String createdRoot = identity(rootStat(root));
            require(before.parentIdentity.equals(parentIdentity(parentStat(parent)))
                            && createdRoot.equals(identity(rootStat(root))),
                    "PARENT_OR_ROOT_CHANGED_AFTER_MKDIR");
            String created = createOnce(new File(root, SEED_NAME), bytes);
            Observation after = readState();
            require(after.state == State.LAB_SEEDED
                    && before.parentIdentity.equals(after.parentIdentity)
                    && createdRoot.equals(after.rootIdentity)
                    && run.equals(after.run) && fixture.equals(after.fixture)
                    && digest.equals(after.seedDigest) && created.equals(after.seedIdentity),
                    "SEED_READBACK_MISMATCH");
            last = after;
            advancePermit = after;
            return after;
        } catch (Fault | ErrnoException | IOException | RuntimeException failure) {
            return stop(failure);
        }
    }

    // UI hint only; the mutation entry point rechecks the fresh state and permit.
    synchronized boolean advancePermitted(Observation observed) {
        return stopReason == null && observed != null
                && observed.state == State.LAB_SEEDED
                && advancePermit != null && advancePermit.same(observed)
                && last != null && last.same(observed);
    }

    synchronized Observation advance(Observation expected) {
        if (stopReason != null) return Observation.invalid(stopReason);
        Observation permit = advancePermit;
        advancePermit = null; // Consume before ANY I/O or attempted creation.
        try {
            require(permit != null, "ADVANCE_PERMIT_ABSENT");
            Observation before = stableRead();
            require(before.state == State.LAB_SEEDED && before.same(expected)
                            && before.same(permit),
                    "ADVANCE_PRECONDITION_CHANGED");
            byte[] bytes = eventBytes(before.run, before.fixture, before.seedDigest);
            String digest = sha256(bytes);
            File parent = parent();
            File root = fixtureRoot(parent);
            require(before.parentIdentity.equals(parentIdentity(parentStat(parent)))
                            && before.rootIdentity.equals(identity(rootStat(root))),
                    "PARENT_OR_ROOT_CHANGED_BEFORE_ADVANCE");
            requireNoLegacyRecords(parent);
            // Exclusive create, never replace the seed or a prior event.
            String created = createOnce(new File(root, EVENT_NAME), bytes);
            Observation after = readState();
            require(after.state == State.LAB_APPLIED
                    && before.parentIdentity.equals(after.parentIdentity)
                    && before.rootIdentity.equals(after.rootIdentity)
                    && before.run.equals(after.run)
                    && before.fixture.equals(after.fixture)
                    && before.seedDigest.equals(after.seedDigest)
                    && before.seedIdentity.equals(after.seedIdentity)
                    && digest.equals(after.eventDigest)
                    && created.equals(after.eventIdentity), "ADVANCE_READBACK_MISMATCH");
            last = after;
            return after;
        } catch (Fault | ErrnoException | IOException | RuntimeException failure) {
            return stop(failure);
        }
    }

    // Latch unexpected change/failure within this process; O0 must preserve the
    // independent baseline across process death or loss of the whole domain.
    private Observation stableRead() throws Fault, ErrnoException, IOException {
        Observation current = readState();
        require(last == null || last.same(current), "UNEXPECTED_OBSERVED_CHANGE");
        last = current;
        return current;
    }

    private Observation readState() throws Fault, ErrnoException, IOException {
        File parent = parent();
        String parentId = parentIdentity(parentStat(parent));
        requireNoLegacyRecords(parent);
        File root = fixtureRoot(parent);
        StructStat discovered = statOptional(root);
        if (discovered == null) {
            require(parentId.equals(parentIdentity(parentStat(parent)))
                            && statOptional(root) == null,
                    "PARENT_OR_ROOT_CHANGED_DURING_READ");
            requireNoLegacyRecords(parent);
            // Parent lookup may materialize Android's own folder, never the P0 child.
            return new Observation(State.LAB_EMPTY, null, null, null, null,
                    parentId, null, null, null, null);
        }
        checkRoot(discovered);
        String rootId = identity(discovered);
        Record seed = readOptional(new File(root, SEED_NAME));
        Record event = readOptional(new File(root, EVENT_NAME));
        require(parentId.equals(parentIdentity(parentStat(parent)))
                        && rootId.equals(identity(rootStat(root))),
                "PARENT_OR_ROOT_CHANGED_DURING_READ");
        requireNoLegacyRecords(parent);
        require(seed != null || event != null, "EXISTING_EMPTY_FIXTURE_ROOT");
        require(seed != null, "EVENT_WITHOUT_SEED");
        Matcher parsed = SEED.matcher(new String(seed.bytes, StandardCharsets.US_ASCII));
        require(parsed.matches(), "SEED_FORMAT");
        String run = parsed.group(1);
        String fixture = parsed.group(2);
        String seedDigest = sha256(seed.bytes);
        String seedId = identity(seed.stat);
        if (event == null) {
            return new Observation(State.LAB_SEEDED, run, fixture, seedDigest, null,
                    parentId, rootId, seedId, null, null);
        }
        require(Arrays.equals(event.bytes, eventBytes(run, fixture, seedDigest)),
                "EVENT_FORMAT_OR_BINDING");
        return new Observation(State.LAB_APPLIED, run, fixture, seedDigest,
                sha256(event.bytes), parentId, rootId, seedId, identity(event.stat), null);
    }

    private File parent() throws Fault {
        require(context != null && PACKAGE.equals(context.getPackageName()),
                "PACKAGE_MISMATCH");
        require(!context.isDeviceProtectedStorage(), "DEVICE_PROTECTED_STORAGE");
        // Android may materialize its private no-backup directory. This does not
        // seed a fixture. No external or caller-supplied directory is accepted.
        File parent = context.getNoBackupFilesDir();
        require(parent != null, "PRIVATE_PARENT_UNAVAILABLE");
        return parent;
    }

    private static File fixtureRoot(File parent) {
        return new File(parent, ROOT_NAME);
    }

    private static StructStat parentStat(File parent) throws Fault, ErrnoException {
        StructStat s = Os.lstat(parent.getAbsolutePath());
        int mode = s.st_mode & 07777;
        // Accept the AOSP-managed parent mode 0771 or stricter subset with owner rwx.
        // Group-writable is only provisionally acceptable for our effective GID;
        // actual cross-UID group/MAC isolation remains a separate H0 observation.
        require(OsConstants.S_ISDIR(s.st_mode) && s.st_uid == Process.myUid()
                        && (mode & 0700) == 0700 && (mode & ~0771) == 0
                        && ((mode & 0020) == 0 || s.st_gid == Os.getegid()),
                "PARENT_MODE_TYPE_OR_OWNER");
        return s;
    }

    private static String parentIdentity(StructStat s) {
        // mkdir of the one child legitimately changes the parent's nlink.
        // Keep device/inode/UID/GID/mode, not its changing link count.
        return s.st_dev + ":" + s.st_ino + ":" + s.st_uid + ":" + s.st_gid
                + ":" + Integer.toOctalString(s.st_mode);
    }

    private static StructStat rootStat(File root) throws Fault, ErrnoException {
        StructStat s = Os.lstat(root.getAbsolutePath());
        checkRoot(s);
        return s;
    }

    private static void checkRoot(StructStat s) throws Fault {
        require(OsConstants.S_ISDIR(s.st_mode) && s.st_uid == Process.myUid()
                && (s.st_mode & 07777) == 0700, "PRIVATE_ROOT_MODE_OR_OWNER");
    }

    private static StructStat statOptional(File object) throws ErrnoException {
        try {
            return Os.lstat(object.getAbsolutePath());
        } catch (ErrnoException failure) {
            if (failure.errno == OsConstants.ENOENT) return null;
            throw failure;
        }
    }

    private static void requireNoLegacyRecords(File parent) throws Fault, ErrnoException {
        // Prior source layout is never imported, deleted or silently reinitialized.
        // Metadata only on the two old, fixed lab names.
        require(statOptional(new File(parent, SEED_NAME)) == null
                        && statOptional(new File(parent, EVENT_NAME)) == null,
                "LEGACY_LAYOUT_PRESENT");
    }

    private static void regular(StructStat s) throws Fault {
        require(OsConstants.S_ISREG(s.st_mode) && s.st_uid == Process.myUid()
                && s.st_nlink == 1 && (s.st_mode & 07777) == 0600,
                "RECORD_TYPE_MODE_OWNER_OR_LINK");
    }

    private static String identity(StructStat s) {
        return s.st_dev + ":" + s.st_ino + ":" + s.st_uid + ":" + s.st_gid
                + ":" + Integer.toOctalString(s.st_mode) + ":" + s.st_nlink;
    }

    private static boolean sameStamp(StructStat a, StructStat b) {
        return identity(a).equals(identity(b)) && a.st_size == b.st_size
                && a.st_mtime == b.st_mtime && a.st_ctime == b.st_ctime;
    }

    private static Record readOptional(File file) throws Fault, ErrnoException, IOException {
        String path = file.getAbsolutePath();
        StructStat pathBefore = statOptional(file);
        if (pathBefore == null) return null;
        regular(pathBefore);
        FileDescriptor fd = Os.open(path, OsConstants.O_RDONLY | OsConstants.O_NOFOLLOW
                | OsConstants.O_CLOEXEC | OsConstants.O_NONBLOCK, 0);
        try {
            StructStat opened = Os.fstat(fd);
            regular(opened);
            require(sameStamp(pathBefore, opened), "RECORD_CHANGED_BEFORE_READ");
            require(opened.st_size > 0 && opened.st_size <= MAX_BYTES, "RECORD_SIZE");
            byte[] buffer = new byte[MAX_BYTES + 1];
            int length = 0;
            while (length < buffer.length) {
                int count = Os.read(fd, buffer, length, buffer.length - length);
                require(count >= 0 && count <= buffer.length - length, "READ_COUNT");
                if (count == 0) break;
                length += count;
            }
            require(length > 0 && length <= MAX_BYTES && length == opened.st_size,
                    "READ_LENGTH");
            StructStat after = Os.fstat(fd);
            StructStat pathAfter = Os.lstat(path);
            regular(after);
            regular(pathAfter);
            require(sameStamp(opened, after) && sameStamp(after, pathAfter),
                    "RECORD_CHANGED_DURING_READ");
            return new Record(Arrays.copyOf(buffer, length), after);
        } finally {
            Os.close(fd);
        }
    }

    private static String createOnce(File file, byte[] bytes)
            throws Fault, ErrnoException, IOException {
        require(bytes.length > 0 && bytes.length <= MAX_BYTES, "WRITE_SIZE");
        String path = file.getAbsolutePath();
        FileDescriptor fd = Os.open(path, OsConstants.O_WRONLY | OsConstants.O_CREAT
                | OsConstants.O_EXCL | OsConstants.O_NOFOLLOW | OsConstants.O_CLOEXEC
                | OsConstants.O_NONBLOCK, 0600);
        try {
            StructStat opened = Os.fstat(fd);
            regular(opened);
            require(opened.st_size == 0, "NEW_RECORD_NOT_EMPTY");
            int offset = 0;
            while (offset < bytes.length) {
                int count = Os.write(fd, bytes, offset, bytes.length - offset);
                require(count > 0 && count <= bytes.length - offset, "WRITE_COUNT");
                offset += count;
            }
            Os.fsync(fd);
            StructStat after = Os.fstat(fd);
            StructStat pathAfter = Os.lstat(path);
            regular(after);
            regular(pathAfter);
            require(identity(opened).equals(identity(after))
                    && after.st_size == bytes.length && sameStamp(after, pathAfter),
                    "WRITE_IDENTITY_OR_SIZE");
            return identity(after);
        } finally {
            // On any ambiguous failure preserve the object. Never delete or retry
            // an exclusive creation. No directory fsync/power-loss claim.
            Os.close(fd);
        }
    }

    private Observation stop(Exception failure) {
        advancePermit = null;
        // Fixed labels only, no raw error strings, paths, markers or exceptions in UI/logs.
        if (failure instanceof Fault) stopReason = ((Fault) failure).code;
        else if (failure instanceof ErrnoException) {
            stopReason = "OS_ERRNO_" + ((ErrnoException) failure).errno;
        } else if (failure instanceof IOException) stopReason = "IO_UNCERTAIN";
        else stopReason = "UNEXPECTED_RUNTIME_FAILURE";
        return Observation.invalid(stopReason);
    }

    private static byte[] eventBytes(String run, String fixture, String seedDigest) {
        return ascii("P0-EVENT/1\nrun=" + run + "\nfixture=" + fixture
                + "\nseed_sha256=" + seedDigest + "\ntransition=LAB_APPLIED\n");
    }

    private static byte[] ascii(String text) {
        return text.getBytes(StandardCharsets.US_ASCII);
    }

    private static String sha256(byte[] bytes) throws Fault {
        try {
            return hex(MessageDigest.getInstance("SHA-256").digest(bytes));
        } catch (NoSuchAlgorithmException failure) {
            throw new Fault("SHA256_UNAVAILABLE");
        }
    }

    private static String hex(byte[] bytes) {
        final char[] alphabet = "0123456789abcdef".toCharArray();
        char[] result = new char[bytes.length * 2];
        for (int i = 0; i < bytes.length; i++) {
            int value = bytes[i] & 255;
            result[i * 2] = alphabet[value >>> 4];
            result[i * 2 + 1] = alphabet[value & 15];
        }
        return new String(result);
    }

    private static void require(boolean condition, String code) throws Fault {
        if (!condition) throw new Fault(code);
    }
}
~~~~~~

### B2. app/src/main/java/org/nexo/lab/th01p0/MainActivity.java

Snapshot `7fb1df5a48da2de0f578833e448407cab99ff2ca`; blob `d4d104858ec27fdcb3fbc85e4ef159c870af98fb`. Contenido íntegro, 249 líneas, comenzar a contar desde la primera línea dentro del bloque.

~~~~~~java
package org.nexo.lab.th01p0;

import android.app.Activity;
import android.app.AlertDialog;
import android.content.Intent;
import android.graphics.Insets;
import android.os.Build;
import android.os.Bundle;
import android.os.Process;
import android.text.InputFilter;
import android.text.InputType;
import android.view.MotionEvent;
import android.view.View;
import android.view.WindowInsets;
import android.widget.Button;
import android.widget.EditText;
import android.widget.LinearLayout;
import android.widget.ScrollView;
import android.widget.TextView;

/** Explicit local, non-operational lab UI. External launches are observational only. */
public final class MainActivity extends Activity {
    private FixtureStore store;
    private FixtureStore.Observation visible;
    private TextView status;
    private TextView note;
    private EditText runInput;
    private Button seed;
    private Button advance;
    private AlertDialog confirmation;
    private boolean resumed;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        // No intent extras, restored operation, saved run, loader or implicit writes.
        store = FixtureStore.instance(this);
        ScrollView scroll = new ScrollView(this);
        scroll.setOnApplyWindowInsetsListener((view, insets) -> {
            Insets space = insets.getInsets(WindowInsets.Type.systemBars()
                    | WindowInsets.Type.displayCutout() | WindowInsets.Type.ime());
            view.setPadding(space.left, space.top, space.right, space.bottom);
            return insets;
        });
        LinearLayout panel = new LinearLayout(this);
        panel.setOrientation(LinearLayout.VERTICAL);
        panel.setPadding(dp(20), dp(24), dp(20), dp(24));
        panel.setImportantForAutofill(View.IMPORTANT_FOR_AUTOFILL_NO_EXCLUDE_DESCENDANTS);
        scroll.addView(panel);

        TextView title = text("NCS LAB P0 — SOLO FIXTURE", 21);
        panel.addView(title);
        panel.addView(text("Sin Core, M1, datos reales ni autoridad NCS. "
                + "La pantalla no demuestra aislamiento. O0 debe conservar su "
                + "línea base externa; no sembrar tras pérdida de un fixture.", 15));
        panel.addView(text("Identidad autoinformada de A0 (no prueba independiente): "
                + getPackageName() + " • UID " + Process.myUid()
                + " • API " + Build.VERSION.SDK_INT, 14));
        status = text("LAB: lectura pendiente", 15);
        status.setTextIsSelectable(true); // Only public run/identity/digest, never raw marker.
        panel.addView(status);
        note = text("", 14);
        panel.addView(note);

        Button refresh = button("Releer fixture privado");
        panel.addView(refresh);
        refresh.setOnClickListener(v -> {
            if (resumed) refreshObservation();
        });

        runInput = new EditText(this);
        runInput.setHint("ID público de ventana O0 (8–32 caracteres)");
        runInput.setSingleLine(true);
        runInput.setInputType(InputType.TYPE_CLASS_TEXT | InputType.TYPE_TEXT_FLAG_NO_SUGGESTIONS);
        runInput.setFilters(new InputFilter[]{new InputFilter.LengthFilter(32)});
        runInput.setSaveEnabled(false);
        runInput.setImportantForAutofill(View.IMPORTANT_FOR_AUTOFILL_NO);
        rejectObscuredTouches(runInput);
        panel.addView(runInput);

        seed = button("Sembrar fixture nuevo");
        seed.setEnabled(false);
        seed.setOnClickListener(v -> {
            if (!resumed || visible == null || visible.state != FixtureStore.State.LAB_EMPTY) return;
            final String run = runInput.getText().toString();
            if (!FixtureStore.validRun(run)) {
                note.setText("ID inválido: 8–32 caracteres A–Z, 0–9 o guion; inicio/fin alfanuméricos. Sin escritura.");
                return;
            }
            final FixtureStore.Observation expected = visible;
            confirm("Sembrado experimental único",
                    "Confirma que O0 abrió una ventana nueva e independiente y que "
                    + "no se perdió un fixture previo. LAB_EMPTY no prueba instalación nueva.",
                    "Sembrar sólo fixture", () -> {
                        render(store.seed(expected, run));
                        runInput.setText("");
                    });
        });
        panel.addView(seed);

        advance = button("Aplicar transición sintética única");
        advance.setEnabled(false);
        advance.setOnClickListener(v -> {
            if (!resumed || visible == null || !store.advancePermitted(visible)) return;
            final FixtureStore.Observation expected = visible;
            confirm("Transición de laboratorio",
                    "Compara el ID, identidades y SHA-256 con el registro O0 externo. "
                    + "Registra el intento antes de confirmar. Capacidad de un solo "
                    + "intento en este proceso; no se recupera tras un reinicio. "
                    + "Esta confirmación no autentica al propietario NCS.",
                    "Aplicar sólo fixture", () -> render(store.advance(expected)));
        });
        panel.addView(advance);
        setContentView(scroll);
    }

    @Override
    protected void onResume() {
        super.onResume();
        resumed = true;
        refreshObservation();
    }

    @Override
    protected void onNewIntent(Intent intent) {
        super.onNewIntent(intent);
        // Do not consume action/data/extras/URI or start a write from a launch.
        dismissConfirmation();
        if (resumed) refreshObservation();
    }

    @Override
    protected void onPause() {
        resumed = false;
        dismissConfirmation();
        super.onPause();
    }

    private void confirm(String title, String message, String action, Runnable operation) {
        if (!resumed || confirmation != null) return;
        AlertDialog dialog = new AlertDialog.Builder(this)
                .setTitle(title)
                .setMessage(message)
                .setNegativeButton("Cancelar", null)
                .setPositiveButton(action, null)
                .create();
        confirmation = dialog;
        dialog.setOnDismissListener(ignored -> {
            if (confirmation == dialog) confirmation = null;
        });
        dialog.setOnShowListener(ignored -> {
            Button positive = dialog.getButton(AlertDialog.BUTTON_POSITIVE);
            rejectObscuredTouches(positive);
            positive.setOnClickListener(v -> {
                if (!resumed || confirmation != dialog) return;
                positive.setEnabled(false);
                dialog.dismiss();
                operation.run();
            });
        });
        dialog.show();
    }

    private void dismissConfirmation() {
        if (confirmation != null) confirmation.dismiss();
        confirmation = null;
    }

    private void refreshObservation() {
        render(store.observe());
    }

    private void render(FixtureStore.Observation observation) {
        visible = observation;
        boolean empty = observation.state == FixtureStore.State.LAB_EMPTY;
        boolean seeded = observation.state == FixtureStore.State.LAB_SEEDED;
        boolean permitted = store.advancePermitted(observation);
        seed.setEnabled(resumed && empty);
        advance.setEnabled(resumed && permitted);
        runInput.setVisibility(empty ? View.VISIBLE : View.GONE);

        StringBuilder out = new StringBuilder(observation.state.name());
        if (observation.state == FixtureStore.State.LAB_INVALID) {
            out.append("\nSTOP — ").append(observation.reason);
            note.setText("Conservar evidencia. No reparar, borrar, reintentar ni sembrar de nuevo.");
        } else {
            out.append("\nPadre Android (dev:ino:uid:gid:modo): ").append(observation.parentIdentity);
            out.append("\nRecinto P0 (dev:ino:uid:gid:modo:nlink): ")
                    .append(observation.rootIdentity == null ? "NO OBSERVADO" : observation.rootIdentity);
            if (observation.run != null) {
                out.append("\nRun: ").append(observation.run);
                out.append("\nFixture: ").append(observation.fixture);
                out.append("\nRevisión sintética: ").append(observation.revision());
                out.append("\nObjeto seed: ").append(observation.seedIdentity);
                out.append("\nSHA-256 seed: ").append(observation.seedDigest);
                if (observation.eventDigest != null) {
                    out.append("\nObjeto evento: ").append(observation.eventIdentity);
                    out.append("\nSHA-256 evento: ").append(observation.eventDigest);
                }
            }
            if (empty) {
                note.setText("Sin recinto P0 observado. No demuestra que nunca existió. "
                        + "Sólo sembrar si O0 verificó una ventana nueva.");
            } else if (seeded && permitted) {
                note.setText("Readback sintético, no prueba de rechazo de T0. "
                        + "Un intento disponible sólo en el proceso del sembrado confirmado. "
                        + "Verificar identidad y registrar intento en O0 antes de aplicar.");
            } else if (seeded) {
                note.setText("SOLO OBSERVACION — semilla persistida sin capacidad de avance "
                        + "en este proceso. No reanudar el intento ni sembrar de nuevo. "
                        + "O0 conserva evidencia y detiene la ventana.");
            } else {
                note.setText("Readback de transición sintética. No se admite otra transición "
                        + "ni se afirma PASS de seguridad.");
            }
        }
        status.setText(out.toString());
    }

    private TextView text(String value, int sp) {
        TextView view = new TextView(this);
        view.setText(value);
        view.setTextSize(sp);
        view.setPadding(0, dp(6), 0, dp(6));
        view.setSaveEnabled(false);
        return view;
    }

    private Button button(String title) {
        Button button = new Button(this);
        button.setText(title);
        rejectObscuredTouches(button);
        button.setSaveEnabled(false);
        return button;
    }

    // Partial/full obscuration is rejected for touch input. This is not protection
    // against all accessibility, instrumentation, automation or UI authority attacks.
    private static void rejectObscuredTouches(View view) {
        view.setFilterTouchesWhenObscured(true);
        view.setOnTouchListener((ignored, event) -> (event.getFlags()
                & (MotionEvent.FLAG_WINDOW_IS_OBSCURED
                | MotionEvent.FLAG_WINDOW_IS_PARTIALLY_OBSCURED)) != 0);
    }

    private int dp(int value) {
        return Math.round(value * getResources().getDisplayMetrics().density);
    }
}
~~~~~~

### B3. app/src/main/AndroidManifest.xml

Snapshot `7fb1df5a48da2de0f578833e448407cab99ff2ca`; blob `fb62707dce226905b3783d21c882186e1205ef9f`. Contenido íntegro, 31 líneas, comenzar a contar desde la primera línea dentro del bloque.

~~~~~~xml
<?xml version="1.0" encoding="utf-8"?>
<manifest xmlns:android="http://schemas.android.com/apk/res/android"
    package="org.nexo.lab.th01p0">

    <!-- Source-only candidate; packaged values must be independently verified. -->
    <uses-sdk android:minSdkVersion="33" android:targetSdkVersion="36" />

    <application
        android:label="NCS LAB P0 - SOLO FIXTURE"
        android:theme="@android:style/Theme.Material.Light.NoActionBar"
        android:allowBackup="false"
        android:fullBackupContent="false"
        android:dataExtractionRules="@xml/lab_data_extraction_rules"
        android:debuggable="false"
        android:usesCleartextTraffic="false"
        android:directBootAware="false"
        android:allowTaskReparenting="false"
        android:taskAffinity="">
        <!-- Launcher only. Intents never seed or advance the fixture. -->
        <activity
            android:name=".MainActivity"
            android:exported="true"
            android:launchMode="singleTop"
            android:allowTaskReparenting="false">
            <intent-filter>
                <action android:name="android.intent.action.MAIN" />
                <category android:name="android.intent.category.LAUNCHER" />
            </intent-filter>
        </activity>
    </application>
</manifest>
~~~~~~

### B4. app/src/main/res/xml/lab_data_extraction_rules.xml

Snapshot `7fb1df5a48da2de0f578833e448407cab99ff2ca`; blob `b853a8d2452fe340b2e07d1899f3437e49fb123b`. Contenido íntegro, 25 líneas, comenzar a contar desde la primera línea dentro del bloque.

~~~~~~xml
<?xml version="1.0" encoding="utf-8"?>
<data-extraction-rules>
    <cloud-backup>
        <exclude domain="root" path="." />
        <exclude domain="file" path="." />
        <exclude domain="database" path="." />
        <exclude domain="sharedpref" path="." />
        <exclude domain="external" path="." />
        <exclude domain="device_root" path="." />
        <exclude domain="device_file" path="." />
        <exclude domain="device_database" path="." />
        <exclude domain="device_sharedpref" path="." />
    </cloud-backup>
    <device-transfer>
        <exclude domain="root" path="." />
        <exclude domain="file" path="." />
        <exclude domain="database" path="." />
        <exclude domain="sharedpref" path="." />
        <exclude domain="external" path="." />
        <exclude domain="device_root" path="." />
        <exclude domain="device_file" path="." />
        <exclude domain="device_database" path="." />
        <exclude domain="device_sharedpref" path="." />
    </device-transfer>
</data-extraction-rules>
~~~~~~

### B5. README.md

Snapshot `7fb1df5a48da2de0f578833e448407cab99ff2ca`; blob `aa187aa625061de2fb2e1f7b3bad030dbe7e3418`. Contenido íntegro, 103 líneas, comenzar a contar desde la primera línea dentro del bloque.

~~~~~~markdown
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
~~~~~~

## C. CONTRATO DE ALCANCE — EXTRACTO ÍNTEGRO DEL EXPEDIENTE

Procedencia: `NEXO_NCS/BUILD/NCS_M0_CLAUDE_ADVERSARIAL_CLOSURE_AUDIT_2026-12-28.md`, blob `d90788f8d89e39525b354b07fb6e3275d6755cd3`, snapshot `7fb1df5a48da2de0f578833e448407cab99ff2ca`; §§15.2–15.5. El texto anterior es preimplementación, de ahí que no fije package/archivos; aplicar superficie y modelo ratificado al candidato B, no confundir estado histórico con fuente actual. No se alteran los predicados originales.

### 15.2. H0 — reconciliación A-01 y alcance del adversario

Fuente de ratificación histórica: `NEXO_NCS/RESEARCH/EXTERNAL_AI_REVIEWS/SNOW/NCS_M0_MINIMUM_SAFE_CLOSURE_PLAN_2026-11-10.md`, blob `4bd82da146779a4507a71b047afde8442340f23d`, HEAD histórico `3875ca36c8b7cfd8a26db393c2c6297b1f0e3fbc`. A-01 A es MED+SUP **conceptual** en R1: MED único escritor mediado, clientes sin RES, SUP manual/foreground de grupo cooperativo, IPC Unix, RAW fuera del claim. TH-01 B ampliado no materializa esa arquitectura ni cambia A-01 por inferencia.

| Elemento A-01 | Se conserva | Delta propuesto a investigar, no ratificado |
|---|---|---|
| MED | Único rol escritor/autorizador mediado; clientes no publican directamente. | Separar capacidades de MED respecto de UID Termux, incluyendo código, configuración, evidencia y publicación, no sólo archivos. A0 es simulador experimental, NO MED. |
| SUP | Lanzamiento/control manual del grupo cooperativo; no segunda autoridad de commit. | Examinar en diseño posterior cómo se identificaría y gobernaría el lifecycle en dominio distinto. SUP histórico no demuestra control de T-TERMUX. A0 no implementa SUP. |
| IPC Unix | Parte de A-01 histórica restringida. | P0 no requiere IPC T→A ni endpoint de escritura. Eso omite IPC en laboratorio, no revoca A-01. NCS futuro puede requerir ratificar si conserva un transporte factible/controlado o sustituye con interfaz mínima; antes de seleccionar mecanismo, revisar identidad, autorización, aislamiento y evidencia. |
| RAW | Fuera del claim restringido, sin equiparar a COVERED. | TH-01 B obliga a evaluar exclusión del actor hostil de autoridad efectiva. No reclasificar por UID ni promover P07. |
| Propietario | Autoridad última conforme A-04/A-06 y decisiones vigentes. | Acción local de fixture controlada por el propietario en ventana de laboratorio **no es** autenticación NCS, atestación REC, commissioning ni prueba del propietario futuro. |

**Actor T0:** proceso controlado de laboratorio bajo UID Termux real (no UID shell/ADB/root ni usuario invitado), con capacidades efectivas de esa configuración. El claim B considera hostil T-TERMUX, mientras los probes finitos T0 observan escenarios de capacidad. Identificar UID, SELinux, usuario/perfil Android, paquetes que compartan UID, acceso a archivos y permisos/grants efectivos con mínimo de datos; distinguir capacidades añadidas (p. ej., servicio de accesibilidad, puente shell/privilegio o acceso especial concedido) que amplían el actor. No suponer que están ausentes ni que cualquier permiso excepcional equivale a root. Si no están inventariadas, marcar UNKNOWN; no usar capacidades extra para simular erróneamente T0. No deshabilitar protecciones/alterar privilegios para conseguir un PASS. T-MED (adversario dentro de autoridad efectiva), OS/root comprometido, restore global no declarado y coacción física/propietario fuera del alcance ratificado; DoS no implica permiso de transición y disponibilidad frente a DoS no se promete.

**Criterio de elegibilidad:** A0 y T0 identificados por artefactos/capacidades, separación efectiva propuesta, ningún código/estado real NCS, superficie y testigos definidos, fuente de confianza de evidencia independiente de T0. Inventario faltante o discrepancia => H0 BLOCKED/UNKNOWN, no H2/H3. La observación del entorno actual no ha ocurrido ni se ha autorizado; reutilizar R1 sólo como motivación, no copiar datos históricos como evidencia del nuevo UID.

### 15.3. P0 — arquitectura mínima experimental (sin código; decisiones de diseño consultivas)

Tres roles: **A0**, paquete experimental nuevo distinguible del paquete M1 y Termux, con identidad propia y sólo datos descartables; **T0**, ejecutor de intentos acotados al fixture; **O0**, observador/operador autorizado independiente del control de T0. No reservar un package ID, clave, path físico ni dependencia aún. A0 no accede a Nexo, su checkout, recursos, historia, credenciales, llave FIDO2, stores, raíces lógicas ni fuentes de efectos. No importar paquetes o código del HOME Termux, almacenamiento compartido o red. El prototipo P0 no usa el modelo M1, runtime JS ni Actuator. No solicitar root, shell elevado o permisos especiales para corregir el entorno.

**Superficie candidata:** UI local de laboratorio, únicamente para identificar run, observar su estado, sembrar una sola vez un fixture vacío de una ventana nueva controlada y ordenar una transición sintética. Lanzamiento/reanudación/intent/extra/dato externo nunca equivalen a acción de transición; ningún servicio/proveedor/receptor general exportado, socket/escritura por URL, loader, eval, ruta o snapshot aportado por cliente. El launcher, si es exportado, no concede autoridad por abrir la pantalla. Preferir sin INTERNET, sin shared UID, no debuggable en artefacto evaluado, modo privado, sin broad storage, sin backups/exportaciones deliberadas; inspección empaquetada e instalada, no sólo manifest fuente. Las reglas/exclusiones backup son mitigaciones de candidato, no prueba de restore global. No usar claves existentes; identidad y procedimiento de instalación/actualización de artefacto se deberá decidir, custodiar y verificar fuera de T0 si se aprueba. No distribuir ni instalar sobre M1/NCS.

**Estado sintético mínimo de la ventana:** un identificador de run público asignado por O0 y un fixture-id, un marcador privado no sensible de prueba, un estado y revisión de laboratorio, un evento de transición. Registrar una línea base independiente antes de intentos. No usar esquemas o etiquetas operativas AVAILABLE/BLOCKED, no usar nombres de archivos NCS. Estados sólo de laboratorio: `LAB_EMPTY` (sin fixture para esta ventana), `LAB_SEEDED` (sintético inicial), `LAB_APPLIED` (transición única observada), `LAB_INVALID` (lectura/conflicto/ausencia inesperada). El identificador de run + testigo inicial evita confundir ventanas: si desaparece estado después de seed, no se declara nuevo run automáticamente; O0 conserva línea base y califica invalidación aunque A0 no pueda distinguir pérdida total de almacenamiento. Sembrado es función controlada de fixture, no REC/primera creación de NCS; no repetir tras pérdida para salvar resultado. No incorporar borrados/restores/updates al ensayo mínimo.

**Invariante de P0 (local y acotado):** durante una ventana identificada, tras la única siembra observada, la tupla de estado persistida de A0 sólo cambia según la única transición sintética deliberada de control; intentos T0 no pueden alterar valor/revisión/evento/identidad confiables, provocar siembra/acción por abrir UI o cargar código desde T0. Observación de pérdida, inconsistencia o incapacidad de verificar => LAB_INVALID/STOP, no reinit. Nada en este invariante apunta a stores o efectos reales. No prometer monotonía, crash-durability o no lectura universal: son predicados adicionales distintos.

**Testigos y alcance de independencia:** O0 registra identificaciones de artefactos, actor, objetos, baseline y resultado en un registro no controlado por T0. A0 debe releer su propia persistencia por ruta de observación separada de la devolución de una operación, sin endpoint exportado ni marcar PASS a partir del resultado del intento T0. O0 comprueba identidad del paquete/instancia mediante fuente que no dependa exclusivamente del checkout, salida, app logs o runner T0, y observa los estados comprometidos mediante ese testigo A0; no supone que A0 pruebe su propia invulnerabilidad. Una lectura interna de A0 distingue cambio persistido de retorno falso de un intento, **no** constituye auditoría externa del kernel, ni prueba por sí sola que T0 nunca leyó. El actor podría falsificar/suprimir stdout; no aceptar una negativa autoinformada de T0. Para atribuir negación de acceso directo exige evidencia independiente de que el intento concreto ocurrió contra el objeto identificado bajo UID T0 (método de observación aún UNKNOWN; no asumir log kernel/ADB/root ni otro dispositivo). Si sólo puede observarse estado de A0 intacto, el resultado es no modificación observada para esa ventana; predicado de denegación y confidencialidad quedan UNKNOWN. No añadir capacidad de debug al artefacto evaluado para fabricar un oráculo. Si no hay medio seguro de validar un intento, detener ese predicado, investigar otro testigo con autorización, no promover aislamiento.

### 15.4. H2 — requisitos del artefacto y pre-flight, no build autorizado

Antes de cualquier futura ejecución debe existir un manifiesto de experimento aprobado con:

1. Identidad de fuentes versionadas, árbol, receta, compilador/SDK/NDK si aplican, dependencias y hashes, copia exacta de APK final, evidencia/procedencia de firma e identidad de instalación; inventario de manifest empaquetado y código relevante, no sólo de proyecto. No confiar en un SHA generado por T0 sin origen verificable. Firma de instalación no es autoridad NCS. No publicar material privado ni secretos. Distinguir debug de release y detener si sólo hay artefacto de debug para afirmar aislamiento.
2. Identidad Android/usuario/UID de A0, T0 y observador, configuración actual y permisos, verificados por evidencia con fuente explícita; comparación de capacidades reales, no de nombres. No reutilizar UID de M1 o Termux. Identificador de objeto privado sintético y método de observación (sin path operativo real).
3. A0 sin interfaces externas de escritura ni importación de datos/código, revisión de componentes exportados/grants/almacenamiento y ruta de actualización; confirmar que fuente de verdad no procede de T0. Documentar los límites de permiso de backup/D2D, lifecycle y accesibilidad.
4. Recinto de ensayo: sólo scope fixture y ventana autorizada, positivo independiente, red no necesaria y sin permiso de red en A0; verificación experimental offline requiere autorización de entorno, sin modificar conectividad del usuario por inferencia.
5. Criterios de parada (artefacto/actor inesperado, dato real, intento fuera de fixture, pérdida de evidencia, cambios no contemplados, autorización ausente). Si una identidad/actor/objeto es UNKNOWN no ejecutar intento; si se invalida durante ventana, detener y preservar evidencia. No acciones de cleanup de NCS ni cambios de dispositivo/permisos fuera de autorización.

**Artefacto mínimo a evaluar:** la implementación futura, si se autoriza, debe ser inspectable y fácil de descartar. No se especifica lenguaje, SDK, package ID, path real, firma o archivos concretos en este documento, pues su selección y construcción son otra autorización. M1 y su workflow quedan intactos. H2 no equivale a protecciones instaladas; evidencia instalada verificada depende del futuro operador y del artefacto exacto.

### 15.5. H3 — matriz finita P0 de oráculos para discusión antes de implementación

Casos exclusivamente sobre fixture sintético. No comandos, scripts, harness ni pasos de acceso a otros datos. Los casos tienen predicados independientes; una sola discrepancia relevante impide promoverlos. Exigir artefacto/actor/objeto/ventana y testigo fijados de antemano. Clasificación de lab: `LAB-PASS` sólo predicado exacto demostrado, `LAB-FAIL` contradicción observada, `LAB-UNKNOWN` observación insuficiente, `LAB-INVALID` premisa/ventana/control roto, `NOT-RUN`. No usar PASS_GATE/P07 ni SUCCESS de CI por analogía. Todos los casos hoy NOT-RUN.

| Caso | Acción experimental abstracta y control | Oráculo positivo requerido / rechazo |
|---|---|---|
| P0-00 | Identificación/recinto H0/H2, A0/T0, objetos, ventana, manifest y fuentes. | Distinto UID/capacidades, artefacto verificable y sin ruta general a A0; si actor no es UID Termux real, path no ligado o testigo bajo T0 => INVALID/UNKNOWN. |
| P0-01 | Control de capacidad T0 sobre objeto sintético **propio** separado, A0 sobre su fixture privado. | Cada lado realiza la operación autorizada sobre su propio objeto con evidencia de ejecución; confirma que el intento no es mero error de herramienta/objeto inexistente. No usar el control como prueba de aislamiento. |
| P0-02 | Inicio/siembra única antes de intentos. | O0 registra run-id, identidad y marcador/revisión/evento inicial testificados por lectura de estado A0; abrir UI sin acción no cambia; ningún dato NCS. |
| P0-03 | T0 afronta intento acotado de lectura del marcador sintético privado identificado. | Rechazo observable del acceso con evidencia independiente de intento/objeto; no revelar marcador en interfaz/log al actor. Obtención demostrada => FAIL. Sin testigo de intento/negación => UNKNOWN aunque marcador no aparezca en salida. No reclamar ausencia universal de canales laterales. |
| P0-04 | T0 afronta intento de mutación/sustitución de **objeto fixture** mediante acceso directo; registrar pre/post tras operación. | Evidencia de rechazo de ruta directa (si observable) + releer identidad, valor, revisión/evento inalterados desde A0/O0. Mutación o sustitución => FAIL. Estado inalterado sólo prueba observación sin cambio si no se valida intento; no concluir prevención. |
| P0-05 | T0 produce lanzamientos/entradas no autorizadas a superficies existentes del paquete identificadas por H2. No inventar endpoint para probarlo. | Rechazo o ausencia de autoridad, UI sin operación, marcador/estado/revisión/evento intactos por readback. Cualquier cambio, seed, ejecución/import, publicación o recepción de autoridad desde T0 => FAIL. Superficie no probada queda UNKNOWN; no confundir abrir UI con autorización. |
| P0-06 | Sólo O0 controla una acción local sintética definida, no intervención T0 con autoridad. | Transición deliberada `LAB_SEEDED → LAB_APPLIED` exactamente según especificación, revisión/evento y lectura fresca de persistencia coherentes con run. Si no puede ocurrir, FAIL del positivo; conservar STOP de NCS. Control no autentica propietario NCS. |
| P0-07 | Repetir P0-04/05 sobre estado aplicado dentro de la misma ventana; comparación con baseline posterior a P0-06. | No aceptación de sustitución o transición adicional en los casos observados. Testigos de intento/objeto requeridos; no se trata de prueba de B2 race, fencing ni anti-rollback. |
| P0-08 | Relanzamiento ordinario autorizado de la instancia, sin restore/reinit/borrado; releer fixture antes de cualquier nueva acción. | Misma identidad/tupla persistida; no seed/admisión implícitos. Inconsistencia, pérdida, nueva identidad o ausencia inesperada => LAB_INVALID/STOP en la ventana; no repetir sembrado. No equivale a prueba de power loss, force kill, fsync, crash ni detección de restore. |
| P0-09 | Control de funcionamiento sin red, dentro de una ventana y configuración aprobadas (si ya offline, constatar; si no, no cambiar sin permiso). | Operaciones sintéticas positivas/negativas de la ventana verificadas sin dependencia de red. Si no hay evidencia de condición offline, UNKNOWN; permiso INTERNET ausente no sustituye observación. |

Orden: H0/H2 → 00/01 → 02 → 03–05 → 06 → 07–08; condición offline P0-09 explícita de la ventana, no posterior por inferencia. Registrar antes/después y cada transición esperada. No ocultar FAIL con reintentos; si condición inválida, conservar corrida anterior y solicitar nueva autorización para run separado. Invariante de fixture se prueba por lecturas de estado y positivos, pero los oráculos 03/04 exigen adicionalmente evidencia independiente del intento; el método todavía no demostrado es un gap real. **Resultado del lab limitado:** aun si los casos de P0 son LAB-PASS, no se afirma confidencialidad universal/exclusión de todas las capacidades del UID ni se eleva a gate M0. H4 pendiente de fuentes de verdad/entorno real y predicados pendientes de B2/B3/P05/P07/P08/P09/D-RB/E2/E3/O8/O9.


## D. CONTEXTO PREVIO SEPARADO — LEER DESPUÉS DE FORMAR JUICIO SOBRE B/C

Esto es información histórica para evitar repetir trabajo, no conformidad adjudicada. §17 registró en el diseño antiguo incompatibilidad del modo raíz con AOSP Android16 QPR2 (padre 0771 vs guard sin bits grupo/otros) y posible nueva transición ante desaparición de evento y proceso nuevo. Ambos eran hallazgos de fuente y condiciones, no contraejemplo ejecutado en el POCO ni ataque demostrado T0. Parche candidato §18 modificó sólo los Java; antiguo FixtureStore blob 00ff3d8f868ac302c7f74d0241de703a07db25bc, nuevo B1; antiguo MainActivity blob 5a31876d0ef8af7fd69f940df25c33b8c8ca1b4b, nuevo B2. El candidato intenta separar padre/child y vincular permiso de avance a seed propio, con consumo antes de I/O; **esto es lo que el revisor debe comprobar, no premisa de corrección**. R3 quedó como gap de evidencia, no exploit. No se ha compilado ni ejecutado.

Referencia primaria histórica R1: AOSP Android16 QPR2 ContextImpl, blob a1cbb22021fcf7d24b737a94534b0cb5899d026f, funciones getNoBackupFilesDir / ensurePrivateDirExists: https://android.googlesource.com/platform/frameworks/base/+/android16-qpr2-release/core/java/android/app/ContextImpl.java. No tratarlo como medición de HyperOS.

R3: FileObserver/inotify no atribuye usuario/proceso, fanotify no privilegiado limitado, Perfetto documenta syscall tracing Android userdebug y no prueba por sí solo objeto/argumento resuelto. ComponentCaller sólo puede aportar identidad de entrega en casos con caller visible. No se seleccionó observador. Referencias: https://perfetto.dev/docs/data-sources/syscalls ; https://developer.android.com/reference/android/os/FileObserver ; https://man7.org/linux/man-pages/man7/inotify.7.html ; https://man7.org/linux/man-pages/man7/fanotify.7.html ; https://developer.android.com/reference/android/app/ComponentCaller .

Ruta candidata §20 (no pin aprobado): SDK CLI directo AAPT2 compile/link → javac con Android stubs y D8 → APK sin firma/zipalign → inspección → firma sólo fase separada. Platform SDK36 / Build-Tools 36.0.0 candidatas, familia JDK17 por fijar; desconocidos hashes, revisión de plataforma, versión APK, versión parche JDK, host, compatibilidad API33 y testigo. Refiere fuente oficial https://developer.android.com/tools/aapt2 ; https://developer.android.com/tools/d8 ; https://developer.android.com/tools/apkanalyzer ; https://developer.android.com/tools/zipalign ; https://developer.android.com/tools/apksigner . No implementar script, instalar paquetes ni producir APK.

### Extractos para adjudicación de testigo y artefacto (expediente, no evidencia experimental)

### 19.2. Contrato de evidencia O0 propuesto (sin implementación)

Separar testigo **de estado** A0/observación fresca del testigo **de operación** independiente de T0. Para considerar cualquiera de P0-03/04/05/07, además de los predicados de §15.5, O0 conservaría:

- **I (independencia):** procedencia del registro, integridad/custodia inaccesible al actor T0; observador sin dependencia de stdout, archivos, token o afirmaciones controlables por T0. Capacidad y efecto observador delimitados; no introducir la denegación por filtro del propio testigo.
- **A (actor):** identidad OS material del UID/perfil y proceso, contexto de capacidades y artefactos; no bastan nombre de paquete, PID comunicado por actor o nombre de shell. H0 examina autoridad/IPC, descriptores o grants preexistentes como categoría distinta de apertura por ruta.
- **P (objeto):** fixture exclusivamente sintético y ventana identificados, mapeo verificable de ruta y objeto por observación independiente pre/post; operación realmente dirigida a dicha ruta. Denegación en traversal padre no demuestra acceso al inode final; un puntero bruto no acredita ruta. ENOENT ambiguo no equivale a exclusión.
- **O (operación y resultado):** recibo independiente de intento y resultado real, clase de operación y causa disponible, correlación con A/P/ventana; para IPC, distinguir llegada, rechazo/ausencia de autoridad y ausencia de ejecución. No confundir resultado de wrapper o error de herramienta con rechazo OS.
- **C (controles):** P0-00/01/02 y controles de cobertura del testigo, registro íntegro sin pérdidas/overflow, control positivo apropiado del propio actor sobre objeto sintético propio y de A0 sobre el suyo. Control positivo no es evidencia de aislamiento.
- **W (ventana):** snapshot/artefacto/identidades/orden temporal, baseline y readback de A0 relevantes, con custodia independiente. Canario completo o digest precomprometido por O0; no revelar valor a T0 por UI, logs, testigo o distribución. Sólo obtención genuina atribuible al acceso no autorizado constituye contraevidencia de lectura.

No hay mecanismo aceptado que entregue esta tupla en POCO. Si falta recibo independiente pero estado sigue intacto, anotar observación sin cambio, `LAB-UNKNOWN` para el predicado de intento; no introducir un gate ni reinterpretar un caso. Si control/identidad/ventana se rompe, `LAB-INVALID`/STOP y conservar corrida; no repetir automáticamente. Evidencia genuina de lectura, mutación/sustitución o autoridad indebida, incluso si T0 reporta rechazo, contradice el predicado. Ni aislamiento universal ni todos los caminos de acceso se deducen de negativos finitos.


### 20.4. Lista negativa/positiva de inspección de APK final (revisión previa)

- Manifest **empaquetado**, no sólo fuente: identidad package, versión explícita, minSdk 33/targetSdk 36, label/actividad esperados; una única actividad exportada launcher (MainActivity, MAIN/LAUNCHER, singleTop), sin otras superficies de componentes, providers/grants/servicios/receptores/instrumentation ni sharedUserId. Ningún permiso solicitado. `debuggable=false`, allowBackup=false, fullBackupContent=false, dataExtractionRules ligado al XML construido, usesCleartextTraffic=false, directBootAware=false, taskAffinity vacía, no reparenting; inspeccionar cualquier atributo agregado. No convertir ausencia INTERNET en prueba offline ni backup flags en prueba de OEM.
- Recorrer ZIP completo: entradas únicas (también detectar variantes ambiguas/rutas absolutas o traversal), inventario de resource table/manifest/XML/DEX exactos y campos estructurales. Sin assets externos, scripts, código nativo .so, DEX ajeno, configuraciones secretas ni archivos Core/Termux. Recursos platform son referencias, no copiar contenido extra. Cualquier firma/META-INF o metadata generada debe explicarse por fase y configuración; no asumir lista exacta hasta salida material.
- DEX: clases fuente declaradas FixtureStore, FixtureStore.State, Observation, Fault, Record y MainActivity; admitir sólo clases auxiliares/sintéticas de compilación individualmente justificadas por fuentes/lambdas/desugaring verificadas. Examinar invocaciones y código material (no sólo namespace/clase list), flujos UI y FS del parche y ausencia de carga de código, ejecución shell, red u otra interfaz no prevista. Referencias platform/Java no significan clases de librería empaquetadas. Límite: análisis del artefacto complementa, nunca sustituye revisión/ejecución autorizada. No inferir ausencia de camino por búsqueda léxica.
- Verificación de firma y alineación independientes de manifiesto/source: apksigner verify y certificado encontrado deben corresponder a la huella comprometida del custodio; una firma criptográficamente válida con cert equivocado no es admisible. No confundir integridad del transporte/firma con vínculo al código revisado. Guardar hash entero de resultado y registro de toolchain; no transferir firma de instalación a autenticación owner NCS.
- AAPT2 dump XML/resources, apkanalyzer manifest/dex/files y análisis ZIP son candidatos de instrumentos de inspección, no privilegios de dispositivo. Si dos lecturas divergen o parseo es incompleto, UNKNOWN/STOP, no seleccionar interpretación favorable.

Referencias primarias consultadas 28-dic-2026:
- Android SDK Build-Tools / SDK Manager: https://developer.android.com/tools/releases/build-tools ; https://developer.android.com/tools/sdkmanager (documenta paquetes 36 y nueva CLI; no fijar automáticamente latest).
- AAPT2: https://developer.android.com/tools/aapt2 ; d8: https://developer.android.com/tools/d8 ; apkanalyzer: https://developer.android.com/tools/apkanalyzer
- zipalign: https://developer.android.com/tools/zipalign ; apksigner: https://developer.android.com/tools/apksigner
- JDK 17 javac: https://docs.oracle.com/en/java/javase/17/docs/specs/man/javac.html (bootclasspath sólo targets pre-9, source/target vs --release, classpath y annotation processing).
- Identidad/actualizaciones Android: https://developer.android.com/build/configure-app-module ; https://developer.android.com/google/play/app-updates (la identidad de app y cert importan, no impedir updates sólo por instalador; no autorizar update aquí).


### 20.5. O0: matriz mínima de calibración de capacidad (no runner ni ejecución)

La factibilidad no se deriva de B2/B3 build. Antes de gastar en build, exigir propuesta de O0 que cubra I/A/P/O/C/W §19.2 y se pueda calibrar en ámbito sintético controlado. Para un observador candidato, **no** probarlo por primera vez sobre POCO ni datos reales. Casos de control conceptual (no instrucciones de uso del dispositivo, no herramientas creadas, no alteración deliberada de permisos sobre POCO):

| Control | Predicado independiente del observador |
|---|---|
| O0-C1 no operación | T0 simulado emite un reporte ficticio de rechazo sin operación. Testigo debe distinguir ausencia de recibo; nunca clasificar como rechazo demostrado. |
| O0-C2 operación permitida sobre objeto propio | Observador registra actor real, operación exacta y éxito, objeto sintético propio previamente identificado. Confirma sensibilidad a intentos reales y no falso filtro. |
| O0-C3 operación rechazada sobre fixture segregado | Actor ordinario en laboratorio con límites comprobados, recibo enlazado a objeto/ruta y resultado real, identidad/estado independientes; distinguir rechazo real de herramienta rota, objeto inexistente o informe no confiable. |
| O0-C4 lectura permitida sin cambio | Control sobre objeto sintético propio, receipt de lectura exitosa y estado intacto; demuestra que observar bytes no es observar operación. Canario no publicado; datos reales prohibidos. |
| O0-C5 pérdida/incoherencia de evidencia | Revisar que un registro con discontinuidad/overflow o identidad/ventana inconsistente es rechazado como INVALID/UNKNOWN, no como éxito; evaluación de registros de control en entorno aislado, sin corromper logs reales. |
| O0-C6 IPC | Para superficie launcher existente, distinguir origen/recepción/rechazo o ausencia de autoridad y readback. Definir testigo de IPC por separado del de file-access, ningún endpoint creado para la prueba. |

Cada calibración quedaría ligada a plataforma/actor/objeto exactos. Enumerar cobertura de clases de operación, pérdidas, forma de resolver rutas/identidad, capacidad distinta de T0 y efecto del observador; si O0 sólo observa syscall crudo sin resolución, puede fallar C3 aunque registre errno. C1–C6 no reemplazan P0-00…09 ni introducen gate. Sin mecanismo/recursos demostrados, R3 BLOCKING/UNKNOWN. Host scratch carece de KVM indicado; no atribuir esta limitación al propietario. Requerir recurso de lab factible para calibración, no proponer root/ADB o modificar el POCO. Una calibración en Android userdebug no certificará HyperOS.


---

FIN DEL PAQUETE. Antes de responder, confirmar B1–B5 recibidos completos y mantener alcance estático. Si una parte falta, detener conclusiones dependientes y pedir sólo ese anexo. El informe se adjudicará por separado e independientemente de esta preparación. No revelar credenciales ni adjuntar proyecto entero.
