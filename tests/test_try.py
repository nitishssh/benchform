# /// script
# requires-python = ">=3.12,<3.13"
# dependencies = ["playwright>=1.49.0"]
# ///
"""End-to-end Try it checks, with optional screenshots in BENCHFORM_SHOTS."""
import os
import subprocess
import tempfile
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'outputs'
STUDIO = OUT / 'Benchform/plugins/benchform/skills/benchform/scripts/studio.py'
MULTI = '''
import cadquery as cq
title, params, steps = "Bench slide", {}, ["Assemble"]
joints=[
 dict(id="ram", name="Travel", type="slide", axis=[1,0,0], parent="turn", limits=[0,20], parts=["tip"],torque=3),
 dict(id="turn",name="Turn",axis=[0,0,1], pivotMm=[-10,0,0],limits=[-45,45], parts=["arm"],torque=.2)]
def build(p):
    def box(x,z,size):
        return cq.Workplane("XY").box(size,12,10).translate((x,0,z)).val()
    return [("arm","Arm",box(0,0,60),"#33aaaa","print"),("tip","Tip",box(10,10,12),"#ffcc88","print")]
'''

def capture(page, name):
    if os.getenv("BENCHFORM_SHOTS"):
        page.screenshot(path=str(Path(os.environ["BENCHFORM_SHOTS"])/(name+".png")))

def check_live(page):
    def settle():
        page.wait_for_function("""document.querySelector('#stage').getAttribute('aria-busy')==='false'
            && /^(No contact|Stopped)/.test(document.querySelector('#liveStatus')?.textContent)""",timeout=45000)
    def slide(index,value):
        page.locator("#axis"+str(index)).evaluate("(el,v)=>{el.value=v;el.dispatchEvent(new Event('input'))}",value)
        settle()
    settle()
    page.wait_for_timeout(700)
    capture(page,'Reachy-live')
    page.mouse.move(486,328)
    page.mouse.down()
    assert page.locator("canvas").evaluate("el=>el.style.cursor")=="grabbing"
    page.mouse.move(533,302,steps=3)
    page.mouse.up()
    settle()
    assert abs(float(page.inner_text("#actual3")[:-1]))>1, page.inner_text('#reachRead')
    page.click('#restart')
    settle()
    slide(0,8)
    assert 'CH5' in page.inner_text('#peakLoad')
    page.click('[data-live="2"]')
    page.click('[data-wire="5"]')
    assert 'CH5' in page.inner_text('#wireDetail')
    capture(page,'Reachy-cables')
    slide(7,5)
    assert page.inner_text('#peakLoad')=='0.00 N'
    slide(7,.5)
    page.click('[data-live="0"]')
    slide(0,17)
    assert 'CH0' in page.inner_text('#liveStatus')
    capture(page,'Reachy-stop')
    page.click('#restart')
    settle()
    page.click('[data-live="1"]')
    slide(1,3)
    assert page.inner_text('#actual1')=='3.0°',page.inner_text('#actual1')
    page.click('#hold')
    assert page.inner_text('#hold')=='Resume'
    page.click('#hold')
    settle()
    page.click('#replayMode')
    page.wait_for_selector('#scrub')
    page.click('[data-desk="0"]')
    print("Live motion, drag, force feedback, contact, individual drive and replay passed",flush=True)

def check(browser, project, key):
    proc = subprocess.Popen(["uv","run","--python","3.12",str(STUDIO),str(project),"--no-browser"],
                            stdout=subprocess.PIPE,text=True)
    page = browser.new_page(viewport={"width":1280,"height":800})
    errors=[]
    page.on("pageerror",lambda e:errors.append(str(e)))
    page.set_default_timeout(20000)
    try:
        url=proc.stdout.readline().strip()
        assert url.startswith("http://127.")
        page.goto(url+"#workshop")
        if key=="Reachy-Workshop":
            page.wait_for_selector("#liveMode")
            check_live(page)
        page.wait_for_selector("#scrub")
        if key=="Reachy-Workshop":
            page.wait_for_selector("#subject")
            page.wait_for_function("document.title.startsWith('Reachy')")
        page.wait_for_timeout(550)
        capture(page,key)
        if key!="Reachy-Workshop":
            with page.expect_response(lambda r:r.url.endswith('/try')) as res:
                page.click("#rotateHint")
            data=res.value.json()
            assert res.value.ok, data
            assert len(data["frames"])>5
            if key=="static":
                assert data["impact"] is not None and data["frames"][-1][2]<.1, data["frames"][-1]
            else:
                assert data["frames"][-1][0]>1, data["frames"][-1]
            print(key,len(data["frames"]),data["frames"][-1],flush=True)
        else:
            page.click("#rotateHint")
            assert page.input_value("#scrub")=="30"
        page.click("#restart")
        if key in ('Twin-Bridge','static','Reachy-Workshop'):
            page.wait_for_timeout(600)
            pos={'Twin-Bridge':(675,404),'static':(640,397),'Reachy-Workshop':(640,355)}[key]
            page.mouse.move(*pos)
            page.mouse.down()
            assert page.locator("canvas").evaluate("el=>el.style.cursor")=="grabbing",key
            page.mouse.move(pos[0]+65,pos[1]-60,steps=4)
            if key=='static':
                with page.expect_response(lambda r:r.url.endswith('/try')) as drag:
                    page.mouse.up()
                assert drag.value.ok
            else:
                page.mouse.up()
                if key=='Twin-Bridge':
                    assert '0.0°' != page.inner_text('#readout').split(' · ')[-1],page.inner_text('#readout')
                else:
                    assert int(page.input_value('#scrub'))>0
            page.click("#restart")
        page.click("#rotate")
        if key=="multi":
            assert page.locator(".jointControl").count()==2
            page.select_option("#axisPick","1")
            with page.expect_response(lambda r:r.url.endswith('/try')) as res:
                page.click("#right")
            assert res.value.json()["frames"][-1][1]<-15
        if key=="Reachy-Workshop":
            page.click('[data-pose="60"]')
            page.click('#cutaway')
            assert page.input_value('#scrub')=='60'
        capture(page,key+'-panel')
        page.click("#rotate")
        page.click("#restart")
        if key=="Penguin":
            page.select_option('#trialKind','free')
            with page.expect_response(lambda r:r.url.endswith('/try')) as dropped:
                page.click("#homePose")
            body=dropped.value.json()
            assert dropped.value.ok and body["impact"] is not None,body.get("error")
            page.click("#restart")
            assert page.input_value("#trialKind")=="free"
            page.select_option('#trialKind','drive')
            assert 'Head turn' in page.inner_text('#readout')
        page.click("#mute")
        assert page.get_attribute("#mute","aria-label")=="Mute effects"
        page.click("#fullscreen")
        page.wait_for_function('!!document.fullscreenElement')
        page.click("#fullscreen")
        page.set_viewport_size({"width":375,"height":740})
        page.wait_for_timeout(300)
        capture(page,key+'-mobile')
        assert page.evaluate("['#tools','#source','#bottom'].every(s=>{const b=document.querySelector(s).getBoundingClientRect();return b.x>=0&&b.right<=innerWidth&&b.bottom<=innerHeight})")
        page.click("nav button")
        page.wait_for_selector("#parts")
        assert not errors,errors
        print(key,'PASS',flush=True)
    except Exception:
        print(errors,page.locator('body').inner_text()[:450],flush=True)
        raise
    finally:
        page.close()
        if proc.poll() is None:
            if os.name=='nt':
                subprocess.run(["taskkill","/PID",str(proc.pid),"/T","/F"],capture_output=True)
            else:
                proc.terminate()
            proc.wait(timeout=10)

if __name__=='__main__':
    with tempfile.TemporaryDirectory() as tmp,sync_playwright() as pw:
        for opts in ({},{"channel":"chrome"},{"channel":"msedge"}):
            try:
                browser=pw.chromium.launch(args=["--enable-unsafe-swiftshader","--use-angle=swiftshader"],**opts)
                break
            except Exception:
                if opts.get("channel")=="msedge":
                    raise
        for key in os.getenv("BENCHFORM_CASES","Twin-Bridge Penguin multi static Reachy-Workshop").split():
            if key in ("static","multi"):
                project=Path(tmp)/key
                project.mkdir()
                code=MULTI if key=="multi" else MULTI[:MULTI.index("joints=")]+MULTI[MULTI.index("def build"):]
                (project/"model.py").write_text(code,encoding="utf8")
            else:
                project=OUT/key
            check(browser,project,key)
        browser.close()
