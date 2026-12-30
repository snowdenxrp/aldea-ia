from pathlib import Path
p=Path('cross.mjs').read_text()
for a,b in [
 ('["before","after","not_owned"]','["not_owned"]'),
 ('entries.push({operationKey:"joint:s"','entries.push({operationKey:"different:s"'),
 ('const settled=mode==="not_owned"?true:"UNKNOWN";','const settled=false;'),
 ('raw.reconciliation?.observationCommitted,settled','raw.reconciliation?.observationCommitted,true'),
 ('assert.deepEqual(results[0].result,results[1].result);','assert.equal(results.length,1);')]:
    assert p.count(a)==1
    p=p.replace(a,b)
Path("negative.mjs").write_text(p)
