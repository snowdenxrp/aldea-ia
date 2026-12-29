"""Cotejo de una línea. El resultado solo sirve para revisión humana."""
import json
import sys
from pathlib import Path
manifest=json.loads(Path(__file__).with_name('manifest.json').read_text())

def unique(pairs):
    obj=dict(pairs)
    if len(obj)!=len(pairs):
        raise ValueError('duplicate')
    return obj

def review(raw):
    if len(raw)>4096 or len(raw.strip().splitlines())!=1:
        return 'STOP_FORMAT'
    try:
        obj=json.loads(raw,object_pairs_hook=unique)
    except (ValueError,RecursionError):
        return 'STOP_FORMAT'
    if type(obj) is not dict:
        return 'STOP_FORMAT'
    expected=dict(schema='CHRONICLE-DIR/1',scope='TERMUX',base=manifest['base'],
                  proposal=manifest['files']['src/nexo/core/chronicle-store.mjs']['sha256'],
                  kit=manifest['kit'],arch='arm64',device='rodin',platform='android',fsMagic='f2f52010',
                  fs='f2fs',node='v26.4.0',status='OBSERVED_REVIEW_REQUIRED',cleanup='OK',files=6,
                  directory='OK',collision='EEXIST_INTACT',release='OK',exit=0,store='OK',residue=0,
                  publicationFaults=10,markerCases=9,releaseFaults=6)
    if set(obj)!=set(expected)|{'ms'}:
        return 'STOP_FIELDS'
    if any(type(obj[k]) is not type(v) or obj[k]!=v for k,v in expected.items()):
        return 'STOP_INCOMPLETE_OR_MISMATCH'
    if type(obj['ms']) is not int or obj['ms']<=0:
        return 'STOP_TIME'
    return 'CONSISTENT_FOR_MANUAL_REVIEW_ONLY'

if __name__=='__main__':
    result=review(sys.stdin.read(4097))
    print(result)
    sys.exit(0 if result=='CONSISTENT_FOR_MANUAL_REVIEW_ONLY' else 1)
