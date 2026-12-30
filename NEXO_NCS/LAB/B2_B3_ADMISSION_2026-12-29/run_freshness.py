"""Finish the interrupted abstract B3-N2 lab campaign; all histories are synthetic."""
from copy import deepcopy
from hashlib import sha256
import json
from pathlib import Path
import runpy

HERE = Path(__file__).resolve().parent
PINS = {"finish.json":"a7f14a16b747115bc07cd88f30382671a60759316761a978a7f68d126efcc3a1",
        "finish.py":"570e9fe7d6763aea0ab1d60ecaaca2021936b01852916120fba6d160621e8393",
        "publication.py":"b0cd2bb1b7fc7854bde69c2daf9b34a1f12167b1ecec86015e9ca0addf9a3e4a"}


def require(test, why):
    if not test:
        raise ValueError(why)


def digest(value):
    return sha256(json.dumps(value,sort_keys=True,separators=(",",":"),allow_nan=False).encode()).hexdigest()


def series(first, peer, held, blocked, local_decide, comparator):
    actor=first["first"]
    one=deepcopy([first["next"]["entry"],first["next"]["previous"]])
    two=deepcopy([first["end"]["turns"],first["end"]["business"]])
    fork=deepcopy([peer["next"]["entry"],peer["next"]["previous"]])
    changed=deepcopy(one)
    changed[1][0][0][7]=changed[1][1][0][4]="alt4"
    images={"one":one,"two":two,"peer":fork,"different":changed,
            "short":[deepcopy(one[0]),deepcopy(two[1])],
            "held":deepcopy([held["end"]["turns"],held["end"]["business"]]),
            "blocked":deepcopy([blocked["end"]["turns"],blocked["end"]["business"]])}
    refs={k:comparator["fingerprint"](v) for k,v in images.items()}
    refs.update(none=None,hold="HOLD")
    for name,index,value in (("malformed",3,True),("domain",0,"other"),("instance",1,"J"),
                             ("store",2,"T"),("generation",3,2),("revision",4,5)):
        x=list(refs["one"]); x[index]=value; refs[name]=x

    def decide(actual, reported, reference, notice):
        local=local_decide([tuple(r) for r in images[actual][0]],"v") or "ELIGIBLE"
        measured=comparator["fingerprint"](images[reported])
        return local,comparator["compare"](local,measured,refs[reference],notice)

    # Deliberate input substitutions occur only in these arrays. A "reported"
    # mismatch models missing provenance; the comparator cannot authenticate it.
    inputs=[
        ("current","one","one","one","clear"),("latest","two","two","two","clear"),
        ("old","one","one","two","clear"),("joint","one","one","one","clear"),
        ("declared","one","one","one","known"),("suspected","one","one","one","suspected"),
        ("no_signal","one","one","one","unknown"),("absent","one","one","none","clear"),
        ("malformed","one","one","malformed","clear"),("reserved","one","one","hold","clear"),
        ("domain","one","one","domain","clear"),("instance","one","one","instance","clear"),
        ("store","one","one","store","clear"),("generation","one","one","generation","clear"),
        ("revision","one","one","revision","clear"),("other_history","peer","peer","one","clear"),
        ("other_content","different","different","one","clear"),
        ("cached","different","one","one","clear"),("missing_suffix","short","short","two","clear"),
        ("owned","held","held","held","clear"),("blocked","blocked","blocked","blocked","clear")]
    samples=[]
    for label,actual,reported,ref,notice in inputs:
        local,answer=decide(actual,reported,ref,notice)
        observation=[images[actual][0],"v",refs[reported],refs[ref],notice]
        samples.append(dict(case=label,image=actual,reported=reported,reference=ref,
                            notice=notice,inputSha256=digest(observation),local=local,comparison=answer))

    # At six points compare the very same first-history observation.
    # The two scenarios differ in the timing of the reference transition.
    schedule=[]
    for phase,late,early in [
        ("initial","one","one"), ("reserve","one","hold"),
        ("publish","one","hold"), ("release","one","hold"),
        ("local_finish","one","hold"), ("reference_finish","two","two")]:
        schedule.append([phase,decide("one","one",late,"clear")[1],
                        decide("one","one",early,"clear")[1]])
    return dict(actor=actor,images=images,references=refs,samples=samples,schedule=schedule)


if __name__=="__main__":
    for name,expected in PINS.items():
        require(sha256((HERE/name).read_bytes()).hexdigest()==expected,name)
    parent=json.loads((HERE/"finish.json").read_bytes())
    data=parent["cases"]
    require([(data[i]["mode"],data[i]["first"]) for i in (0,1,2,3,14,15)]==
            [("normal","A"),("normal","B"),("held","A"),("held","B"),
             ("lost_ack","A"),("lost_ack","B")],"parent coverage")
    local=runpy.run_path(str(HERE/"finish.py"))["unavailable"]
    comparator=runpy.run_path(str(HERE/"fresh_compare.py"))
    items=[series(data[i],data[1-i],data[2+i],data[14+i],local,comparator)
           for i in range(2)]
    report=dict(schema="fresh-b23/1",base="f7b0d4327883b708c90a5cbdea9178d8894364f0",
                harness_verdict="COMPLETED",product_state="NOT_TESTED",
                result_class="OBSERVED_REVIEW_REQUIRED",
                sha256=dict(PINS,**{n:sha256((HERE/n).read_bytes()).hexdigest()
                             for n in ("fresh_compare.py","run_freshness.py","verify_freshness.py")}),
                series=items)
    print(json.dumps(report,ensure_ascii=True,indent=2))
