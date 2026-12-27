#!/usr/bin/env python3
"""CPU orthographic rasterization of the exact Three.js character geometry.

No illustration generator, texture, browser session, paid service or external media.
Dependencies: local Node.js, NumPy and Pillow. Use the normal WebGL viewer where available.
"""
from __future__ import annotations
import argparse
import json
from pathlib import Path
import subprocess
import numpy as np
from PIL import Image


def normalize(x):
    return x / np.maximum(1e-12, np.linalg.norm(x, axis=-1, keepdims=True))


def draw(geometry, size, mode, angle):
    # Portrait framing from the same head, with a warm key and petroleum backdrop.
    radians=np.deg2rad(angle)
    center=np.array([0,1.52 if mode=='avatar' else .94,0.0])
    camera=center+np.array([np.sin(radians)*3.0,.085 if mode=='avatar' else .46,np.cos(radians)*3.0])
    forward=normalize(center-camera);right=normalize(np.cross(forward,[0,1,0]));up=np.cross(right,forward)
    world_h=.80 if mode=='avatar' else 2.12
    scale=size/world_h
    zbuf=np.full((size,size),np.inf,dtype=np.float32)
    yy,xx=np.mgrid[0:size,0:size];radius=np.sqrt(((xx-size*.5)/size)**2+((yy-size*.44)/size)**2)
    gradient=np.clip(1-radius*1.35,0,1)
    image=np.zeros((size,size,3),float)
    for i,(base,lit) in enumerate(zip((9,44,53),(41,86,84))):image[:,:,i]=base+(lit-base)*gradient
    if mode=='avatar':
        # Golden zero-shaped halo, derived from the canonical brand palette.
        halo_radius=np.sqrt(((xx-size*.50)/size)**2+((yy-size*.43)/size)**2)
        halo=np.exp(-((halo_radius-.355)/.0038)**2)*.80+np.exp(-((halo_radius-.355)/.014)**2)*.11
        halo=np.clip(halo,0,1)
        image=image*(1-halo[:,:,None])+np.array([240,171,88])*halo[:,:,None]
    key=normalize(np.array([-.65,.80,1.2]));fill=normalize(np.array([.6,.18,.9]));rim=normalize(np.array([.45,.65,-1.]))
    for mesh in geometry['meshes']:
        v=np.asarray(mesh['positions']).reshape((-1,3));n=normalize(np.asarray(mesh['normals']).reshape((-1,3)))
        relative=v-center;screen=np.column_stack(((relative@right)*scale+size*.5,-(relative@up)*scale+size*.5,(v-camera)@forward))
        c=np.array([int(mesh['color'][i:i+2],16)/255 for i in [0,2,4]])
        # Smooth barycentric interpolation of vertex lighting in linear-ish RGB.
        intensity=.58+.41*np.maximum(n@key,0)+.16*np.maximum(n@fill,0)+.14*np.maximum(n@rim,0)
        colors=np.clip(c[None,:]*intensity[:,None]*255,0,255)
        for face in np.asarray(mesh['indices']).reshape((-1,3)):
            tri=screen[face];mi=np.maximum(np.floor(tri[:,:2].min(axis=0)).astype(int),0);ma=np.minimum(np.ceil(tri[:,:2].max(axis=0)).astype(int),size-1)
            if np.any(ma<mi):continue
            x1,y1=mi;x2,y2=ma
            a,b,d=tri;denom=(b[1]-d[1])*(a[0]-d[0])+(d[0]-b[0])*(a[1]-d[1])
            if abs(denom)<1e-9:continue
            py,px=np.mgrid[y1:y2+1,x1:x2+1];px=px+.5;py=py+.5
            u=((b[1]-d[1])*(px-d[0])+(d[0]-b[0])*(py-d[1]))/denom
            w=((d[1]-a[1])*(px-d[0])+(a[0]-d[0])*(py-d[1]))/denom;t=1-u-w
            depth=u*a[2]+w*b[2]+t*d[2];zb=zbuf[y1:y2+1,x1:x2+1]
            mask=(u>=0)&(w>=0)&(t>=0)&(depth<zb)
            if not np.any(mask):continue
            zb[mask]=depth[mask];rgb=image[y1:y2+1,x1:x2+1]
            rgb[mask]=(u[mask,None]*colors[face[0]]+w[mask,None]*colors[face[1]]+t[mask,None]*colors[face[2]])
    return Image.fromarray(np.uint8(np.clip(image,0,255)),'RGB')


def main():
    parser=argparse.ArgumentParser(description=__doc__);parser.add_argument('output',type=Path);parser.add_argument('--size',type=int,default=800);parser.add_argument('--mode',choices=['avatar','full'],default='avatar');parser.add_argument('--angle',type=float,default=10);parser.add_argument('--pose',default='idle');parser.add_argument('--expression',default='happy');args=parser.parse_args()
    if not 128<=args.size<=1800:parser.error('size must be in [128,1800]')
    data=json.loads(subprocess.check_output(['node',str(Path(__file__).with_name('export-mesh.mjs')),args.pose,args.expression]))
    args.output.parent.mkdir(parents=True,exist_ok=True)
    draw(data,args.size*2,args.mode,args.angle).resize((args.size,args.size),Image.Resampling.LANCZOS).save(args.output)


if __name__=='__main__':main()
