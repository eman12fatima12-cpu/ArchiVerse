import * as THREE from 'three';

export interface ProceduralTexturePack {
  windowDay: THREE.CanvasTexture;
  windowNight: THREE.CanvasTexture;
  windowCyberNight: THREE.CanvasTexture;
  lampBeamGlow: THREE.CanvasTexture;
  lampBeamCone: THREE.CanvasTexture;
  holoBillboardA: THREE.CanvasTexture;
  holoBillboardB: THREE.CanvasTexture;
  holoBillboardC: THREE.CanvasTexture;
  brickStone: THREE.CanvasTexture;
  asphalt: THREE.CanvasTexture;
  grassGround: THREE.CanvasTexture;
  sandGround: THREE.CanvasTexture;
  waterRipple: THREE.CanvasTexture;
  contactShadow: THREE.CanvasTexture;
  softParticle: THREE.CanvasTexture;
  rainSplash: THREE.CanvasTexture;
  snowflake: THREE.CanvasTexture;
  rainDroplet: THREE.CanvasTexture;
  dispose: () => void;
}

function makeCanvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;
  return [canvas, ctx];
}

function makeHoloTexture(
  title: string,
  subtitle: string,
  primaryHex: string,
  secondaryHex: string,
  aniso: number,
  compact: boolean,
): THREE.CanvasTexture {
  const w = compact ? 256 : 512;
  const h = compact ? 128 : 256;
  const [canvas, ctx] = makeCanvas(w, h);
  const s = w / 512;

  ctx.clearRect(0, 0, w, h);

  // Sleek dark architectural glass display backing
  ctx.fillStyle = 'rgba(7, 17, 36, 0.86)';
  ctx.fillRect(10 * s, 14 * s, w - 20 * s, h - 28 * s);

  // Clean slim top & bottom neon accent trim
  const barGrad = ctx.createLinearGradient(0, 0, w, 0);
  barGrad.addColorStop(0, primaryHex);
  barGrad.addColorStop(0.5, '#e0f2fe');
  barGrad.addColorStop(1, secondaryHex);
  ctx.fillStyle = barGrad;
  ctx.fillRect(10 * s, 14 * s, w - 20 * s, 5 * s);
  ctx.fillRect(10 * s, h - 19 * s, w - 20 * s, 5 * s);

  ctx.strokeStyle = 'rgba(125, 211, 252, 0.55)';
  ctx.lineWidth = Math.max(1.5, 2.5 * s);
  ctx.strokeRect(10 * s, 14 * s, w - 20 * s, h - 28 * s);

  // Minimalist geometric crest icon
  const cx = 78 * s;
  const cy = h * 0.5;
  ctx.strokeStyle = primaryHex;
  ctx.lineWidth = Math.max(2, 4 * s);
  ctx.beginPath();
  ctx.arc(cx, cy, 32 * s, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = secondaryHex;
  ctx.beginPath();
  ctx.arc(cx, cy, 10 * s, 0, Math.PI * 2);
  ctx.fill();

  // Crisp readable display typography
  ctx.fillStyle = '#f8fafc';
  ctx.shadowColor = primaryHex;
  ctx.shadowBlur = 8 * s;
  ctx.font = `800 ${Math.round(42 * s)}px system-ui, -apple-system, sans-serif`;
  ctx.fillText(title, 136 * s, 118 * s);

  ctx.shadowBlur = 0;
  ctx.fillStyle = primaryHex;
  ctx.font = `700 ${Math.round(22 * s)}px system-ui, -apple-system, sans-serif`;
  ctx.fillText(subtitle, 138 * s, 158 * s);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = aniso;
  return tex;
}

export function createProceduralTextures(
  maxAnisotropy: number,
  compact = false,
): ProceduralTexturePack {
  const aniso = compact ? Math.min(2, maxAnisotropy) : Math.min(4, maxAnisotropy);
  // 1. Realistic Architectural Curtain Wall / Mullion Window Texture (Day)
  const [winDayCanvas, winDayCtx] = makeCanvas(256, 256);
  winDayCtx.fillStyle = '#334155';
  winDayCtx.fillRect(0, 0, 256, 256);
  for (let row = 0; row < 8; row += 1) {
    for (let col = 0; col < 8; col += 1) {
      const lit = (row * 7 + col * 3) % 7 === 0;
      const grad = winDayCtx.createLinearGradient(col * 32, row * 32, col * 32 + 24, row * 32 + 24);
      if (lit) {
        grad.addColorStop(0, '#fde68a');
        grad.addColorStop(1, '#d97706');
      } else {
        grad.addColorStop(0, '#bae6fd');
        grad.addColorStop(0.55, '#6495b8');
        grad.addColorStop(1, '#2d4a66');
      }
      winDayCtx.fillStyle = grad;
      winDayCtx.fillRect(col * 32 + 4, row * 32 + 5, 24, 22);
      winDayCtx.strokeStyle = '#1e293b';
      winDayCtx.lineWidth = 2;
      winDayCtx.strokeRect(col * 32 + 4, row * 32 + 5, 24, 22);
    }
  }
  const windowDay = new THREE.CanvasTexture(winDayCanvas);
  windowDay.colorSpace = THREE.SRGBColorSpace;
  windowDay.wrapS = THREE.RepeatWrapping;
  windowDay.wrapT = THREE.RepeatWrapping;
  windowDay.repeat.set(2, 2);
  windowDay.anisotropy = aniso;

  // 2. Realistic Warm-Lit Night Window Texture (16x16 crisp architectural grid)
  const [winNightCanvas, winNightCtx] = makeCanvas(256, 256);
  winNightCtx.fillStyle = '#0c1322';
  winNightCtx.fillRect(0, 0, 256, 256);
  for (let row = 0; row < 16; row += 1) {
    for (let col = 0; col < 16; col += 1) {
      const seed = (row * 17 + col * 31 + row * col * 3) % 13;
      if (seed < 2) winNightCtx.fillStyle = '#7dd3fc';
      else if (seed < 5) winNightCtx.fillStyle = '#fbbf24';
      else if (seed === 5) winNightCtx.fillStyle = '#fde68a';
      else winNightCtx.fillStyle = '#141e33';
      winNightCtx.fillRect(col * 16 + 3, row * 16 + 3, 10, 9);
    }
  }
  const windowNight = new THREE.CanvasTexture(winNightCanvas);
  windowNight.colorSpace = THREE.SRGBColorSpace;
  windowNight.wrapS = THREE.RepeatWrapping;
  windowNight.wrapT = THREE.RepeatWrapping;
  windowNight.repeat.set(2, 2);
  windowNight.anisotropy = aniso;

  // 2B. Sleek Architectural Cyber Night Window Grid (Cohesive sky-blue, ice-white & warm gold office windows)
  const [winCyberCanvas, winCyberCtx] = makeCanvas(256, 256);
  winCyberCtx.fillStyle = '#0a1222';
  winCyberCtx.fillRect(0, 0, 256, 256);
  for (let row = 0; row < 16; row += 1) {
    const isBand = row === 4 || row === 12;
    for (let col = 0; col < 16; col += 1) {
      const seed = (row * 19 + col * 29 + row * col * 7) % 15;
      if (isBand) {
        winCyberCtx.fillStyle = '#38bdf8';
        winCyberCtx.fillRect(col * 16 + 1, row * 16 + 5, 14, 4);
        continue;
      }
      if (seed < 3) {
        winCyberCtx.fillStyle = '#7dd3fc'; // Cool interior office blue
      } else if (seed < 5) {
        winCyberCtx.fillStyle = '#e0f2fe'; // Crisp bright suite
      } else if (seed === 5) {
        winCyberCtx.fillStyle = '#fde68a'; // Warm golden accent window
      } else {
        winCyberCtx.fillStyle = '#132038'; // Deep slate glass pane
      }
      winCyberCtx.fillRect(col * 16 + 2, row * 16 + 3, 12, 9);
    }
  }
  const windowCyberNight = new THREE.CanvasTexture(winCyberCanvas);
  windowCyberNight.colorSpace = THREE.SRGBColorSpace;
  windowCyberNight.wrapS = THREE.RepeatWrapping;
  windowCyberNight.wrapT = THREE.RepeatWrapping;
  windowCyberNight.repeat.set(2, 2);
  windowCyberNight.anisotropy = aniso;

  // 2C. Soft Radial Street Lamp Light Pool Texture
  const [lampCanvas, lampCtx] = makeCanvas(128, 128);
  const lampGrad = lampCtx.createRadialGradient(64, 64, 2, 64, 64, 62);
  lampGrad.addColorStop(0, 'rgba(255, 255, 255, 0.72)');
  lampGrad.addColorStop(0.4, 'rgba(255, 255, 255, 0.25)');
  lampGrad.addColorStop(0.75, 'rgba(255, 255, 255, 0.06)');
  lampGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
  lampCtx.fillStyle = lampGrad;
  lampCtx.fillRect(0, 0, 128, 128);
  const lampBeamGlow = new THREE.CanvasTexture(lampCanvas);

  // 2D. Subtle Glow Cone Texture (unused for harsh triangles; kept clean for pack compatibility)
  const [coneCanvas, coneCtx] = makeCanvas(64, 128);
  const coneGrad = coneCtx.createLinearGradient(0, 0, 0, 128);
  coneGrad.addColorStop(0, 'rgba(255, 255, 255, 0.35)');
  coneGrad.addColorStop(0.5, 'rgba(255, 255, 255, 0.1)');
  coneGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
  coneCtx.fillStyle = coneGrad;
  coneCtx.fillRect(0, 0, 64, 128);
  const lampBeamCone = new THREE.CanvasTexture(coneCanvas);

  // 2E. Sleek Illuminated Architectural Signage for New Era Cities
  const holoBillboardA = makeHoloTexture(
    'NEO AETHER',
    'QUANTUM TOWER',
    '#38bdf8',
    '#7dd3fc',
    aniso,
    compact,
  );
  const holoBillboardB = makeHoloTexture(
    'AETHER MALL',
    'NIGHT PLAZA',
    '#38bdf8',
    '#fbbf24',
    aniso,
    compact,
  );
  const holoBillboardC = makeHoloTexture(
    'MAGLEV BAY',
    'HYPERLOOP',
    '#38bdf8',
    '#34d399',
    aniso,
    compact,
  );

  // 3. Crisp Bright Natural Limestone / Masonry Texture
  const [brickCanvas, brickCtx] = makeCanvas(256, 256);
  brickCtx.fillStyle = '#ebe5dc';
  brickCtx.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 16) {
    const offset = (y / 16) % 2 === 0 ? 0 : 16;
    for (let x = -16; x < 256; x += 32) {
      const shade = 224 + ((x * 7 + y * 11) % 22);
      brickCtx.fillStyle = `rgb(${shade}, ${shade - 4}, ${shade - 9})`;
      brickCtx.fillRect(x + offset + 1, y + 1, 30, 14);
      brickCtx.fillStyle = 'rgba(0,0,0,0.06)';
      brickCtx.fillRect(x + offset + 1, y + 13, 30, 2);
      brickCtx.fillStyle = 'rgba(255,255,255,0.16)';
      brickCtx.fillRect(x + offset + 1, y + 1, 30, 1);
    }
  }
  const brickStone = new THREE.CanvasTexture(brickCanvas);
  brickStone.colorSpace = THREE.SRGBColorSpace;
  brickStone.wrapS = THREE.RepeatWrapping;
  brickStone.wrapT = THREE.RepeatWrapping;
  brickStone.anisotropy = aniso;

  // 4. Fine Asphalt / Cobblestone Road Texture
  const [roadCanvas, roadCtx] = makeCanvas(256, 256);
  roadCtx.fillStyle = '#333d4b';
  roadCtx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 950; i += 1) {
    const rx = (i * 73) % 256;
    const ry = (i * 137) % 256;
    roadCtx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.12)';
    roadCtx.fillRect(rx, ry, 2, 2);
  }
  const asphalt = new THREE.CanvasTexture(roadCanvas);
  asphalt.colorSpace = THREE.SRGBColorSpace;
  asphalt.anisotropy = aniso;

  // 5. Realistic Natural Turf, Soil & Meadow Ground Texture (256px on mobile, 512px on desktop)
  const grassSize = compact ? 256 : 512;
  const grassSamples = compact ? 1600 : 4200;
  const [grassCanvas, grassCtx] = makeCanvas(grassSize, grassSize);
  grassCtx.fillStyle = '#e8ebe3';
  grassCtx.fillRect(0, 0, grassSize, grassSize);
  for (let i = 0; i < grassSamples; i += 1) {
    const gx = (i * 97) % grassSize;
    const gy = (i * 193) % grassSize;
    const mod = i % 5;
    if (mod === 0) grassCtx.fillStyle = 'rgba(85, 110, 62, 0.14)';
    else if (mod === 1) grassCtx.fillStyle = 'rgba(115, 130, 82, 0.12)';
    else if (mod === 2) grassCtx.fillStyle = 'rgba(60, 78, 44, 0.11)';
    else if (mod === 3) grassCtx.fillStyle = 'rgba(130, 118, 86, 0.08)';
    else grassCtx.fillStyle = 'rgba(255, 255, 255, 0.07)';
    grassCtx.fillRect(gx, gy, mod === 3 ? 5 : 3, mod === 1 ? 4 : 3);
  }
  const grassGround = new THREE.CanvasTexture(grassCanvas);
  grassGround.colorSpace = THREE.SRGBColorSpace;
  grassGround.wrapS = THREE.RepeatWrapping;
  grassGround.wrapT = THREE.RepeatWrapping;
  grassGround.repeat.set(14, 14);
  grassGround.anisotropy = aniso;

  // 6. Natural Coastal Sand & Pebbles Texture
  const [sandCanvas, sandCtx] = makeCanvas(256, 256);
  sandCtx.fillStyle = '#dfcaa0';
  sandCtx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 1200; i += 1) {
    const sx = (i * 67) % 256;
    const sy = (i * 149) % 256;
    sandCtx.fillStyle = i % 3 === 0 ? 'rgba(255,248,232,0.18)' : 'rgba(130,96,58,0.14)';
    sandCtx.fillRect(sx, sy, 2, 2);
  }
  const sandGround = new THREE.CanvasTexture(sandCanvas);
  sandGround.colorSpace = THREE.SRGBColorSpace;
  sandGround.wrapS = THREE.RepeatWrapping;
  sandGround.wrapT = THREE.RepeatWrapping;
  sandGround.repeat.set(14, 14);
  sandGround.anisotropy = aniso;

  // 7. Realistic Ocean Wave Specular Texture
  const waterSize = compact ? 256 : 512;
  const [waterCanvas, waterCtx] = makeCanvas(waterSize, waterSize);
  waterCtx.fillStyle = '#d4e2ea';
  waterCtx.fillRect(0, 0, waterSize, waterSize);
  waterCtx.strokeStyle = 'rgba(255, 255, 255, 0.18)';
  waterCtx.lineWidth = 1.5;
  for (let y = 12; y < waterSize; y += 20) {
    waterCtx.beginPath();
    for (let x = 0; x <= waterSize; x += 16) {
      const wy = y + Math.sin((x / waterSize) * Math.PI * 6 + y) * 3.5;
      if (x === 0) waterCtx.moveTo(x, wy);
      else waterCtx.lineTo(x, wy);
    }
    waterCtx.stroke();
  }
  const waterRipple = new THREE.CanvasTexture(waterCanvas);
  waterRipple.colorSpace = THREE.SRGBColorSpace;
  waterRipple.wrapS = THREE.RepeatWrapping;
  waterRipple.wrapT = THREE.RepeatWrapping;
  waterRipple.repeat.set(18, 18);
  waterRipple.anisotropy = aniso;

  // 8. Soft Ground Contact Shadow Texture
  const [shadowCanvas, shadowCtx] = makeCanvas(128, 128);
  const grad = shadowCtx.createRadialGradient(64, 64, 12, 64, 64, 62);
  grad.addColorStop(0, 'rgba(0,0,0,0.46)');
  grad.addColorStop(0.6, 'rgba(0,0,0,0.18)');
  grad.addColorStop(1, 'rgba(0,0,0,0)');
  shadowCtx.fillStyle = grad;
  shadowCtx.fillRect(0, 0, 128, 128);
  const contactShadow = new THREE.CanvasTexture(shadowCanvas);

  // 9. Soft Radial Particle Texture (Snowflakes, Mist & Fireflies)
  const [partCanvas, partCtx] = makeCanvas(64, 64);
  const partGrad = partCtx.createRadialGradient(32, 32, 1, 32, 32, 30);
  partGrad.addColorStop(0, 'rgba(255, 255, 255, 1)');
  partGrad.addColorStop(0.35, 'rgba(255, 255, 255, 0.72)');
  partGrad.addColorStop(0.75, 'rgba(255, 255, 255, 0.2)');
  partGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
  partCtx.fillStyle = partGrad;
  partCtx.fillRect(0, 0, 64, 64);
  const softParticle = new THREE.CanvasTexture(partCanvas);

  // 10. Crisp Raindrop Ground Splash Ring Texture
  const [splashCanvas, splashCtx] = makeCanvas(64, 64);
  const splashGrad = splashCtx.createRadialGradient(32, 32, 8, 32, 32, 29);
  splashGrad.addColorStop(0, 'rgba(255, 255, 255, 0)');
  splashGrad.addColorStop(0.55, 'rgba(255, 255, 255, 0.08)');
  splashGrad.addColorStop(0.78, 'rgba(255, 255, 255, 0.75)');
  splashGrad.addColorStop(0.92, 'rgba(255, 255, 255, 0.22)');
  splashGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
  splashCtx.fillStyle = splashGrad;
  splashCtx.fillRect(0, 0, 64, 64);
  const rainSplash = new THREE.CanvasTexture(splashCanvas);

  // 11. Crisp 6-Point Crystalline Snowflake Texture
  const [snowCanvas, snowCtx] = makeCanvas(64, 64);
  snowCtx.clearRect(0, 0, 64, 64);
  const snowGlow = snowCtx.createRadialGradient(32, 32, 1, 32, 32, 24);
  snowGlow.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
  snowGlow.addColorStop(0.35, 'rgba(235, 246, 255, 0.45)');
  snowGlow.addColorStop(1, 'rgba(255, 255, 255, 0)');
  snowCtx.fillStyle = snowGlow;
  snowCtx.fillRect(0, 0, 64, 64);
  snowCtx.save();
  snowCtx.translate(32, 32);
  snowCtx.strokeStyle = 'rgba(255, 255, 255, 0.95)';
  snowCtx.lineCap = 'round';
  for (let arm = 0; arm < 6; arm += 1) {
    snowCtx.save();
    snowCtx.rotate((arm * Math.PI) / 3);
    snowCtx.lineWidth = 2.4;
    snowCtx.beginPath();
    snowCtx.moveTo(0, 0);
    snowCtx.lineTo(0, -24);
    snowCtx.stroke();
    snowCtx.lineWidth = 1.6;
    snowCtx.beginPath();
    snowCtx.moveTo(0, -10);
    snowCtx.lineTo(-5.5, -15);
    snowCtx.moveTo(0, -10);
    snowCtx.lineTo(5.5, -15);
    snowCtx.moveTo(0, -17);
    snowCtx.lineTo(-4.5, -21.5);
    snowCtx.moveTo(0, -17);
    snowCtx.lineTo(4.5, -21.5);
    snowCtx.stroke();
    snowCtx.restore();
  }
  snowCtx.restore();
  const snowflake = new THREE.CanvasTexture(snowCanvas);
  snowflake.colorSpace = THREE.SRGBColorSpace;

  // 12. Glistening Teardrop Rain Droplet Sprite Texture
  const [dropCanvas, dropCtx] = makeCanvas(32, 64);
  dropCtx.clearRect(0, 0, 32, 64);
  const dropGrad = dropCtx.createLinearGradient(16, 4, 16, 58);
  dropGrad.addColorStop(0, 'rgba(224, 242, 254, 0)');
  dropGrad.addColorStop(0.45, 'rgba(186, 230, 253, 0.45)');
  dropGrad.addColorStop(0.84, 'rgba(240, 249, 255, 0.95)');
  dropGrad.addColorStop(1, 'rgba(255, 255, 255, 0.25)');
  dropCtx.fillStyle = dropGrad;
  dropCtx.beginPath();
  dropCtx.moveTo(16, 4);
  dropCtx.quadraticCurveTo(22, 38, 16, 56);
  dropCtx.quadraticCurveTo(10, 38, 16, 4);
  dropCtx.fill();
  const rainDroplet = new THREE.CanvasTexture(dropCanvas);
  rainDroplet.colorSpace = THREE.SRGBColorSpace;

  return {
    windowDay,
    windowNight,
    windowCyberNight,
    lampBeamGlow,
    lampBeamCone,
    holoBillboardA,
    holoBillboardB,
    holoBillboardC,
    brickStone,
    asphalt,
    grassGround,
    sandGround,
    waterRipple,
    contactShadow,
    softParticle,
    rainSplash,
    snowflake,
    rainDroplet,
    dispose: () => {
      windowDay.dispose();
      windowNight.dispose();
      windowCyberNight.dispose();
      lampBeamGlow.dispose();
      lampBeamCone.dispose();
      holoBillboardA.dispose();
      holoBillboardB.dispose();
      holoBillboardC.dispose();
      brickStone.dispose();
      asphalt.dispose();
      grassGround.dispose();
      sandGround.dispose();
      waterRipple.dispose();
      contactShadow.dispose();
      softParticle.dispose();
      rainSplash.dispose();
      snowflake.dispose();
      rainDroplet.dispose();
    },
  };
}
