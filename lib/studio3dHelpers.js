import * as THREE from 'three';

export const STORYBOOK_PALETTE = {
  cream: '#F5EFE5',
  sage: '#879782',
  sageLight: '#C7D1BD',
  sageDark: '#52664F',
  dustyRose: '#D6A0A8',
  beige: '#E8D6C5',
  charcoal: '#343B34',
  terracotta: '#D6A0A8',
  terracottaLight: '#E8C5CF',
  outline: '#343B34',
  wood: '#E8D6C5',
  woodGrain: '#C9B199',
  blush: '#D6A0A8',
};

export function addEdgesOutline(
  mesh,
  { color = STORYBOOK_PALETTE.outline, threshold = 24, opacity = 0.78 } = {}
) {
  const edges = new THREE.EdgesGeometry(mesh.geometry, threshold);
  const lineMat = new THREE.LineBasicMaterial({
    color,
    transparent: opacity < 1,
    opacity,
  });
  const line = new THREE.LineSegments(edges, lineMat);
  line.userData.isOutline = true;
  line.raycast = () => {};
  mesh.add(line);
  return line;
}

export function addHullOutline(
  mesh,
  { thickness = 0.015, color = STORYBOOK_PALETTE.outline, opacity = 0.82 } = {}
) {
  const outlineGeo = mesh.geometry.clone();
  const pos = outlineGeo.attributes.position;
  const norm = outlineGeo.attributes.normal;

  if (pos && norm) {
    const avgNormals = new Map();
    const tmp = new THREE.Vector3();

    for (let i = 0; i < pos.count; i += 1) {
      const key = `${pos.getX(i).toFixed(4)},${pos.getY(i).toFixed(4)},${pos.getZ(i).toFixed(4)}`;
      let acc = avgNormals.get(key);
      if (!acc) {
        acc = new THREE.Vector3();
        avgNormals.set(key, acc);
      }
      tmp.fromBufferAttribute(norm, i);
      acc.add(tmp);
    }

    for (let i = 0; i < pos.count; i += 1) {
      const key = `${pos.getX(i).toFixed(4)},${pos.getY(i).toFixed(4)},${pos.getZ(i).toFixed(4)}`;
      const dir = avgNormals.get(key).clone().normalize();
      pos.setXYZ(
        i,
        pos.getX(i) + dir.x * thickness,
        pos.getY(i) + dir.y * thickness,
        pos.getZ(i) + dir.z * thickness
      );
    }
    pos.needsUpdate = true;
  }

  const outlineMat = new THREE.MeshBasicMaterial({
    color,
    side: THREE.BackSide,
    transparent: opacity < 1,
    opacity,
    depthWrite: true,
  });
  const outlineMesh = new THREE.Mesh(outlineGeo, outlineMat);
  outlineMesh.userData.isOutline = true;
  outlineMesh.raycast = () => {};
  mesh.add(outlineMesh);
  return outlineMesh;
}

export function createWoodTexture(
  baseHex = STORYBOOK_PALETTE.wood,
  grainHex = STORYBOOK_PALETTE.woodGrain
) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 512, 512);

  ctx.strokeStyle = grainHex;
  for (let i = 0; i < 65; i += 1) {
    ctx.globalAlpha = 0.08 + (i % 4) * 0.025;
    ctx.lineWidth = 1.5 + (i % 2);
    ctx.beginPath();
    const y = (i / 65) * 512;
    ctx.moveTo(0, y);
    ctx.bezierCurveTo(170, y + ((i % 2) * 6 - 3), 340, y - ((i % 3) * 5 - 2), 512, y);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

export function createPastelTileTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#F5F0E7';
  ctx.fillRect(0, 0, 512, 512);

  const cell = 128;
  for (let gx = 0; gx < 4; gx += 1) {
    for (let gy = 0; gy < 4; gy += 1) {
      const x = gx * cell;
      const y = gy * cell;
      const isAlt = (gx + gy) % 2 === 0;

      ctx.strokeStyle = isAlt ? 'rgba(169, 185, 159, 0.38)' : 'rgba(223, 165, 181, 0.32)';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(x + cell / 2, y + cell / 2, cell * 0.31, 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = isAlt ? 'rgba(169, 185, 159, 0.16)' : 'rgba(223, 165, 181, 0.15)';
      ctx.beginPath();
      ctx.arc(x + cell / 2, y + cell / 2, cell * 0.12, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  ctx.strokeStyle = '#E5DACB';
  ctx.lineWidth = 2.5;
  for (let i = 0; i <= 512; i += cell) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, 512);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(0, i);
    ctx.lineTo(512, i);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(6, 5);
  return tex;
}

export function createSidewalkTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#F3ECE0';
  ctx.fillRect(0, 0, 512, 512);

  const cell = 128;
  for (let gx = 0; gx < 4; gx += 1) {
    for (let gy = 0; gy < 4; gy += 1) {
      if ((gx + gy) % 2 === 0) {
        ctx.fillStyle = '#EFE6D8';
        ctx.fillRect(gx * cell, gy * cell, cell, cell);
      }
    }
  }

  ctx.strokeStyle = '#D5C7B6';
  ctx.lineWidth = 3;
  for (let x = 0; x <= 512; x += cell) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 512);
    ctx.stroke();
  }
  for (let y = 0; y <= 512; y += cell) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(512, y);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(8, 3);
  return tex;
}

export function createAwningStripeTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  const stripes = 12;
  const w = canvas.width / stripes;
  for (let i = 0; i < stripes; i += 1) {
    ctx.fillStyle = i % 2 === 0 ? '#A9B99F' : '#F5F0E7';
    ctx.fillRect(i * w, 0, w + 1, canvas.height);

    ctx.fillStyle = 'rgba(55, 59, 53, 0.12)';
    ctx.fillRect(i * w, 0, 2, canvas.height);
  }

  ctx.fillStyle = '#64765F';
  ctx.fillRect(0, canvas.height - 10, canvas.width, 5);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

export function createSignTexture({
  title,
  subtitle = '',
  bgColor = '#E7C79E',
  borderColor = '#4A3525',
  titleColor = '#4A3525',
  subtitleColor = '#6B4F3B',
  lines = null,
  width = 768,
  height = 256,
  slats = false,
  titleSize = 68,
  subtitleSize = 28,
}) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = bgColor;
  ctx.fillRect(0, 0, width, height);

  if (slats) {
    ctx.strokeStyle = 'rgba(74, 53, 37, 0.16)';
    ctx.lineWidth = 3;
    for (let y = height / 6; y < height; y += height / 6) {
      ctx.beginPath();
      ctx.moveTo(18, y);
      ctx.lineTo(width - 18, y);
      ctx.stroke();
    }
  }

  ctx.strokeStyle = borderColor;
  ctx.lineWidth = 10;
  ctx.strokeRect(8, 8, width - 16, height - 16);

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  if (Array.isArray(lines) && lines.length > 0) {
    ctx.fillStyle = titleColor;
    ctx.font = `700 ${titleSize}px "Plus Jakarta Sans", system-ui, sans-serif`;
    const gap = height / (lines.length + 1);
    lines.forEach((line, idx) => {
      ctx.fillText(line, width / 2, gap * (idx + 1));
    });
  } else if (subtitle) {
    ctx.fillStyle = titleColor;
    ctx.font = `800 ${titleSize}px "Plus Jakarta Sans", system-ui, sans-serif`;
    ctx.fillText(title, width / 2, height * 0.4);

    ctx.fillStyle = subtitleColor;
    ctx.font = `700 ${subtitleSize}px "Plus Jakarta Sans", system-ui, sans-serif`;
    ctx.fillText(subtitle, width / 2, height * 0.72);
  } else {
    ctx.fillStyle = titleColor;
    ctx.font = `800 ${titleSize}px "Plus Jakarta Sans", system-ui, sans-serif`;
    ctx.fillText(title, width / 2, height / 2);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

export function createVaseBouquet({
  flowerColor = '#D6737F',
  secondaryColor = '#F3B4BC',
  vaseColor = '#F7F3EB',
  vaseHeight = 0.26,
  bloomCount = 7,
  scale = 1,
  shaded = false,
}) {
  const g = new THREE.Group();

  const makeMat = (color, opts = {}) =>
    shaded
      ? new THREE.MeshStandardMaterial({ color, roughness: 0.45, ...opts })
      : new THREE.MeshBasicMaterial({ color, ...opts });

  const isGlassVase = vaseColor === '#DCE9EC' || vaseColor === '#E4EFF1';
  const vaseMat = makeMat(vaseColor, {
    transparent: isGlassVase,
    opacity: isGlassVase ? 0.78 : 1,
    ...(shaded ? { roughness: 0.24, metalness: 0.05 } : {}),
  });

  const vase = new THREE.Mesh(
    new THREE.CylinderGeometry(0.11, 0.085, vaseHeight, 16),
    vaseMat
  );
  vase.position.y = vaseHeight / 2;
  if (shaded) {
    vase.castShadow = true;
    vase.receiveShadow = true;
  } else {
    addHullOutline(vase, { thickness: 0.011, opacity: 0.72 });
  }
  g.add(vase);

  const leafMat = makeMat('#668F62', shaded ? { roughness: 0.72 } : {});
  for (let i = 0; i < 5; i += 1) {
    const angle = (i / 5) * Math.PI * 2;
    const leaf = new THREE.Mesh(new THREE.CapsuleGeometry(0.032, 0.09, 4, 8), leafMat);
    leaf.position.set(Math.cos(angle) * 0.105, vaseHeight + 0.08, Math.sin(angle) * 0.105);
    leaf.rotation.z = -Math.cos(angle) * 0.55;
    leaf.rotation.x = Math.sin(angle) * 0.55;
    if (shaded) {
      leaf.castShadow = true;
    } else {
      addHullOutline(leaf, { thickness: 0.008, opacity: 0.65 });
    }
    g.add(leaf);
  }

  for (let i = 0; i < bloomCount; i += 1) {
    const isCenter = i === 0;
    const angle = (i / Math.max(1, bloomCount - 1)) * Math.PI * 2;
    const radius = isCenter ? 0 : 0.095;
    const bloom = new THREE.Mesh(
      new THREE.SphereGeometry(isCenter ? 0.075 : 0.065, 12, 12),
      makeMat(i % 2 === 0 ? flowerColor : secondaryColor, shaded ? { roughness: 0.42 } : {})
    );
    bloom.position.set(
      Math.cos(angle) * radius,
      vaseHeight + (isCenter ? 0.2 : 0.14 + (i % 2) * 0.03),
      Math.sin(angle) * radius
    );
    if (shaded) {
      bloom.castShadow = true;
    } else {
      addHullOutline(bloom, { thickness: 0.01, opacity: 0.72 });
    }
    g.add(bloom);
  }

  g.scale.setScalar(scale);
  return g;
}

export function createBoutiqueBouquetProp({
  category = 'flower',
  wrapColor = '#E8D6C5',
  accentColor = '#DFA5B5',
  scale = 1,
  shaded = true,
} = {}) {
  const g = new THREE.Group();
  const makeMat = (color, roughness = 0.58) =>
    shaded
      ? new THREE.MeshStandardMaterial({ color, roughness })
      : new THREE.MeshBasicMaterial({ color });

  // Clean cream/beige stand base + wrapped cone body
  const base = new THREE.Mesh(
    new THREE.CylinderGeometry(0.085, 0.095, 0.04, 14),
    makeMat('#F5F0E7', 0.65)
  );
  base.position.y = 0.02;
  g.add(base);

  const cone = new THREE.Mesh(
    new THREE.ConeGeometry(0.135, 0.25, 16),
    makeMat(wrapColor, 0.7)
  );
  cone.rotation.x = Math.PI;
  cone.position.y = 0.16;
  if (shaded) cone.castShadow = true;
  g.add(cone);

  const ribbon = new THREE.Mesh(
    new THREE.TorusGeometry(0.068, 0.013, 8, 16),
    makeMat(accentColor, 0.5)
  );
  ribbon.rotation.x = Math.PI / 2;
  ribbon.position.y = 0.12;
  g.add(ribbon);

  if (category === 'money') {
    const billMat = makeMat('#7E9B77', 0.6);
    [-0.07, 0, 0.07].forEach((bx, idx) => {
      const bill = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.13, 0.014), billMat);
      bill.position.set(bx, 0.31 + (idx === 1 ? 0.025 : 0), (idx - 1) * 0.01);
      bill.rotation.z = -bx * 2.4;
      if (shaded) bill.castShadow = true;
      g.add(bill);
    });
  } else if (category === 'snack') {
    [
      { x: -0.055, y: 0.31, c: '#C68B59', h: 0.12 },
      { x: 0.02, y: 0.33, c: '#64765F', h: 0.14 },
      { x: 0.07, y: 0.29, c: '#DFA5B5', h: 0.1 },
    ].forEach((p, idx) => {
      const pack = new THREE.Mesh(new THREE.BoxGeometry(0.065, p.h, 0.032), makeMat(p.c, 0.55));
      pack.position.set(p.x, p.y, 0.01);
      pack.rotation.z = (1 - idx) * 0.18;
      if (shaded) pack.castShadow = true;
      g.add(pack);
    });
  } else if (category === 'doll') {
    const bearMat = makeMat('#D9B99B', 0.72);
    const bearHead = new THREE.Mesh(new THREE.SphereGeometry(0.068, 14, 12), bearMat);
    bearHead.position.set(0, 0.32, 0.01);
    const earL = new THREE.Mesh(new THREE.SphereGeometry(0.026, 10, 10), bearMat);
    earL.position.set(-0.052, 0.375, 0.01);
    const earR = new THREE.Mesh(new THREE.SphereGeometry(0.026, 10, 10), bearMat);
    earR.position.set(0.052, 0.375, 0.01);
    const sideBloomL = new THREE.Mesh(
      new THREE.SphereGeometry(0.04, 10, 10),
      makeMat('#DFA5B5', 0.5)
    );
    sideBloomL.position.set(-0.085, 0.28, 0.02);
    const sideBloomR = new THREE.Mesh(
      new THREE.SphereGeometry(0.04, 10, 10),
      makeMat('#F5F0E7', 0.5)
    );
    sideBloomR.position.set(0.085, 0.28, 0.02);
    g.add(bearHead, earL, earR, sideBloomL, sideBloomR);
  } else if (category === 'skincare') {
    const bottleMat = makeMat('#F5F0E7', 0.4);
    const capMat = makeMat('#DFA5B5', 0.42);
    const b1 = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.12, 12), bottleMat);
    b1.position.set(-0.04, 0.31, 0.01);
    const c1 = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.03, 10), capMat);
    c1.position.set(-0.04, 0.38, 0.01);
    const b2 = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.1, 0.035), makeMat('#DFA5B5', 0.45));
    b2.position.set(0.045, 0.3, 0.01);
    const leaf = new THREE.Mesh(new THREE.SphereGeometry(0.04, 10, 10), makeMat('#A9B99F', 0.65));
    leaf.position.set(0, 0.29, -0.04);
    g.add(b1, c1, b2, leaf);
  } else {
    const colors = [accentColor, '#F5F0E7', '#A9B99F'];
    [
      { x: 0, y: 0.34, z: 0.01, r: 0.055 },
      { x: -0.06, y: 0.3, z: 0.02, r: 0.046 },
      { x: 0.06, y: 0.3, z: 0.02, r: 0.046 },
      { x: 0, y: 0.29, z: -0.04, r: 0.044 },
    ].forEach((b, idx) => {
      const bloom = new THREE.Mesh(
        new THREE.SphereGeometry(b.r, 10, 10),
        makeMat(colors[idx % colors.length], 0.5)
      );
      bloom.position.set(b.x, b.y, b.z);
      if (shaded) bloom.castShadow = true;
      g.add(bloom);
    });
  }

  g.scale.setScalar(scale);
  return g;
}

export function createPottedPlant({
  potColor = STORYBOOK_PALETTE.terracotta,
  leafColor = '#6D936B',
  tall = false,
  scale = 1,
  shaded = false,
}) {
  const g = new THREE.Group();

  const makeMat = (color, roughness = 0.68) =>
    shaded
      ? new THREE.MeshStandardMaterial({ color, roughness })
      : new THREE.MeshBasicMaterial({ color });

  const potH = tall ? 0.52 : 0.34;
  const potMat = makeMat(potColor, 0.72);
  const pot = new THREE.Mesh(
    new THREE.CylinderGeometry(tall ? 0.26 : 0.19, tall ? 0.18 : 0.13, potH, 16),
    potMat
  );
  pot.position.y = potH / 2;
  if (shaded) {
    pot.castShadow = true;
    pot.receiveShadow = true;
  } else {
    addHullOutline(pot, { thickness: 0.014, opacity: 0.78 });
  }
  g.add(pot);

  const rim = new THREE.Mesh(
    new THREE.CylinderGeometry(tall ? 0.28 : 0.2, tall ? 0.26 : 0.19, 0.07, 16),
    potMat
  );
  rim.position.y = potH - 0.02;
  if (shaded) {
    rim.castShadow = true;
  } else {
    addHullOutline(rim, { thickness: 0.012, opacity: 0.78 });
  }
  g.add(rim);

  const leafMat = makeMat(leafColor, 0.65);
  const stemMat = makeMat('#567B54', 0.75);
  const count = tall ? 8 : 6;

  for (let i = 0; i < count; i += 1) {
    const angle = (i / count) * Math.PI * 2;
    const stemH = (tall ? 0.76 : 0.35) + (i % 3) * 0.11;

    const stemPivot = new THREE.Group();
    stemPivot.position.y = potH;
    stemPivot.rotation.y = angle;
    stemPivot.rotation.x = 0.26 + (i % 2) * 0.16;

    const stem = new THREE.Mesh(new THREE.CapsuleGeometry(0.016, stemH, 4, 8), stemMat);
    stem.position.y = stemH / 2;
    stemPivot.add(stem);

    const leaf = new THREE.Mesh(
      new THREE.SphereGeometry(tall ? 0.2 : 0.125, 12, 10),
      leafMat
    );
    leaf.scale.set(1.12, 0.26, 1.4);
    leaf.position.set(0, stemH, 0.08);
    leaf.rotation.x = 0.32;
    if (shaded) {
      leaf.castShadow = true;
    } else {
      addHullOutline(leaf, { thickness: 0.012, opacity: 0.74 });
    }
    stemPivot.add(leaf);

    g.add(stemPivot);
  }

  g.scale.setScalar(scale);
  return g;
}

export function createHangingPlanter(potColor = STORYBOOK_PALETTE.terracottaLight, shaded = false) {
  const g = new THREE.Group();

  const makeMat = (color, roughness = 0.72) =>
    shaded
      ? new THREE.MeshStandardMaterial({ color, roughness })
      : new THREE.MeshBasicMaterial({ color });

  const ropeMat = makeMat('#C8B094', 0.85);
  const topRing = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.45, 8), ropeMat);
  topRing.position.y = 0.48;
  g.add(topRing);

  [-0.1, 0.1].forEach((ox) => {
    const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.4, 6), ropeMat);
    cord.position.set(ox, 0.22, 0);
    cord.rotation.z = ox > 0 ? 0.22 : -0.22;
    g.add(cord);
  });

  const pot = new THREE.Mesh(
    new THREE.CylinderGeometry(0.16, 0.11, 0.2, 14),
    makeMat(potColor, 0.7)
  );
  if (shaded) {
    pot.castShadow = true;
  } else {
    addHullOutline(pot, { thickness: 0.012, opacity: 0.78 });
  }
  g.add(pot);

  const leafMat = makeMat('#719A6C', 0.68);
  for (let i = 0; i < 8; i += 1) {
    const angle = (i / 8) * Math.PI * 2;
    const tuft = new THREE.Mesh(new THREE.SphereGeometry(0.085, 10, 10), leafMat);
    tuft.position.set(Math.cos(angle) * 0.12, 0.12, Math.sin(angle) * 0.12);
    if (shaded) {
      tuft.castShadow = true;
    } else {
      addHullOutline(tuft, { thickness: 0.01, opacity: 0.7 });
    }
    g.add(tuft);

    if (i % 2 === 0) {
      const vine = new THREE.Mesh(new THREE.CapsuleGeometry(0.018, 0.26, 4, 8), leafMat);
      vine.position.set(Math.cos(angle) * 0.16, -0.09, Math.sin(angle) * 0.16);
      if (!shaded) {
        addHullOutline(vine, { thickness: 0.008, opacity: 0.65 });
      }
      g.add(vine);
    }
  }

  return g;
}

/**
 * Builds a cohesive, grounded stylized/chibi 3D character with connected head, neck, torso,
 * shoulder/elbow joints, pelvis, legs, and flat-bottomed shoes (sole at y = 0).
 * Supports 5 distinct roles:
 * - 'customer': Warm cream sweater (#F5F0E7), dusty rose bag & sneakers (#DFA5B5), ponytail (visitor/user)
 * - 'cashier' : Dusty rose apron (#DFA5B5) with chest name tag, top bun & dusty rose headband
 * - 'florist' : Sage green apron (#A9B99F), wavy bob & flower hairclip, holding bouquet
 * - 'admin'   : Deep sage blazer (#64765F), glasses, sleek side-part hair, sitting/standing with tablet
 * - 'staff'   : Soft beige & deep sage apron (#E8D6C5), twin buns, holding fresh flower stems by display chiller
 */
export function createStudioCharacter({
  role = 'florist',
  shaded = false,
  scale = 1,
  sitting = false,
} = {}) {
  const root = new THREE.Group();
  const outlineColor = STORYBOOK_PALETTE.outline;

  const ROLE_STYLES = {
    customer: {
      shirt: '#F5F0E7',
      collar: '#DFA5B5',
      apron: null,
      pants: '#6E7B73',
      hair: '#5E4438',
      shoe: '#DFA5B5',
      skin: '#F6D3BA',
      hasBag: true,
      hairStyle: 'ponytail',
    },
    cashier: {
      shirt: '#FFFFFF',
      collar: '#F5F0E7',
      apron: '#DFA5B5',
      apronDark: '#C88B9D',
      pants: '#373B35',
      hair: '#4A3429',
      shoe: '#DFA5B5',
      skin: '#F5CEB4',
      hasBandana: true,
      hasNameTag: true,
      hairStyle: 'bun',
    },
    florist: {
      shirt: '#FFFFFF',
      collar: '#E8D6C5',
      apron: '#A9B99F',
      apronDark: '#64765F',
      pants: '#4E574C',
      hair: '#6B4A3A',
      shoe: '#A9B99F',
      skin: '#F6D0B6',
      holdsBouquet: true,
      hasHairclip: true,
      hairStyle: 'wavyBob',
    },
    admin: {
      shirt: '#64765F',
      innerShirt: '#F5F0E7',
      collar: '#F5F0E7',
      apron: null,
      pants: '#373B35',
      hair: '#3A2B24',
      shoe: '#373B35',
      skin: '#F4CCB1',
      hasGlasses: true,
      holdsTablet: true,
      hairStyle: 'sidePart',
    },
    staff: {
      shirt: '#FFFFFF',
      collar: '#E8D6C5',
      apron: '#E8D6C5',
      apronDark: '#64765F',
      pants: '#4E574C',
      hair: '#573D31',
      shoe: '#A9B99F',
      skin: '#F6D0B6',
      holdsStems: true,
      hairStyle: 'twinBuns',
    },
  };

  const cfg = ROLE_STYLES[role] || ROLE_STYLES.florist;

  const makeMat = (color, roughness = 0.62) =>
    shaded
      ? new THREE.MeshStandardMaterial({ color, roughness })
      : new THREE.MeshBasicMaterial({ color });

  const skinMat = makeMat(cfg.skin, 0.55);
  const shirtMat = makeMat(cfg.shirt, 0.68);
  const pantsMat = makeMat(cfg.pants, 0.72);
  const hairMat = makeMat(cfg.hair, 0.65);
  const shoeMat = makeMat(cfg.shoe, 0.52);
  const sockMat = makeMat('#FFFFFF', 0.65);

  const styleMesh = (mesh, thickness = 0.012) => {
    if (shaded) {
      mesh.castShadow = true;
      mesh.receiveShadow = true;
    } else {
      addHullOutline(mesh, { thickness, color: outlineColor, opacity: 0.72 });
    }
  };

  // Soft ground shadow disc
  const shadowDisc = new THREE.Mesh(
    new THREE.CircleGeometry(0.28, 24),
    new THREE.MeshBasicMaterial({
      color: '#1E293B',
      transparent: true,
      opacity: 0.16,
      depthWrite: false,
    })
  );
  shadowDisc.rotation.x = -Math.PI / 2;
  shadowDisc.position.y = 0.008;
  root.add(shadowDisc);

  const baseHipsY = sitting ? 0.46 : 0.5;
  const hips = new THREE.Group();
  hips.position.y = baseHipsY;
  root.add(hips);

  // Connected rounded pelvis so legs never separate from torso
  const pelvis = new THREE.Mesh(new THREE.SphereGeometry(0.168, 18, 14), pantsMat);
  pelvis.scale.set(1.08, 0.72, 0.88);
  pelvis.position.y = 0.02;
  styleMesh(pelvis, 0.013);
  hips.add(pelvis);

  // Articulated legs with hip sphere, knee pivot, ankle cuff & grounded flat-sole shoes
  const makeLeg = (xOffset) => {
    const legPivot = new THREE.Group();
    legPivot.position.set(xOffset, 0, 0);

    const hipJoint = new THREE.Mesh(new THREE.SphereGeometry(0.074, 12, 10), pantsMat);
    styleMesh(hipJoint, 0.011);

    const thigh = new THREE.Mesh(new THREE.CapsuleGeometry(0.068, 0.12, 8, 12), pantsMat);
    thigh.position.y = -0.11;
    styleMesh(thigh, 0.012);

    const kneePivot = new THREE.Group();
    kneePivot.position.y = -0.22;

    const kneeJoint = new THREE.Mesh(new THREE.SphereGeometry(0.064, 12, 10), pantsMat);
    styleMesh(kneeJoint, 0.011);

    const calf = new THREE.Mesh(new THREE.CapsuleGeometry(0.06, 0.11, 8, 12), pantsMat);
    calf.position.y = -0.11;
    styleMesh(calf, 0.011);

    const sockCuff = new THREE.Mesh(
      new THREE.CylinderGeometry(0.062, 0.062, 0.045, 14),
      sockMat
    );
    sockCuff.position.y = -0.2;
    styleMesh(sockCuff, 0.009);

    const shoeUpper = new THREE.Mesh(new THREE.SphereGeometry(0.082, 14, 12), shoeMat);
    shoeUpper.scale.set(0.95, 0.72, 1.38);
    shoeUpper.position.set(0, -0.232, 0.032);
    styleMesh(shoeUpper, 0.011);

    const shoeSole = new THREE.Mesh(
      new THREE.CylinderGeometry(0.08, 0.082, 0.038, 14),
      sockMat
    );
    shoeSole.scale.set(0.96, 1, 1.36);
    shoeSole.position.set(0, -0.261, 0.032);
    styleMesh(shoeSole, 0.009);

    kneePivot.add(kneeJoint, calf, sockCuff, shoeUpper, shoeSole);
    legPivot.add(hipJoint, thigh, kneePivot);
    legPivot.userData.knee = kneePivot;
    return legPivot;
  };

  const leftLeg = makeLeg(0.09);
  const rightLeg = makeLeg(-0.09);
  if (sitting) {
    leftLeg.rotation.x = -1.42;
    rightLeg.rotation.x = -1.42;
    leftLeg.userData.knee.rotation.x = 1.42;
    rightLeg.userData.knee.rotation.x = 1.42;
  }
  hips.add(leftLeg, rightLeg);

  // Connected Torso + Collar + Neck
  const torso = new THREE.Group();
  torso.position.y = 0.04;
  hips.add(torso);

  const upperBody = new THREE.Mesh(
    new THREE.CylinderGeometry(0.155, 0.172, 0.34, 18),
    shirtMat
  );
  upperBody.position.y = 0.17;
  styleMesh(upperBody, 0.014);
  torso.add(upperBody);

  const shoulderCap = new THREE.Mesh(new THREE.SphereGeometry(0.16, 16, 12), shirtMat);
  shoulderCap.scale.set(1.08, 0.56, 0.88);
  shoulderCap.position.y = 0.33;
  styleMesh(shoulderCap, 0.013);
  torso.add(shoulderCap);

  const collar = new THREE.Mesh(
    new THREE.TorusGeometry(0.082, 0.02, 8, 18),
    makeMat(cfg.collar || '#FFFFFF', 0.6)
  );
  collar.rotation.x = Math.PI / 2;
  collar.position.y = 0.375;
  torso.add(collar);

  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.064, 0.074, 0.12, 14), skinMat);
  neck.position.y = 0.42;
  styleMesh(neck, 0.01);
  torso.add(neck);

  // Role-specific outfit details
  if (cfg.innerShirt) {
    const innerVest = new THREE.Mesh(
      new THREE.CylinderGeometry(0.088, 0.098, 0.27, 14),
      makeMat(cfg.innerShirt, 0.65)
    );
    innerVest.scale.set(0.95, 1, 0.5);
    innerVest.position.set(0, 0.22, 0.128);
    torso.add(innerVest);
  }

  if (cfg.apron) {
    const apronMat = makeMat(cfg.apron, 0.68);
    const apronTrimMat = makeMat(cfg.apronDark || cfg.apron, 0.7);

    const apronSkirt = new THREE.Mesh(
      new THREE.CylinderGeometry(0.178, 0.21, 0.26, 20),
      apronMat
    );
    apronSkirt.position.y = 0.05;
    styleMesh(apronSkirt, 0.013);
    torso.add(apronSkirt);

    const apronBib = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.21, 0.05), apronMat);
    apronBib.position.set(0, 0.26, 0.145);
    styleMesh(apronBib, 0.011);
    torso.add(apronBib);

    [-0.08, 0.08].forEach((sx) => {
      const strap = new THREE.Mesh(new THREE.CapsuleGeometry(0.016, 0.11, 6, 10), apronTrimMat);
      strap.position.set(sx, 0.365, 0.095);
      strap.rotation.x = 0.38;
      styleMesh(strap, 0.007);
      torso.add(strap);
    });

    const waistBand = new THREE.Mesh(new THREE.TorusGeometry(0.178, 0.018, 8, 22), apronTrimMat);
    waistBand.rotation.x = Math.PI / 2;
    waistBand.position.y = 0.175;
    styleMesh(waistBand, 0.008);
    torso.add(waistBand);

    const apronPocket = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.085, 0.03), apronTrimMat);
    apronPocket.position.set(0, 0.08, 0.195);
    styleMesh(apronPocket, 0.009);
    torso.add(apronPocket);
  }

  if (cfg.hasNameTag) {
    const badgeBg = new THREE.Mesh(
      new THREE.BoxGeometry(0.082, 0.044, 0.016),
      makeMat('#FFFFFF', 0.4)
    );
    badgeBg.position.set(0.052, 0.295, 0.174);
    styleMesh(badgeBg, 0.005);

    const badgeStripe = new THREE.Mesh(
      new THREE.BoxGeometry(0.068, 0.012, 0.018),
      makeMat('#64765F', 0.4)
    );
    badgeStripe.position.set(0, 0.009, 0.002);
    badgeBg.add(badgeStripe);

    const badgeLine = new THREE.Mesh(
      new THREE.BoxGeometry(0.052, 0.007, 0.018),
      makeMat('#373B35', 0.4)
    );
    badgeLine.position.set(0, -0.008, 0.002);
    badgeBg.add(badgeLine);
    torso.add(badgeBg);
  }

  if (cfg.hasBag) {
    const bagStrap = new THREE.Mesh(
      new THREE.TorusGeometry(0.185, 0.015, 8, 22),
      makeMat('#DFA5B5', 0.65)
    );
    bagStrap.position.set(0, 0.2, 0);
    bagStrap.rotation.set(0.45, 0.3, 0.55);
    torso.add(bagStrap);

    const bagPouch = new THREE.Mesh(
      new THREE.BoxGeometry(0.14, 0.12, 0.06),
      makeMat('#DFA5B5', 0.62)
    );
    bagPouch.position.set(-0.18, 0.04, 0.06);
    bagPouch.rotation.y = 0.3;
    styleMesh(bagPouch, 0.009);
    torso.add(bagPouch);
  }

  // Connected Articulated Arms (shoulder ball -> sleeve -> elbow ball -> forearm -> hand)
  const makeArm = (xOffset) => {
    const armPivot = new THREE.Group();
    armPivot.position.set(xOffset, 0.31, 0);

    const shoulderJoint = new THREE.Mesh(new THREE.SphereGeometry(0.062, 12, 10), shirtMat);
    styleMesh(shoulderJoint, 0.011);

    const sleeve = new THREE.Mesh(new THREE.CapsuleGeometry(0.056, 0.1, 8, 12), shirtMat);
    sleeve.position.y = -0.07;
    styleMesh(sleeve, 0.011);

    const elbowPivot = new THREE.Group();
    elbowPivot.position.y = -0.155;

    const elbowJoint = new THREE.Mesh(new THREE.SphereGeometry(0.048, 10, 10), skinMat);
    styleMesh(elbowJoint, 0.009);

    const forearm = new THREE.Mesh(new THREE.CapsuleGeometry(0.044, 0.11, 8, 12), skinMat);
    forearm.position.y = -0.08;
    styleMesh(forearm, 0.01);

    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.054, 12, 12), skinMat);
    hand.position.y = -0.175;
    styleMesh(hand, 0.01);

    elbowPivot.add(elbowJoint, forearm, hand);
    armPivot.add(shoulderJoint, sleeve, elbowPivot);
    armPivot.userData.elbow = elbowPivot;
    armPivot.userData.hand = hand;
    return armPivot;
  };

  const leftArm = makeArm(0.2);
  const rightArm = makeArm(-0.2);
  torso.add(leftArm, rightArm);

  // Role props in hands
  let handBouquet = null;
  if (cfg.holdsBouquet) {
    handBouquet = new THREE.Group();
    const wrapCone = new THREE.Mesh(
      new THREE.ConeGeometry(0.095, 0.21, 14),
      makeMat('#FFFFFF', 0.65)
    );
    wrapCone.rotation.x = Math.PI;
    wrapCone.position.y = 0.02;
    styleMesh(wrapCone, 0.01);
    handBouquet.add(wrapCone);

    const ribbonBand = new THREE.Mesh(
      new THREE.TorusGeometry(0.055, 0.012, 8, 14),
      makeMat('#DFA5B5', 0.55)
    );
    ribbonBand.rotation.x = Math.PI / 2;
    ribbonBand.position.y = -0.01;
    handBouquet.add(ribbonBand);

    const miniBlooms = [
      { x: 0, y: 0.16, z: 0.02, c: '#DFA5B5', r: 0.05 },
      { x: -0.052, y: 0.14, z: 0.01, c: '#F5F0E7', r: 0.044 },
      { x: 0.052, y: 0.14, z: 0.01, c: '#A9B99F', r: 0.044 },
      { x: 0, y: 0.13, z: -0.04, c: '#E8D6C5', r: 0.04 },
    ];
    miniBlooms.forEach((b) => {
      const flower = new THREE.Mesh(new THREE.SphereGeometry(b.r, 10, 10), makeMat(b.c, 0.45));
      flower.position.set(b.x, b.y, b.z);
      styleMesh(flower, 0.008);
      handBouquet.add(flower);
    });

    handBouquet.position.set(0.01, -0.175, 0.055);
    handBouquet.rotation.x = 0.65;
    handBouquet.rotation.z = 0.12;
    leftArm.userData.elbow.add(handBouquet);
  }

  let handStems = null;
  if (cfg.holdsStems) {
    handStems = new THREE.Group();
    const stemMat = makeMat('#64765F', 0.65);
    const stemOffsets = [
      { x: -0.02, rz: 0.12, c: '#DFA5B5' },
      { x: 0.0, rz: 0.0, c: '#F5F0E7' },
      { x: 0.02, rz: -0.12, c: '#A9B99F' },
    ];
    stemOffsets.forEach((s) => {
      const stalk = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.28, 8), stemMat);
      stalk.position.set(s.x, 0.08, 0);
      stalk.rotation.z = s.rz;
      const bud = new THREE.Mesh(new THREE.SphereGeometry(0.038, 10, 10), makeMat(s.c, 0.45));
      bud.position.set(s.x - Math.sin(s.rz) * 0.14, 0.22, 0);
      styleMesh(bud, 0.007);
      handStems.add(stalk, bud);
    });
    handStems.position.set(0, -0.175, 0.045);
    handStems.rotation.x = 0.45;
    rightArm.userData.elbow.add(handStems);
  }

  if (cfg.holdsTablet) {
    const tablet = new THREE.Mesh(
      new THREE.BoxGeometry(0.18, 0.23, 0.018),
      makeMat('#373B35', 0.45)
    );
    const screen = new THREE.Mesh(
      new THREE.BoxGeometry(0.15, 0.19, 0.02),
      makeMat('#F5F0E7', 0.35)
    );
    tablet.add(screen);
    tablet.position.set(0, -0.17, 0.055);
    tablet.rotation.x = 0.65;
    rightArm.userData.elbow.add(tablet);
  }

  // Cute Stylized Chibi Head & Face
  const headGroup = new THREE.Group();
  headGroup.position.y = 0.47;
  torso.add(headGroup);

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.225, 24, 22), skinMat);
  head.scale.set(1.06, 0.96, 1.0);
  head.position.y = 0.21;
  styleMesh(head, 0.015);
  headGroup.add(head);

  // Cute ears
  [-0.232, 0.232].forEach((ex) => {
    const ear = new THREE.Mesh(new THREE.SphereGeometry(0.044, 10, 10), skinMat);
    ear.position.set(ex, 0.2, 0);
    styleMesh(ear, 0.008);
    headGroup.add(ear);
  });

  // Base Hair Cap + Bangs + Back
  const hairTop = new THREE.Mesh(
    new THREE.SphereGeometry(0.242, 20, 18, 0, Math.PI * 2, 0, Math.PI * 0.6),
    hairMat
  );
  hairTop.scale.set(1.05, 0.98, 1.02);
  hairTop.position.set(0, 0.22, -0.015);
  hairTop.rotation.x = -0.22;
  styleMesh(hairTop, 0.013);
  headGroup.add(hairTop);

  const hairBack = new THREE.Mesh(new THREE.CapsuleGeometry(0.185, 0.11, 8, 16), hairMat);
  hairBack.position.set(0, 0.13, -0.075);
  styleMesh(hairBack, 0.013);
  headGroup.add(hairBack);

  [-0.175, 0.175].forEach((hx) => {
    const sideLock = new THREE.Mesh(new THREE.CapsuleGeometry(0.062, 0.13, 6, 10), hairMat);
    sideLock.position.set(hx, 0.13, 0.025);
    sideLock.rotation.z = hx > 0 ? -0.12 : 0.12;
    styleMesh(sideLock, 0.01);
    headGroup.add(sideLock);
  });

  // Front cute bangs
  [-0.075, 0.075].forEach((bx) => {
    const bang = new THREE.Mesh(new THREE.SphereGeometry(0.082, 12, 10), hairMat);
    bang.scale.set(1.15, 0.72, 0.7);
    bang.position.set(bx, 0.345, 0.165);
    headGroup.add(bang);
  });

  // Role-distinct hairstyles
  if (cfg.hairStyle === 'ponytail') {
    const tie = new THREE.Mesh(
      new THREE.TorusGeometry(0.052, 0.016, 8, 14),
      makeMat('#A9B99F', 0.55)
    );
    tie.position.set(-0.08, 0.31, -0.21);
    tie.rotation.y = 0.4;
    headGroup.add(tie);

    const ponytail = new THREE.Mesh(new THREE.CapsuleGeometry(0.078, 0.2, 8, 12), hairMat);
    ponytail.position.set(-0.14, 0.23, -0.23);
    ponytail.rotation.set(-0.5, 0, -0.35);
    styleMesh(ponytail, 0.011);
    headGroup.add(ponytail);
  } else if (cfg.hairStyle === 'bun') {
    const topBun = new THREE.Mesh(new THREE.SphereGeometry(0.105, 14, 14), hairMat);
    topBun.position.set(0, 0.455, -0.04);
    styleMesh(topBun, 0.011);
    headGroup.add(topBun);
  } else if (cfg.hairStyle === 'wavyBob') {
    [-0.19, 0.19].forEach((wx) => {
      const wave = new THREE.Mesh(new THREE.SphereGeometry(0.088, 12, 10), hairMat);
      wave.scale.set(0.85, 1.35, 0.85);
      wave.position.set(wx, 0.06, -0.03);
      styleMesh(wave, 0.01);
      headGroup.add(wave);
    });
  } else if (cfg.hairStyle === 'sidePart') {
    const swoop = new THREE.Mesh(new THREE.CapsuleGeometry(0.055, 0.14, 6, 10), hairMat);
    swoop.position.set(0.06, 0.37, 0.15);
    swoop.rotation.z = 1.15;
    headGroup.add(swoop);
    const clip = new THREE.Mesh(
      new THREE.BoxGeometry(0.06, 0.018, 0.02),
      makeMat('#A9B99F', 0.45)
    );
    clip.position.set(-0.14, 0.31, 0.16);
    clip.rotation.z = 0.25;
    headGroup.add(clip);
  } else if (cfg.hairStyle === 'twinBuns') {
    [-0.18, 0.18].forEach((bx) => {
      const bun = new THREE.Mesh(new THREE.SphereGeometry(0.082, 12, 12), hairMat);
      bun.position.set(bx, 0.41, -0.04);
      styleMesh(bun, 0.01);
      headGroup.add(bun);
      const band = new THREE.Mesh(
        new THREE.TorusGeometry(0.062, 0.012, 6, 14),
        makeMat('#E8D6C5', 0.55)
      );
      band.position.set(bx * 0.92, 0.37, -0.03);
      band.rotation.x = Math.PI / 2;
      headGroup.add(band);
    });
  }

  if (cfg.hasBandana) {
    const bandana = new THREE.Mesh(
      new THREE.TorusGeometry(0.232, 0.026, 8, 24),
      makeMat('#DFA5B5', 0.55)
    );
    bandana.rotation.x = Math.PI / 2 - 0.16;
    bandana.position.set(0, 0.295, -0.01);
    headGroup.add(bandana);
  }

  if (cfg.hasHairclip) {
    const flowerClip = new THREE.Mesh(
      new THREE.SphereGeometry(0.036, 10, 10),
      makeMat('#DFA5B5', 0.5)
    );
    flowerClip.position.set(0.14, 0.32, 0.175);
    headGroup.add(flowerClip);
  }

  // Glossy Kawaii Eyes with catchlight sparkles
  const eyeMat = new THREE.MeshBasicMaterial({ color: '#373B35' });
  const sparkleMat = new THREE.MeshBasicMaterial({ color: '#FFFFFF' });
  [-0.072, 0.072].forEach((ex) => {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.026, 12, 12), eyeMat);
    eye.scale.set(0.95, 1.15, 0.65);
    eye.position.set(ex, 0.205, 0.214);
    headGroup.add(eye);

    const catchlight = new THREE.Mesh(new THREE.SphereGeometry(0.009, 8, 8), sparkleMat);
    catchlight.position.set(ex - 0.008, 0.218, 0.228);
    headGroup.add(catchlight);
  });

  if (cfg.hasGlasses) {
    const frameMat = new THREE.MeshBasicMaterial({ color: '#373B35' });
    [-0.072, 0.072].forEach((gx) => {
      const frame = new THREE.Mesh(new THREE.TorusGeometry(0.044, 0.006, 6, 18), frameMat);
      frame.position.set(gx, 0.205, 0.226);
      headGroup.add(frame);
    });
    const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.056, 0.007, 0.007), frameMat);
    bridge.position.set(0, 0.205, 0.226);
    headGroup.add(bridge);
  }

  const blushMat = new THREE.MeshBasicMaterial({
    color: '#DFA5B5',
    transparent: true,
    opacity: 0.6,
  });
  [-0.115, 0.115].forEach((bx) => {
    const cheek = new THREE.Mesh(new THREE.SphereGeometry(0.032, 10, 10), blushMat);
    cheek.scale.set(1.25, 0.72, 0.4);
    cheek.position.set(bx, 0.158, 0.2);
    headGroup.add(cheek);
  });

  const smile = new THREE.Mesh(
    new THREE.TorusGeometry(0.032, 0.007, 6, 12, Math.PI * 0.85),
    eyeMat
  );
  smile.position.set(0, 0.15, 0.222);
  smile.rotation.z = Math.PI * 1.075;
  headGroup.add(smile);

  root.scale.setScalar(scale);

  return {
    root,
    hips,
    baseHipsY,
    torso,
    headGroup,
    leftLeg,
    rightLeg,
    leftArm,
    rightArm,
    handBouquet,
    handStems,
  };
}

export function createAveloraFloristCharacter() {
  return createStudioCharacter({ role: 'florist', shaded: false, scale: 1 });
}

export function getWibTimeStatus(date = new Date()) {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Jakarta',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).formatToParts(date);

  const hour = Number(parts.find((p) => p.type === 'hour')?.value ?? 0) % 24;
  const minute = Number(parts.find((p) => p.type === 'minute')?.value ?? 0);
  const totalMinutes = hour * 60 + minute;
  const isOpen = totalMinutes >= 8 * 60 && totalMinutes <= 20 * 60;

  return {
    isOpen,
    hour,
    minute,
    formattedWib: `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')} WIB`,
  };
}

export function createCobblestoneTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#D9C7B4';
  ctx.fillRect(0, 0, 512, 512);

  const stoneColors = ['#F5F0E7', '#EFE5D8', '#E8D6C5', '#F3ECE2', '#EADAC9'];
  const rows = 8;
  const cols = 8;
  const cellW = 512 / cols;
  const cellH = 512 / rows;

  for (let r = 0; r < rows; r += 1) {
    const offset = (r % 2) * (cellW * 0.5);
    for (let c = -1; c <= cols; c += 1) {
      const seed = (r * 31 + c * 17 + 100) % stoneColors.length;
      const jitterW = ((r * 7 + c * 13) % 7) - 3;
      const jitterH = ((r * 11 + c * 5) % 5) - 2;
      const x = c * cellW + offset + 4;
      const y = r * cellH + 4;
      const w = cellW - 8 + jitterW * 0.4;
      const h = cellH - 8 + jitterH * 0.4;

      const grad = ctx.createLinearGradient(x, y, x, y + h);
      grad.addColorStop(0, '#F5F0E7');
      grad.addColorStop(0.3, stoneColors[Math.abs(seed)]);
      grad.addColorStop(1, '#DFCBB7');

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.roundRect(x, y, w, h, 14);
      ctx.fill();

      ctx.strokeStyle = 'rgba(100, 118, 95, 0.16)';
      ctx.lineWidth = 2;
      ctx.stroke();
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(5, 4);
  tex.anisotropy = 4;
  return tex;
}

export function createSageCreamAwningTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  const stripes = 12;
  const w = canvas.width / stripes;
  for (let i = 0; i < stripes; i += 1) {
    const isSage = i % 2 === 0;
    const grad = ctx.createLinearGradient(i * w, 0, (i + 1) * w, 0);
    if (isSage) {
      grad.addColorStop(0, '#A9B99F');
      grad.addColorStop(0.5, '#9FB095');
      grad.addColorStop(1, '#92A487');
    } else {
      grad.addColorStop(0, '#F8F4EC');
      grad.addColorStop(0.5, '#F5F0E7');
      grad.addColorStop(1, '#EDE4D6');
    }
    ctx.fillStyle = grad;
    ctx.fillRect(i * w, 0, w + 1, canvas.height);
  }

  ctx.fillStyle = 'rgba(55, 59, 53, 0.22)';
  ctx.fillRect(0, canvas.height - 12, canvas.width, 6);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

export function createSkyBlueAwningTexture() {
  return createSageCreamAwningTexture();
}

export function createCreamBrownAwningTexture() {
  return createSageCreamAwningTexture();
}

export function createOrangeCatBillboard() {
  const PX_TO_WORLD = 0.56 / 512;
  const W = 512;
  const H = 512;

  const root = new THREE.Group();
  const bodyGroup = new THREE.Group();
  root.add(bodyGroup);

  const sCanvas = document.createElement('canvas');
  sCanvas.width = 128;
  sCanvas.height = 128;
  const sCtx = sCanvas.getContext('2d');
  const sGrad = sCtx.createRadialGradient(64, 64, 6, 64, 64, 58);
  sGrad.addColorStop(0, 'rgba(55, 38, 28, 0.3)');
  sGrad.addColorStop(1, 'rgba(55, 38, 28, 0)');
  sCtx.fillStyle = sGrad;
  sCtx.fillRect(0, 0, 128, 128);
  const shadow = new THREE.Mesh(
    new THREE.PlaneGeometry(0.42, 0.34),
    new THREE.MeshBasicMaterial({
      map: new THREE.CanvasTexture(sCanvas),
      transparent: true,
      depthWrite: false,
    })
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.014;
  root.add(shadow);

  const tailCanvas = document.createElement('canvas');
  tailCanvas.width = 256;
  tailCanvas.height = 256;
  const tCtx = tailCanvas.getContext('2d');
  tCtx.lineCap = 'round';
  tCtx.strokeStyle = '#4A3525';
  tCtx.lineWidth = 44;
  tCtx.beginPath();
  tCtx.moveTo(64, 200);
  tCtx.bezierCurveTo(148, 214, 210, 152, 186, 86);
  tCtx.stroke();

  tCtx.strokeStyle = '#E8954A';
  tCtx.lineWidth = 32;
  tCtx.beginPath();
  tCtx.moveTo(64, 200);
  tCtx.bezierCurveTo(148, 214, 210, 152, 186, 86);
  tCtx.stroke();

  tCtx.fillStyle = '#FCEBD4';
  tCtx.beginPath();
  tCtx.arc(185, 84, 16, 0, Math.PI * 2);
  tCtx.fill();

  const tailTex = new THREE.CanvasTexture(tailCanvas);
  tailTex.colorSpace = THREE.SRGBColorSpace;
  const tailMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(256 * PX_TO_WORLD, 256 * PX_TO_WORLD),
    new THREE.MeshBasicMaterial({
      map: tailTex,
      transparent: true,
      alphaTest: 0.06,
      side: THREE.DoubleSide,
    })
  );
  tailMesh.position.set(
    -((64 / 256 - 0.5) * 256 * PX_TO_WORLD),
    -((0.5 - 200 / 256) * 256 * PX_TO_WORLD),
    0
  );
  const tailPivot = new THREE.Group();
  tailPivot.position.set(0.06, 0.12, -0.012);
  tailPivot.add(tailMesh);
  bodyGroup.add(tailPivot);

  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  const OUTLINE = '#4A3525';

  const bodyGrad = ctx.createRadialGradient(230, 320, 20, 256, 360, 145);
  bodyGrad.addColorStop(0, '#F7B56E');
  bodyGrad.addColorStop(0.65, '#E89248');
  bodyGrad.addColorStop(1, '#CC7330');
  ctx.fillStyle = bodyGrad;
  ctx.strokeStyle = OUTLINE;
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(164, 444);
  ctx.bezierCurveTo(148, 320, 184, 256, 256, 256);
  ctx.bezierCurveTo(328, 256, 364, 320, 348, 444);
  ctx.quadraticCurveTo(256, 472, 164, 444);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#FDF1DF';
  ctx.beginPath();
  ctx.ellipse(256, 372, 52, 74, 0, 0, Math.PI * 2);
  ctx.fill();

  [216, 296].forEach((px) => {
    ctx.fillStyle = '#FDF1DF';
    ctx.beginPath();
    ctx.ellipse(px, 444, 26, 18, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  });

  ctx.fillStyle = '#C97A63';
  ctx.beginPath();
  ctx.roundRect(194, 264, 124, 20, 10);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#F7D774';
  ctx.beginPath();
  ctx.arc(256, 288, 12, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  [
    { x1: 162, y1: 158, x2: 148, y2: 72, x3: 222, y3: 112 },
    { x1: 350, y1: 158, x2: 364, y2: 72, x3: 290, y3: 112 },
  ].forEach((ear) => {
    ctx.fillStyle = '#E89248';
    ctx.beginPath();
    ctx.moveTo(ear.x1, ear.y1);
    ctx.lineTo(ear.x2, ear.y2);
    ctx.lineTo(ear.x3, ear.y3);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#F5B8B4';
    ctx.beginPath();
    ctx.moveTo(ear.x1 + (ear.x3 - ear.x1) * 0.25, ear.y1 - 8);
    ctx.lineTo(ear.x2 + (ear.x3 - ear.x2) * 0.18, ear.y2 + 18);
    ctx.lineTo(ear.x3 - (ear.x3 - ear.x1) * 0.2, ear.y3 + 8);
    ctx.closePath();
    ctx.fill();
  });

  const headGrad = ctx.createRadialGradient(232, 168, 14, 256, 194, 124);
  headGrad.addColorStop(0, '#F9BE7A');
  headGrad.addColorStop(0.68, '#E89248');
  headGrad.addColorStop(1, '#CC7330');
  ctx.fillStyle = headGrad;
  ctx.beginPath();
  ctx.ellipse(256, 194, 114, 94, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.strokeStyle = '#B85D22';
  ctx.lineWidth = 7;
  [234, 256, 278].forEach((sx, i) => {
    ctx.beginPath();
    ctx.moveTo(sx, 110 + (i === 1 ? 0 : 8));
    ctx.lineTo(sx, 138 + (i === 1 ? 6 : 0));
    ctx.stroke();
  });

  ctx.fillStyle = '#FDF1DF';
  ctx.beginPath();
  ctx.ellipse(240, 232, 22, 16, 0, 0, Math.PI * 2);
  ctx.ellipse(272, 232, 22, 16, 0, 0, Math.PI * 2);
  ctx.fill();

  [212, 300].forEach((ex) => {
    ctx.fillStyle = '#382518';
    ctx.beginPath();
    ctx.ellipse(ex, 196, 15, 18, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(ex - 4, 189, 5.5, 0, Math.PI * 2);
    ctx.fill();
  });

  ctx.fillStyle = '#E88A92';
  ctx.beginPath();
  ctx.arc(256, 218, 6.5, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = OUTLINE;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(246, 227, 9, 0.1, Math.PI * 0.9);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(266, 227, 9, 0.1, Math.PI * 0.9);
  ctx.stroke();

  ctx.strokeStyle = OUTLINE;
  ctx.lineWidth = 3;
  [
    [164, 206, 122, 198],
    [164, 222, 120, 224],
    [348, 206, 390, 198],
    [348, 222, 392, 224],
  ].forEach(([x1, y1, x2, y2]) => {
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
  });

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  const planeW = W * PX_TO_WORLD;
  const planeH = H * PX_TO_WORLD;
  const spriteMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(planeW, planeH),
    new THREE.MeshBasicMaterial({
      map: tex,
      transparent: true,
      alphaTest: 0.06,
      side: THREE.DoubleSide,
    })
  );
  spriteMesh.position.y = planeH / 2 - 0.03;
  bodyGroup.add(spriteMesh);

  return { root, bodyGroup, tailPivot };
}