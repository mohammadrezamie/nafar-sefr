#!/usr/bin/env python3
"""Offline deterministic cinematic reel renderer. No network, AI calls, or publishing."""
from __future__ import annotations
import argparse, array, hashlib, json, math, os, random, shutil, subprocess, tempfile, wave
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont, ImageFilter, features

ROOT = Path(__file__).resolve().parents[2]
W, H = 1080, 1920
FPS = 30
GOLD = (240,171,88)
CREAM = (244,230,208)
TEAL = (9,44,53)
MUTED = (171,196,192)
INK = (14,28,33)
NUMS = str.maketrans("0123456789", "۰۱۲۳۴۵۶۷۸۹")
FONT_DIR = ROOT / "brand/fonts"
FONT_CACHE = {}

def f(size, bold=False):
    key = (size,bold)
    if key not in FONT_CACHE:
        FONT_CACHE[key] = ImageFont.truetype(str(FONT_DIR / ("NotoSansArabic-Bold.ttf" if bold else "NotoSansArabic-Regular.ttf")), size, layout_engine=ImageFont.Layout.RAQM)
    return FONT_CACHE[key]

def say(draw, xy, text, size, color=CREAM, bold=False, anchor="mm", stroke=0):
    draw.text(xy,text,font=f(size,bold),fill=color,anchor=anchor,direction="rtl",language="fa",stroke_width=stroke,stroke_fill=INK)

def clamp(v,a,b): return min(b,max(a,v))
def ease(x): return x*x*(3-2*x)
def roundbox(draw, box, radius, fill, outline=None, width=1): draw.rounded_rectangle(box,radius=radius,fill=fill,outline=outline,width=width)
def digest(path): return hashlib.sha256(path.read_bytes()).hexdigest()
def load(path): return json.loads(path.read_text(encoding="utf-8"))
def fa(n): return str(n).translate(NUMS)

def asset(path):
    p=(ROOT / path).resolve()
    if not p.is_relative_to(ROOT): raise ValueError(f"asset path leaves repository: {path}")
    if not p.is_file(): raise FileNotFoundError(f"required asset: {path}")
    return Image.open(p).convert("RGB")

def crop(im, width=W, height=H, zoom=1.0, px=.5, py=.5):
    iw,ih=im.size
    sc=max(width/iw,height/ih)*zoom
    cw,ch=width/sc,height/sc
    left=clamp(px*iw-cw/2,0,iw-cw)
    top=clamp(py*ih-ch/2,0,ih-ch)
    return im.resize((width,height),resample=Image.Resampling.BICUBIC,box=(left,top,left+cw,top+ch))

def gradient():
    # Build once. This preserves the scene detail while making Persian captions legible.
    grad=Image.new("RGBA",(1,H))
    data=[]
    for y in range(H):
        top=clamp((370-y)/370,0,1)*145
        bottom=clamp((y-1050)/870,0,1)**1.4*225
        data.append((5,20,25,int(max(top,bottom))))
    grad.putdata(data)
    return grad.resize((W,H))

GRAD=gradient()
def brand(im, episode, sec, duration, disclosure, fixture=False):
    d=ImageDraw.Draw(im,"RGBA")
    # Compact brand within IG safe area and consistent aperture mark.
    roundbox(d,(65,115,323,200),41,(6,26,32,214),outline=(255,255,255,35),width=2)
    d.ellipse((87,136,135,184),outline=GOLD,width=5)
    say(d,(220,157),"نفر صفر",39,bold=True)
    roundbox(d,(743,115,1015,200),41,(6,26,32,214),outline=(255,255,255,35),width=2)
    say(d,(879,157),"قسمت "+fa(episode),35,bold=True)
    # Timeline at bottom of safe area (above Instagram description).
    d.line((160,1550,920,1550),fill=(244,230,208,75),width=4)
    d.line((160,1550,160+760*min(sec/duration,1),1550),fill=GOLD,width=6)
    say(d,(540,1603),disclosure,27,MUTED)
    if fixture:
        roundbox(d,(283,220,797,290),35,(111,49,32,230))
        say(d,(540,255),"پیش‌نمایش آزمایشی",32,bold=True)

def subtitle(im,lines,local,span,kind):
    d=ImageDraw.Draw(im,"RGBA")
    y=1242 if len(lines)>1 else 1338
    for i,line in enumerate(lines):
        say(d,(540,y+i*88),line,54 if i==0 else 48,CREAM,i==0,stroke=1)
    if kind=="portrait":
        say(d,(540,1445),"یه زندگی از صفر",34,GOLD,bold=True)
    elif kind=="door":
        say(d,(540,1450),"فردا رو شما می‌سازین.",33,GOLD,bold=True)
    # cinematic small chapter marker, never over the face.
    if kind in ("room","detail"):
        d.rounded_rectangle((471,1160,609,1168),radius=4,fill=GOLD)

def choice_panel(im,board,assets,choices,local):
    layer=Image.new("RGBA",(W,H),(6,21,28,0))
    d=ImageDraw.Draw(layer)
    d.rectangle((0,0,W,H),fill=(6,21,28,180))
    im=Image.alpha_composite(im.convert("RGBA"),layer).convert("RGB")
    d=ImageDraw.Draw(im,"RGBA")
    say(d,(540,376),"فردای صفر دست شماست",59,CREAM,True)
    say(d,(540,477),"اول کدوم کار رو انجام بدم؟",37,MUTED)
    for i,item in enumerate(choices):
        label=board["choiceLabels"][item]
        top=555+i*322
        # Slight staged entrance; position and text are canonical, never affected by unverified metric.
        off=int((1-ease(clamp((local-i*.18)/.5,0,1)))*60)
        top+=off
        roundbox(d,(96,top,984,top+290),37,(9,44,53,238),outline=(240,171,88,160),width=3)
        thumb=crop(assets[label["asset"]],290,250,1.05,.5,.5)
        mask=Image.new("L",thumb.size,0);ImageDraw.Draw(mask).rounded_rectangle((0,0,289,249),radius=24,fill=255)
        im.paste(thumb,(116,top+20),mask)
        d=ImageDraw.Draw(im,"RGBA")
        d.ellipse((854,top+26,948,top+120),fill=GOLD)
        say(d,(901,top+71),label["letter"],45,INK,True)
        say(d,(640,top+120),label["title"],43,CREAM,True)
        say(d,(640,top+208),label["subtitle"],32,MUTED)
    say(d,(540,1260),"الف یا ب رو تو کامنت بنویسین.",43,GOLD,True)
    say(d,(540,1345),"تا قبل از ساخت قسمت بعد",31,CREAM)
    say(d,(540,1400),"آخرین رأی معتبر هر نفر حساب می‌شه.",30,MUTED)
    say(d,(540,1457),"بدون رأی یا تساوی؟ انتخاب الف.",28,MUTED)
    return im

def get_frame(sec,board,inp,assets):
    shot=next((x for x in board["shots"] if x["start"]<=sec<x["end"]),board["shots"][-1])
    local=sec-shot["start"]; span=shot["end"]-shot["start"]; k=ease(clamp(local/span,0,1))
    kind=shot["kind"]
    if kind=="portrait":
        # Portrait retains gold ring and character identity; crop lower than eyes.
        bg=crop(assets[shot["asset"]],zoom=1.02+.055*k,px=.51,py=.42)
    elif kind=="choice":
        bg=crop(assets[shot["asset"]],zoom=1.12+.025*k,px=.5,py=.51)
        bg=bg.filter(ImageFilter.GaussianBlur(radius=9))
    else:
        zoom=1.005+(.075 if shot["camera"]=="push" else .042)*k
        bg=crop(assets[shot["asset"]],zoom=zoom,px=.48+.025*k,py=.48+.018*k)
    bg=Image.alpha_composite(bg.convert("RGBA"),GRAD).convert("RGB")
    if kind=="choice":
        bg=choice_panel(bg,board,assets,inp["nextChoices"],local)
    else:
        subtitle(bg,shot["lines"],local,span,kind)
        # Sparse original moving dust near ambient lighting, not a fake full character animation.
        d=ImageDraw.Draw(bg,"RGBA")
        if kind in ("room","door","detail"):
            for j in range(13):
                x=int((95+j*73+20*math.sin(sec*.6+j*1.7))%1000)
                y=int(405+(j*97+sec*11)%650)
                radius=1+(j%3==0)
                d.ellipse((x-radius,y-radius,x+radius,y+radius),fill=(250,215,156,32))
    brand(bg,inp["episode"],sec,board["durationSeconds"],board["disclosure"],inp["mode"]=="fixture")
    return bg

def cover(board,inp,assets,out):
    base=crop(assets[board["shots"][0]["asset"]],zoom=1.02,px=.51,py=.43)
    base=Image.alpha_composite(base.convert("RGBA"),GRAD).convert("RGB")
    d=ImageDraw.Draw(base,"RGBA")
    say(d,(540,1165),"یه زندگی",86,CREAM,True,stroke=1)
    say(d,(540,1294),"از صفر",106,GOLD,True,stroke=1)
    say(d,(540,1410),"فرداش دست شماست",46,CREAM,True)
    brand(base,inp["episode"],0,board["durationSeconds"],board["disclosure"],inp["mode"]=="fixture")
    base.save(out,quality=94,subsampling=0)

def foley(path,duration):
    # Original non-musical foley: quiet room air, sparse taps, soft key-rattle.
    # No melody, sampled recording, TTS, or external provider.
    sr=48000; rng=random.Random(9101); data=array.array("h"); low=0.
    cues=[(4.0,.14,4500),(10.02,.08,5700),(10.14,.11,4300),(16.0,.17,2500),(22.0,.13,2500)]
    for i in range(round(duration*sr)):
        t=i/sr; low=.997*low+.003*rng.uniform(-1,1)
        sig=low*3000 + rng.uniform(-1,1)*105
        for start,width,amp in cues:
            dt=t-start
            if 0<=dt<width:
                sig+=rng.uniform(-1,1)*amp*math.exp(-dt*38)*(1-dt/width)
        fade=min(1,t/.5,(duration-t)/.8)
        data.append(round(clamp(sig*fade,-32767,32767)))
    with wave.open(str(path),"wb") as w:
        w.setparams((1,2,sr,0,"NONE","not compressed"))
        w.writeframes(data.tobytes())

def validate(inp,board):
    if inp.get("schemaVersion")!=1 or board.get("schemaVersion")!=1: raise ValueError("unsupported schema")
    if inp.get("episode")!=board.get("episode"): raise ValueError("episode mismatch")
    if inp.get("mode") not in {"initial","fixture","live"}: raise ValueError("invalid mode")
    if inp["episode"]==1 and inp.get("mode")=="initial":
        if inp.get("vote") is not None or any(v is not None for v in inp.get("metrics",{}).values()):
            raise ValueError("initial reel cannot claim verified audience data")
    if (board["width"],board["height"],board["fps"]) != (W,H,FPS):
        raise ValueError("invalid render format")
    if not 20<=board["durationSeconds"]<=35: raise ValueError("invalid duration")
    if len(inp.get("nextChoices",[]))!=2 or len(set(inp["nextChoices"]))!=2 or any(x not in board["choiceLabels"] for x in inp["nextChoices"]):
        raise ValueError("storyboard/choice mismatch")
    end=0
    for shot in board["shots"]:
        if shot["start"]!=end or not shot["end"]>shot["start"]: raise ValueError("non-contiguous shot time")
        end=shot["end"]
    if end!=board["durationSeconds"]: raise ValueError("duration mismatch")
    if not features.check("raqm"): raise RuntimeError("Pillow requires libraqm for proper Persian RTL text")

def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--episode",type=Path,required=True)
    parser.add_argument("--output",type=Path,required=True)
    parser.add_argument("--previews-only",action="store_true")
    args=parser.parse_args()
    ep=args.episode.resolve(); out=args.output.resolve();out.mkdir(parents=True,exist_ok=True)
    inp=load(ep/"input.json");board=load(ep/"storyboard.json");validate(inp,board)
    assets={name:asset(name) for name in set([x["asset"] for x in board["shots"]]+[v["asset"] for v in board["choiceLabels"].values()])}
    prefix=f"episode-{inp['episode']:04d}"
    for i,sec in enumerate([1.5,6.5,13,19,25.5],1):
        get_frame(sec,board,inp,assets).save(out/f"{prefix}-preview-{i:02d}.png")
    cover_path=out/f"{prefix}-cover.jpg";cover(board,inp,assets,cover_path)
    shutil.copyfile(ep/"caption.fa.txt",out/"caption.fa.txt")
    if args.previews_only:
        print(f"Generated five {W}x{H} previews and cover in {out}")
        return
    target=out/f"{prefix}.mp4"
    fd,tmp=tempfile.mkstemp(suffix=".wav",dir=out);os.close(fd);audio=Path(tmp)
    video_temp=out/f".{prefix}.tmp.mp4"
    try:
        foley(audio,board["durationSeconds"])
        cmd=["ffmpeg","-v","error","-y","-f","rawvideo","-pix_fmt","rgb24","-s",f"{W}x{H}","-r",str(FPS),"-i","pipe:0","-i",str(audio),"-c:v","libx264","-preset","veryfast","-crf","20","-threads","3","-pix_fmt","yuv420p","-c:a","aac","-b:a","96k","-ar","48000","-movflags","+faststart","-shortest",str(video_temp)]
        with subprocess.Popen(cmd,stdin=subprocess.PIPE) as proc:
            try:
                for i in range(board["durationSeconds"]*FPS):
                    proc.stdin.write(get_frame(i/FPS,board,inp,assets).tobytes())
                proc.stdin.close()
                if proc.wait()!=0: raise RuntimeError("ffmpeg encoding failed")
            except Exception:
                proc.kill();proc.wait();raise
        probe=json.loads(subprocess.check_output(["ffprobe","-v","error","-show_streams","-show_format","-of","json",str(video_temp)]))
        v=next(x for x in probe["streams"] if x["codec_type"]=="video")
        a=next(x for x in probe["streams"] if x["codec_type"]=="audio")
        if (v["width"],v["height"],v["r_frame_rate"],v["codec_name"],a["codec_name"])!=(W,H,"30/1","h264","aac"):
            raise RuntimeError("ffprobe output failed format verification")
        if abs(float(probe["format"]["duration"])-board["durationSeconds"])>.15: raise RuntimeError("duration verification failed")
        video_temp.replace(target)
        files=[ep/x for x in ["input.json","storyboard.json","cover-spec.json","caption.fa.txt","narration.fa.txt"]]+[ROOT/x for x in assets]+[FONT_DIR/x for x in ["NotoSansArabic-Regular.ttf","NotoSansArabic-Bold.ttf"]]
        manifest={"schemaVersion":1,"episode":inp["episode"],"mode":inp["mode"],"inputs":{str(x.relative_to(ROOT)):digest(x) for x in sorted(files)},"video":{"path":target.name,"sha256":digest(target),"width":W,"height":H,"fps":FPS,"durationSeconds":float(probe["format"]["duration"]),"videoCodec":"h264","audioCodec":"aac"},"audio":"original procedural foley; no narration or music","renderMethod":"camera movement, dynamic particles, and composited choice-card motion; generated still artwork, not full character animation","cover":{"path":cover_path.name,"sha256":digest(cover_path)}}
        (out/"render-result.json").write_text(json.dumps(manifest,ensure_ascii=False,indent=2)+"\n",encoding="utf-8")
        print(f"Verified {target} ({target.stat().st_size} bytes)")
    finally:
        audio.unlink(missing_ok=True);video_temp.unlink(missing_ok=True)

if __name__=="__main__": main()
