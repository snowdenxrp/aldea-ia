"""Synthetic parser inputs in memory. No simulated phone receipt is saved."""
import json
from pathlib import Path
from review import review
if not __debug__: raise RuntimeError('Assertions required')
lab=json.loads(Path(__file__).with_name('linux.json').read_text())
cases=[json.dumps(v) for v in lab.values()]
sample=dict(lab['ext4'],platform='android',device='rodin',arch='arm64',scope='TERMUX',
            node='v26.4.0',status='OBSERVED_REVIEW_REQUIRED',fs='f2fs',fsMagic='f2f52010')
raw=json.dumps(sample)
assert review(raw)=='CONSISTENT_FOR_MANUAL_REVIEW_ONLY'
cases.extend([raw[:-1],raw+'\n'+raw,raw[:-1]+',"exit":0}','[]','null','x'*4097])
cases.extend(json.dumps({k:v for k,v in sample.items() if k!=key}) for key in sample)
for key,value in dict(schema='CHRONICLE-R1/1',base='other',proposal='other',kit='other',exit=False,
                      files=5,residue=1,cleanup='EIO',directory='STOP',release='STOP',
                      publicationFaults=9,markerCases=8,releaseFaults=5,collision='EEXIST',
                      status='LAB_OK',failure={},node='v24.24.0',platform='linux',arch='x64',
                      device='other',fs='tmpfs',fsMagic='ef53',ms=0,scope='LAB_ONLY').items():
    cases.append(json.dumps(dict(sample,**{key:value})))
for case in cases:
    assert review(case).startswith('STOP')
print(json.dumps(dict(rejected=len(cases),synthetic_review_only=1)))
