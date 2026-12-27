# Supporting character reference pack — planned only

`supporting.json` is the canonical identity table for two original fictional Iranian adults. Neither character is in the accepted episode-one scene. The model and voice slots are planning references for controlled introduction only after canonical story approval, not current-world occupants or real people.

## Mina — `mina-3d-v1`

Mina (`مینا`) is an observant, practical and friendly neighbor, 31, 1.65 m. She has warm copper-brown skin, an oval face, dark chestnut low bun with center part, plum cardigan, warm ivory top, charcoal trousers, and dark brown flats. Her silhouette is slimmer and shorter than Sefr's, with a different head shape, hair volumes, garment, and proportions. Her voice slot is `mina.fa.v1`: clear mid-high conversational warmth, practical wit and gentle rising questions. Never swap in Sefr's voice.

## Farhad — `farhad-3d-v1`

Farhad (`فرهاد`) is a patient, welcoming and thoughtful fictional bookshop owner, 53, 1.76 m. His broad square-rounded face, light olive skin, cropped salt-and-pepper hairstyle, short gray beard, round bronze glasses, sage jacket, ochre shirt and umber shoes are stable identifying features. His broader silhouette and distinct proportions make him recognizable even in long shots. His voice slot is `farhad.fa.v1`: a calm low register, lightly grainy warmth and measured pauses. Do not caricature age or accent.

## API

```js
import * as THREE from '../vendor/three.module.min.js';
import { createSupportingCharacter } from './supporting.mjs';
// Future, canon-approved scene only. This example does not populate episode one.
const neighbor = createSupportingCharacter(THREE, 'mina', {pose:'idle', expression:'happy'});
scene.add(neighbor.group);
neighbor.setPose('wave');
```

Both models use deterministic modular authored Three.js geometry, no image textures, no billboard portraits, no external character files. Ground origin and axes match Sefr (`+Y` up, `+Z` front). Each exact declared height is normalized in its authored default pose. Supported static pose references: `idle`, `wave`, `think`; expressions: `neutral`, `happy`, `curious`. These are scene-control building blocks, not finished animation or generated episode media. Their models share visual grammar with Sefr, not identity geometry. Preserve each identity's individual age, proportions, hair, outfit and voice until a canonical event specifically changes a persistent trait.

Voice assignments live in `../voice/voices.json`; `../voice/VOICE_BIBLE.md` documents the original Iranian-Persian casting and validation procedure. These are unassigned slots pending actual provider audition; there is no generated audio or claimed provider voice lock.
