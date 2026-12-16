import * as THREE from 'three';
import { bake } from '../world/kit.js';

/** A static model, merged for speed. */
export function model(build) {
  const g = new THREE.Group();
  build(g);
  return bake(g);
}

/**
 * clear:  [halfWidth, halfDepth] kept free of ordinary buildings (omit on water)
 * onHill: stand on the hill surface at this spot
 * update: (time, night) => void, for moving parts
 */
export function landmark(name, object, x, z, extra = {}) {
  return { name, object, x, z, ...extra };
}
