"""Synthetic parser checks only. Never write a simulated phone receipt."""
import json
from pathlib import Path
from review import review

lab=json.loads(Path(__file__).with_name('local.json').read_text())
cases=[json.dumps(v) for v in lab.values()]
sample=dict(lab['ext4'],platform='android',device='rodin',arch='arm64',scope='TERMUX',
            node='v26.4.0',status='OBSERVED_REVIEW_REQUIRED',fs='f2fs',fsMagic='f2f52010')
raw=json.dumps(sample)
assert review(raw)=='CONSISTENT_FOR_MANUAL_REVIEW_ONLY'
cases.extend([raw[:-1], raw+'\n'+raw, raw[:-1]+',"exit":0}', '[]', 'null', 'x'*4097])
cases.extend(json.dumps({k:v for k,v in sample.items() if k!=key}) for key in sample)
for key,value in dict(product='other',kit='other',exit=False,files=5,residue=1,cleanup='EIO',
                      collision='EEXIST',status='LAB_OK',failure={},node='v24.24.0',
                      fs='tmpfs',fsMagic='ef53',ms=0,scope='LAB_ONLY').items():
    cases.append(json.dumps(dict(sample,**{key:value})))
for case in cases:
    assert review(case).startswith('STOP')
print(len(cases),'rejected inputs and one synthetic review-only control checked')
