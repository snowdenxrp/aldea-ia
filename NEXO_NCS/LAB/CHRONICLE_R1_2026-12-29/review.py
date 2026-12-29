"""Read one Chronicle R1 JSON line from stdin. No verification of device identity or acceptance authority."""
import json
import re
import sys

def reject_duplicates(pairs):
    item = dict(pairs)
    if len(item) != len(pairs):
        raise ValueError('duplicate key')
    return item

def review(raw):
    if len(raw) > 4096 or len(raw.strip().splitlines()) != 1:
        return 'STOP_FORMAT'
    try:
        obj = json.loads(raw, object_pairs_hook=reject_duplicates)
    except (ValueError, RecursionError):
        return 'STOP_FORMAT'
    if type(obj) is not dict:
        return 'STOP_FORMAT'
    expected = dict(schema='CHRONICLE-R1/1', scope='TERMUX', product='128828afad2d93bd973413d0a54975f46ebe19f3',
                    kit='e8b31a576e81b723ac9975806a25783af254d59d30965abd4a8d015b98e177ad', arch='arm64', device='rodin',
                    status='OBSERVED_REVIEW_REQUIRED', cleanup='OK', files=6,
                    link='OK', collision='EEXIST_INTACT', exit=0, store='OK', residue=0)
    if any(type(obj.get(k)) is not type(v) or obj.get(k) != v for k, v in expected.items()):
        return 'STOP_INCOMPLETE_OR_MISMATCH'
    if set(obj) != set(expected) | {'node','platform','fs','fsMagic','ms'}:
        return 'STOP_FIELDS'
    if obj['platform'] not in ('android', 'linux') or type(obj['ms']) is not int or obj['ms'] <= 0:
        return 'STOP_ENVIRONMENT'
    if type(obj['node']) is not str or not re.fullmatch(r'v[0-9]+\.[0-9]+\.[0-9]+',obj['node']):
        return 'STOP_NODE'
    if (obj['fs'], obj['fsMagic'], obj['node']) != ('f2fs', 'f2f52010', 'v26.4.0'):
        return 'STOP_REVIEW_ENVIRONMENT_CHANGE'
    return 'CONSISTENT_FOR_MANUAL_REVIEW_ONLY'

if __name__ == '__main__':
    result = review(sys.stdin.read(4097))
    print(result)
    sys.exit(0 if result == 'CONSISTENT_FOR_MANUAL_REVIEW_ONLY' else 1)
