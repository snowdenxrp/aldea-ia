"""Hypothetical read-only comparator for the synthetic laboratory.

The reference and the observation are supplied by the fixture coordinator.
No reference storage, real admission, recovery, or platform security is implemented.
"""
import json
from hashlib import sha256


def encoded(value):
    return json.dumps(value, sort_keys=True, separators=(",", ":"), allow_nan=False).encode()


def fingerprint(view):
    turns, business = view
    slot = business[0][0]
    return [*slot[:3], turns[-1][0], slot[6], turns[-1][4],
            sha256(encoded(view)).hexdigest()]


def valid(value):
    return (type(value) is list and len(value)==7
            and all(type(v) is str and bool(v) for v in value[:3])
            and all(type(v) is int and v>=0 for v in value[3:5])
            and value[5] in ("AVAILABLE","OWNED","BLOCKED")
            and type(value[6]) is str and len(value[6])==64
            and all(c in "0123456789abcdef" for c in value[6]))


def compare(local, measured, reference, notice):
    # A match records a relationship between synthetic inputs only.
    # It is intentionally never expressed as an admission or permission.
    if notice in ("known","suspected"):
        return "STOP_RESTORE"
    if notice != "clear":
        return "STOP_UNKNOWN"
    if reference is None:
        return "STOP_NO_REFERENCE"
    if reference == "HOLD":
        return "STOP_HOLD"
    if not valid(reference) or not valid(measured):
        return "STOP_UNKNOWN"
    if measured != reference:
        return "STOP_MISMATCH"
    if local != "ELIGIBLE":
        return local if local in ("STOP_REPLAY","STOP_OWNED","STOP_BLOCKED") else "STOP_UNKNOWN"
    if reference[5] != "AVAILABLE":
        return "STOP_UNKNOWN"
    return "MATCH_ONLY"
