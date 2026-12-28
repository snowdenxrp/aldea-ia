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
