"""Loopback-only silent rig proofs. Run from repository root with an external output directory."""
import argparse, base64, subprocess, time, os
from pathlib import Path
from playwright.sync_api import sync_playwright
from PIL import Image

args=argparse.ArgumentParser(description=__doc__)
args.add_argument('--browser',default='/usr/bin/chromium')
args.add_argument('--output',type=Path,required=True)
args=args.parse_args()
out=args.output.resolve()
out.mkdir(parents=True,exist_ok=True)
port=os.getenv('PORT','4196')
server=subprocess.Popen(['node','scripts/serve.mjs'],env=dict(os.environ,PORT=port),stdout=subprocess.PIPE)
try:
    assert server.stdout.readline().startswith(b'Reference lab:')
    with sync_playwright() as pw:
        browser=pw.chromium.launch(executable_path=args.browser,args=['--enable-unsafe-swiftshader','--use-angle=swiftshader'])
        page=browser.new_page(viewport={'width':480,'height':640})
        errors=[]
        page.on('pageerror',lambda e: errors.append(str(e)))
        page.goto(f'http://127.0.0.1:{port}/web/?view=face&capture=1&detail=grip')
        page.wait_for_selector('body[data-ready=true]')
        def sample(view,frame=30,pose='idle',mouth='',expression='neutral',dolly=False):
            start=time.monotonic()
            data=page.evaluate("""async ([view,time,pose,mouth,expression,dolly])=>{
              document.querySelector('[data-view="'+view+'"]').click();
              for(const [id,value] of Object.entries({pose,expression,viseme:mouth,frame:time}))
                document.getElementById(id).value=value;
              document.getElementById('dolly').checked=dolly;
              document.getElementById('frame').dispatchEvent(new Event('input'));
              await new Promise(requestAnimationFrame);
              return document.querySelector('canvas').toDataURL().split(',')[1];
            }""",[view,frame,pose,mouth,expression,dolly])
            print(view,frame,pose,mouth,round(time.monotonic()-start,2),page.locator('#viewport').evaluate('e=>({...e.dataset})'),flush=True)
            return base64.b64decode(data)
        def sheet(name,images,cols):
            assert len(set(images))==len(images)
            grid=Image.new('RGB',(480*cols,640*(len(images)//cols)))
            from io import BytesIO
            for i,data in enumerate(images):
                grid.paste(Image.open(BytesIO(data)),(480*(i%cols),640*(i//cols)))
            grid.save(out/name,quality=96)
        rest=sample('face',0)
        frames=[sample('face',12+13*i,mouth='sequence') for i in range(8)]
        assert rest==sample('face',0,mouth='sequence')
        assert frames[1]==sample('face',25,mouth='sequence')
        sheet('zero-visemes.png',[rest,*frames],3)
        sheet('zero-turnaround.jpg',[sample(v) for v in ['front','three-quarter','profile','back']],4)
        sheet('zero-expressions.png',[sample('face',expression=e) for e in ['neutral','happy','curious','concerned']],2)
        sheet('zero-actions.png',[sample('front',pose=a) for a in ['wave','point','sit','hold']],4)
        (out/'zero-grip.png').write_bytes(sample('front',pose='hold'))
        sheet('zero-contact.png',[sample('three-quarter',f,a) for a,times in [('lift',(25,36,55)),('turn',(9,18,27)),('sit',(0,10,26))] for f in times],3)
        sheet('planned-cast.png',[sample(v) for v in ['front','mina','farhad']],3)
        assert sample('cinematic',0,dolly=True)!=sample('cinematic',119,dolly=True)
        assert not errors,errors
        # Probe actual shaping with the bundled webfont and check CDP fallback.
        page.set_viewport_size({'width':360,'height':640})
        page.evaluate("""async ()=>{
          const p=document.createElement('p');p.id='proof';p.lang='fa';p.dir='rtl';
          p.style='position:fixed;bottom:140px;right:32px;width:280px;color:#fff9ed;background:#092c35;font:700 18px/27px Vazirmatn,NotoArabic';
          p.textContent='من صفرم، زندگی‌م از اینجا شروع می‌شه، ۰۱۲۳۴۵۶۷۸۹ پ چ ژ گ ک ی؟';
          document.body.append(p);await document.fonts.load('700 18px Vazirmatn',p.textContent);
          if(p.scrollWidth>280||p.offsetHeight>54)throw Error('Subtitle overflow');
        }""")
        session=page.context.new_cdp_session(page)
        session.send('DOM.enable');session.send('CSS.enable')
        root=session.send('DOM.getDocument')['root']['nodeId']
        node=session.send('DOM.querySelector',{'nodeId':root,'selector':'#proof'})
        fonts=session.send('CSS.getPlatformFontsForNode',node)['fonts']
        print(fonts)
        assert any('Vazir' in f['familyName'] and f['isCustomFont'] for f in fonts)
        assert all(f['isCustomFont'] for f in fonts)
        page.screenshot(path=out/'rtl.png')
        browser.close()
finally:
    server.terminate()
    server.wait()
