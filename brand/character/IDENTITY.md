# Sefr — immutable 3D identity, revision `zero-3d-v1`

Sefr (`صفر`, also called Zero in technical material) is a fictional 24-year-old Iranian young adult, not a reconstruction or likeness of a real person. He begins in a modest apartment in an unnamed fictional Iranian neighborhood. He is warm, curious, resourceful, and occasionally clumsy. His story changes only as declared by the canonical episode inputs and verified interactions. He has no identifiable real account, legal identity, real employment, or real-world political role.

## Canonical source — code, not generated illustration

- `identity.json`: stable human-readable / machine-readable identity and dimensions.
- `../../web/character/zero.mjs`: the authoritative authored 3D model (original parametric geometry, no image textures, no externally hosted models). A Three.js namespace is injected by the browser's scene.
- `../../web/character/export-mesh.mjs`: evaluates the exact same mesh and named poses with the pinned Three.js source; exports deterministic world-space geometry for independent review.
- `../../web/character/render-avatar.py`: optional offline CPU orthographic rasterization of that geometry to a square profile image. This is not a video, screenshot of someone else's art, generated portrait, or second character design. It uses no external service. The browser scene is the primary interactive 3D authoring reference.

Older raster character artwork from a prior technical preview is historical, not the identity reference for current HTML/3D production. Do not mix it into future generated scenes or substitute a new photorealistic face.

## Recognition rules

Preserve the following together: deep dark asymmetrical swept wavy haircut and short sides; amber warm olive-brown skin; dark brown expressive eyes, straight dark brows, rounded nose and approachable smile; slim adult body; open cream jacket with rolled lapels, wooden buttons, two pocket welts, and cuffs; muted teal shirt; tapered dark slate trousers; sand canvas sneakers with dark sole and cream laces. Reproduce his stylized proportions even when camera, location, lighting, or expression varies. The intentionally simplified eyes, hands, shoes and hair volumes are part of the 3D visual language. Don't turn him into a generic photorealistic human or a protected fictional character. Only an explicit canonical event can change clothing or persistent traits.

| Property | Canonical value |
| --- | --- |
| Up / front | +Y / +Z (right-handed Three.js frame) |
| Ground origin | `(0,0,0)` centered between feet |
| Height | 1.83 m, including hair in default pose |
| Head center | `(0,1.57,0.008)` |
| Face dimensions | about 0.308 m wide, 0.380 m tall, 0.274 m deep; tapered jaw |
| Shoulder pivot centers | `(±0.211,1.31,0)` |
| Hip pivot centers | `(±0.084,0.854,0)` |
| Hands | rounded stylized proportions; separate wrist and elbow pivots |
| Skin / hair / eyes | `#B77C56` / `#241D21` / `#492C20` |
| Jacket / shirt | `#F4E6D0` / `#429C99` |
| Trousers / shoes / sole | `#263B40` / `#D8C6A7` / `#51463D` |
| Brand background / zero halo | `#092C35` / `#F0AB58` |

## API and staging contract

```js
import * as THREE from '../vendor/three.module.min.js';
import { createZeroCharacter } from './zero.mjs';
const zero = createZeroCharacter(THREE, {pose:'idle', expression:'neutral'});
scene.add(zero.group);
zero.setPose('wave');
zero.setExpression('happy');
```

Five authored static poses: `idle`, `wave`, `walk`, `think`, `point`. Four expressions: `neutral`, `happy`, `curious`, `concerned`. Each setter resets its corresponding state deterministically, rejects unknown values, and does not change story data. The static poses are controllable reference poses; no automatic animation or speech is claimed. Named pivots allow future independently authored animation when explicitly requested. Do not fake motion or imply that a static mesh demonstrates a finished episode.

Use the viewer's own camera and lighting, without choosing a different face per scene. A head-and-shoulders avatar can use camera near `(0,1.48,3)` aimed at `(0,1.43,0)` with ~20° field of view, or the offline exact same-model render below. Test face and shoulders for Instagram's circular crop. Visual style: restrained petroleum-to-teal backdrop, warm light and golden zero halo; disclosure stays explicit in Persian audience-facing copy. The halo is a brand framing element, not part of his body or the fictional world.

```sh
# Run from repository root; local Node.js, Python, NumPy and Pillow are required.
node --test web/character/zero.test.mjs
python web/character/render-avatar.py /tmp/sefr-avatar.png --size 800 --angle 8 --expression happy
python web/character/render-avatar.py /tmp/sefr-full.png --size 600 --mode full --expression neutral
```

The original Persian vocal reference is a warm, natural conversational voice, quietly humorous and never an impression or clone of a real person. The character source contains no audio generation. Technical references and filenames remain English; all text seen by the audience must be idiomatic Persian.

## Performance geometry

The lab and export bridge select `createZeroCharacter(THREE,{performance:true})`. The unmodified default constructor remains available for v1 comparisons. The identity revision stays zero-3d-v1. The sefr-performance-v2 implementation in web/character/performance.mjs has 103 meshes and 23,588 triangles before scene accessories. Preserve the v1 dimensions and outfit across both.

Sample integer frames at 30 Hz with `actor.seek(25,{action:'idle',expression:'curious',gazeX:.1,cues:[{start:20,end:30,speaker:'sefr',viseme:'A'}]})`. Supply the full ordered cue array on every seek. Action and cues use the same frame origin. See exports actions and phonemes. Non-speaking actors stay at rest. Optional normalized controls include jaw, width, round, blink, cheek, brow, corners, turn and gazeX/Y. Explicit oral overrides are for inspection only. Never apply them over silence in production. Walk travels along local +Z. The grip socket is under joints.arms[1].socket. The isolated grip demonstration does not move the key in the apartment.

For absolute body transitions pass `transition:{from:'point',start:600,end:612}` with `action:'think'`. Both actions use the same timeline and the current mouth cues. Authored camera cuts can occur independently. The walk, pivot, lift and seated exercises in the isolated studio demonstrate movement only. The stool, practice parcel and bench are absent from story views. The practice lift reaches contact at frame 25 and carries the box with the hands. A future canonical pickup needs separate blocking against the actual approved prop.
