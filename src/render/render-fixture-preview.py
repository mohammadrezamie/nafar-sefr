#!/usr/bin/env python3
"""Render clearly labeled concept frames from validated fixture state (not episode output)."""
import argparse,json
from pathlib import Path
from PIL import Image,ImageDraw
from render import ROOT,W,H,GOLD,CREAM,MUTED,INK,GRAD,asset,crop,fa,brand,say,roundbox

def proof(state):
    if state.get("mode")!="fixture" or state.get("episode")!=2:raise ValueError("fixture episode 2 only")
    tr=state["lastTransition"]
    winner=tr["winner"]
    if winner not in ("room","outside"):raise ValueError("unexpected fixture path")
    path="brand/world/apartment-wide.jpg" if winner=="room" else "brand/world/doorway.jpg"
    im=Image.alpha_composite(crop(asset(path)).convert("RGBA"),GRAD).convert("RGB")
    d=ImageDraw.Draw(im,"RGBA")
    roundbox(d,(92,1040,988,1490),36,(7,29,36,236),outline=(240,171,88,150),width=3)
    say(d,(540,1111),"نمای مفهومی مسیر منتخب",37,MUTED)
    say(d,(540,1201),"مرتب‌کردن اتاق" if winner=="room" else "کشف محله",65,GOLD,True)
    say(d,(540,1305),"الف: "+fa(tr["counts"]["room"])+"، ب: "+fa(tr["counts"]["outside"]),41,CREAM,True)
    say(d,(540,1390),"رأی مساوی؛ پیش‌فرض الف" if tr["reason"]=="tie-default" or tr["counts"]["room"]==tr["counts"]["outside"] else "انتخاب با اکثریت رأی",34,MUTED)
    say(d,(540,1450),"این آمار واقعی نیست.",28,CREAM)
    brand(im,2,0,28,"دادهٔ فرضی • نه قسمت منتشرشده",True)
    return im

def main():
    p=argparse.ArgumentParser(description=__doc__);p.add_argument("--state",required=True,type=Path);p.add_argument("--output",required=True,type=Path);args=p.parse_args()
    state=json.loads(args.state.read_text(encoding="utf-8")); args.output.parent.mkdir(parents=True,exist_ok=True)
    proof(state).save(args.output)
    print(args.output)
if __name__=="__main__":main()
