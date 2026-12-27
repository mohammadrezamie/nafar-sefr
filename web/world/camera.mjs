/** Source-only 9:16 blocking. Each track is sampled independently of playback.
 * Rows are [eye, aim, vertical field of view in degrees], in scene meters.
 * The key insert can cut into room without changing prop positions.
 */
const tracks = {
  opening: [
    [[.38,1.66,2.52],[.15,1.48,.65],35],
    [[.30,1.64,2.24],[.15,1.50,.65],35]
  ],
  room: [
    [[3.3,3.8,9.3],[0,1.14,-.94],47],
    [[2.3,3.4,8.7],[0,1.10,-.94],47]
  ],
  key: [
    [[-1.42,1.55,-.56],[-1.98,.65,-1.45],43],
    [[-1.75,1.50,-.76],[-1.98,.66,-1.45],43]
  ],
  world: [
    [[-.52,1.63,4.58],[.62,1.05,.42],42],
    [[-.24,1.48,4.42],[.69,1.04,.18],42]
  ],
  decision: [
    [[-.49,1.64,4.89],[.62,1.05,.25],40],
    [[-.18,1.60,4.15],[.40,1.05,.58],40]
  ],
  neighborhood: [
    [[2.2,2.68,8.7],[.5,1.28,-.48],48],
    [[1.2,2.30,8.4],[.5,1.25,-.48],48]
  ]
};
export const CAMERA_IDS = Object.freeze(Object.keys(tracks));
export function sampleCamera(id, frame, frameCount) {
  if (!CAMERA_IDS.includes(id)) throw new RangeError('Unknown camera');
  if (!Number.isSafeInteger(frameCount) || !Number.isSafeInteger(frame) ||
      frame < 0 || frame >= frameCount) throw new RangeError('Invalid local frame');
  const [a,b] = tracks[id];
  const t = frame / Math.max(1,frameCount-1);
  const ease = t*t*t*(10 + t*(6*t-15));
  const mix = (x,y) => x + (y-x)*ease;
  const blend = i => a[i].map((x,j)=>mix(x,b[i][j]));
  return {position:blend(0), target:blend(1), fov:mix(a[2],b[2])};
}

// Fixed noon matches the lab. Call once per lighting setup for continuity.
export function applyDaylight(sun, hemi, t=.5) {
  if (!Number.isFinite(t) || t<0 || t>1) throw new RangeError('Invalid daylight phase');
  const daylight = Math.sin(Math.PI*t);
  sun.position.set(-4+12*(t-.5),2+5*daylight,5);
  sun.color.set('#ff9c65').lerp(sun.color.clone().set('#fff0d4'),daylight);
  sun.intensity = 1.25+1.5*daylight;
  hemi.color.set('#97b9dc').lerp(hemi.color.clone().set('#fff0ce'),daylight);
  hemi.intensity = 1.25+daylight;
}
