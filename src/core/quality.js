// Rendering cost settings. Phones get the light tier automatically;
// add ?quality=low or ?quality=high to the URL to force one.
const asked = new URLSearchParams(location.search).get('quality');
const phone = matchMedia('(pointer: coarse)').matches && Math.min(innerWidth, innerHeight) < 820;
const tier = asked === 'low' || asked === 'high' ? asked : phone ? 'low' : 'high';

const TIERS = {
  high: { pixelRatio: 2, antialias: true, shadowMapSize: 4096, softShadows: true, maxLabels: Infinity, particleScale: 1, labelEvery: 1 },
  low: { pixelRatio: 1.5, antialias: false, shadowMapSize: 1024, softShadows: false, maxLabels: 8, particleScale: 0.5, labelEvery: 2 },
};

export const quality = { tier, ...TIERS[tier] };
quality.pixelRatio = Math.min(devicePixelRatio, quality.pixelRatio);
