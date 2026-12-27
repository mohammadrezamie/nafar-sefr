"""Optional Playwright software QA for the local reference viewer. No user browser, network service, or video output."""
import argparse
import functools
import hashlib
import http.server
import json
from pathlib import Path
import threading
from playwright.sync_api import sync_playwright
from PIL import Image

parser=argparse.ArgumentParser(description=__doc__)
parser.add_argument('--browser',help='Path to a local Chromium executable (or use installed Playwright Chromium).')
parser.add_argument('--output',type=Path,required=True,help='Output directory outside the canonical source tree.')
args=parser.parse_args()
root=Path(__file__).resolve().parents[2];out=args.output.resolve();out.mkdir(parents=True,exist_ok=True)
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
server=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(root)))
threading.Thread(target=server.serve_forever,daemon=True).start()
origin=f'http://127.0.0.1:{server.server_port}';url=f'{origin}/web/'
try:
    with sync_playwright() as p:
        browser=p.chromium.launch(executable_path=args.browser,headless=True,args=['--no-sandbox','--disable-dev-shm-usage','--enable-unsafe-swiftshader','--use-angle=swiftshader','--disable-gpu-sandbox'])
        context=browser.new_context(viewport={'width':1440,'height':1000},device_scale_factor=1,accept_downloads=True)
        page=context.new_page();errs=[];offsite=[]
        page.on('pageerror',lambda e: errs.append(str(e)))
        page.on('request',lambda r:offsite.append(r.url) if not r.url.startswith(origin) and not r.url.startswith('data:') else None)
        page.goto(url,wait_until='load',timeout=20000);page.wait_for_selector('body[data-ready=true]',timeout=25000);page.evaluate('document.fonts.ready')
        assert page.get_attribute('body','data-episode')=='1';assert page.get_attribute('body','data-future-reference')=='false';assert page.locator('#future-banner').is_hidden();page.screenshot(path=str(out/'reference-lab.png'));assert page.locator('canvas').count()==1
        views=['room','face','cinematic','front','three-quarter','profile','back','key','door','neighborhood','neighborhood-cinematic','mina','farhad','avatar']; samples={}
        for v in views:
            page.locator(f'button[data-view="{v}"]').click();page.wait_for_timeout(120)
            assert page.get_attribute('body','data-view')==v
            assert page.locator(f'button[data-view="{v}"]').get_attribute('aria-pressed')=='true'
            samples[v]=hashlib.sha256(page.locator('canvas').screenshot()).hexdigest()
            future=v in ['neighborhood','neighborhood-cinematic','mina','farhad']
            assert page.get_attribute('body','data-future-reference')==str(future).lower()
            assert page.locator('#future-banner').is_visible()==future
            if future: assert 'هنوز وارد داستان نشده' in page.locator('#future-banner').inner_text()
            if v in ['mina','farhad']: assert page.locator('#pose option[value=walk]').evaluate('(e)=>e.disabled');assert page.locator('#expression option[value=concerned]').evaluate('(e)=>e.disabled')
            if v in ['cinematic','front','three-quarter','profile','back','key','door','neighborhood','neighborhood-cinematic','mina','farhad']:
                page.locator('canvas').screenshot(path=str(out/f'{v}-reference.png'))
            if future: page.screenshot(path=str(out/f'{v}-lab.png'))
        assert len(set(samples.values()))==len(views), samples
        page.locator('#expression').select_option('happy');page.wait_for_timeout(150)
        with page.expect_download() as d:page.locator('#capture').click()
        d.value.save_as(str(out/'nafar-sefr-avatar.png'));assert Image.open(out/'nafar-sefr-avatar.png').size==(1080,1080)
        page.screenshot(path=str(out/'avatar-lab.png'))
        page.locator('button[data-view="front"]').click();page.locator('#pose').select_option('wave');page.wait_for_timeout(120);assert hashlib.sha256(page.locator('canvas').screenshot()).hexdigest()!=samples['front']
        with page.expect_download() as d:page.locator('#capture').click()
        d.value.save_as(str(out/'nafar-sefr-front-vertical.png'));assert Image.open(out/'nafar-sefr-front-vertical.png').size==(1080,1920)
        context.close()
        mobile=browser.new_page(viewport={'width':390,'height':844},device_scale_factor=1,is_mobile=True,has_touch=True)
        mobile.on('pageerror',lambda e:errs.append(str(e)));mobile.goto(url,wait_until='load');mobile.wait_for_selector('body[data-ready=true]',timeout=20000);mobile.evaluate('document.fonts.ready');assert mobile.evaluate('document.documentElement.scrollWidth <= window.innerWidth')
        mobile.screenshot(path=str(out/'reference-mobile.png'),full_page=True);mobile.locator('button[data-view=neighborhood]').click();mobile.wait_for_timeout(150);assert mobile.locator('#future-banner').is_visible();mobile.screenshot(path=str(out/'neighborhood-mobile.png'),full_page=True);mobile.close()
        capture=browser.new_page(viewport={'width':1080,'height':1920},device_scale_factor=1)
        capture.on('pageerror',lambda e:errs.append(str(e)));capture.goto(url+'?view=cinematic&capture=1',wait_until='load');capture.wait_for_selector('body[data-ready=true]',timeout=20000);assert capture.locator('.panel').is_hidden();capture.screenshot(path=str(out/'cinematic-vertical.png'));capture.close()
        # Clean scene stills only: capture the actual live canvas with no UI overlays.
        for label,width,height,filename in [('room',1920,1080,'room-wide.png'),('room',1080,1920,'room-portrait.png'),('neighborhood',1920,1080,'reserved-neighborhood-wide.png'),('neighborhood',1080,1920,'reserved-neighborhood-portrait.png'),('neighborhood-cinematic',1080,1920,'reserved-neighborhood-cinematic-portrait.png'),('mina',1080,1920,'reserved-mina-portrait.png'),('farhad',1080,1920,'reserved-farhad-portrait.png')]:
            clean=browser.new_page(viewport={'width':width,'height':height},device_scale_factor=1);clean.on('pageerror',lambda e:errs.append(str(e)));clean.goto(url+f'?view={label}&capture=1',wait_until='load');clean.wait_for_selector('body[data-ready=true]',timeout=20000);clean.locator('canvas').screenshot(path=str(out/filename));assert Image.open(out/filename).size==(width,height);clean.close()
        # Verify the explicit fail-closed guard without changing actual files or collecting metrics.
        guard=browser.new_page(viewport={'width':850,'height':650})
        wrong_state=json.loads((root/'state/world.json').read_text());wrong_state['episode']=2
        guard.route('**/state/world.json',lambda route:route.fulfill(status=200,content_type='application/json',body=json.dumps(wrong_state)))
        guard.goto(url,wait_until='load');guard.wait_for_selector('body[data-reference-error=true]',timeout=5000)
        assert guard.get_attribute('body','data-ready')=='false';assert guard.locator('canvas').count()==0;assert guard.locator('#capture').is_disabled();assert 'سازگار نیست' in guard.locator('#loading').inner_text();guard.close()
        browser_version=browser.version;browser.close();assert not errs,errs;assert not offsite,offsite
        result={'status':'pass','views':len(views),'different_render_hashes':len(set(samples.values())),'avatar_size':[1080,1080],'vertical_size':[1080,1920],'mobile_overflow':False,'mismatched_episode_rejected':True,'reserved_references_verified':4,'external_requests':offsite,'page_errors':errs,'browser':browser_version}
        (out/'qa-result.json').write_text(json.dumps(result,indent=2));print(json.dumps(result,indent=2))
finally:server.shutdown()
