import * as THREE from 'three';

export interface StudioEaselHandle {
  group: THREE.Group;
  dispose: () => void;
}

/**
 * Generates an expressive studio painting texture matching the portfolio palette
 * (archival cotton ground, charcoal structural forms, ochre wash, burnt-orange accents).
 */
function createCanvasPaintingTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 640;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    // Warm primed linen ground
    ctx.fillStyle = '#F5F1E8';
    ctx.fillRect(0, 0, 512, 640);

    // Subtle woven canvas texture
    ctx.strokeStyle = 'rgba(20, 18, 15, 0.035)';
    ctx.lineWidth = 1;
    for (let x = 0; x < 512; x += 6) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, 640);
      ctx.stroke();
    }
    for (let y = 0; y < 640; y += 6) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(512, y);
      ctx.stroke();
    }

    // Soft warm stone wash
    const wash = ctx.createRadialGradient(256, 290, 40, 256, 300, 270);
    wash.addColorStop(0, 'rgba(214, 198, 174, 0.55)');
    wash.addColorStop(0.65, 'rgba(232, 224, 210, 0.25)');
    wash.addColorStop(1, 'rgba(245, 241, 232, 0)');
    ctx.fillStyle = wash;
    ctx.fillRect(0, 0, 512, 640);

    // Bold burnt-orange abstract form (underpainting / focal brushstroke)
    ctx.save();
    ctx.translate(295, 255);
    ctx.rotate(-0.22);
    const orangeGrad = ctx.createLinearGradient(-110, -80, 110, 90);
    orangeGrad.addColorStop(0, '#E85D04');
    orangeGrad.addColorStop(1, '#F48C06');
    ctx.fillStyle = orangeGrad;
    ctx.globalAlpha = 0.88;
    ctx.beginPath();
    ctx.ellipse(0, 0, 112, 74, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Charcoal & ink gestural portrait / architectural arcs
    ctx.globalAlpha = 0.85;
    ctx.strokeStyle = '#181818';
    ctx.lineWidth = 4.5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.ellipse(230, 270, 92, 128, -0.06, 0.2, Math.PI * 1.85);
    ctx.stroke();

    ctx.lineWidth = 2.5;
    ctx.strokeStyle = '#3B3834';
    ctx.beginPath();
    ctx.moveTo(125, 455);
    ctx.bezierCurveTo(180, 385, 315, 395, 385, 465);
    ctx.stroke();

    // Expressive dry-brush highlights
    ctx.strokeStyle = '#FAF8F3';
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(210, 215);
    ctx.quadraticCurveTo(275, 195, 340, 232);
    ctx.stroke();

    ctx.strokeStyle = '#E85D04';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(160, 340);
    ctx.quadraticCurveTo(255, 318, 348, 352);
    ctx.stroke();

    // Subtle margin graphite guidelines
    ctx.globalAlpha = 0.28;
    ctx.strokeStyle = '#141414';
    ctx.lineWidth = 1.2;
    ctx.strokeRect(36, 42, 440, 556);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

/**
 * Builds a minimalist wooden A-frame studio easel with a stretched painted canvas.
 * Local origin `(0, 0, 0)` rests on the floor, front face looking toward `+Z`.
 */
export function createStudioEasel(): StudioEaselHandle {
  const group = new THREE.Group();
  const geometries: THREE.BufferGeometry[] = [];
  const materials: THREE.Material[] = [];

  const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
    geometries.push(g);
    return g;
  };
  const trackMat = <T extends THREE.Material>(m: T): T => {
    materials.push(m);
    return m;
  };

  const woodMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x8d6748,
      roughness: 0.62,
      metalness: 0.04,
    }),
  );

  const darkWoodMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x62452f,
      roughness: 0.68,
      metalness: 0.06,
    }),
  );

  const ironMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x1e1d1b,
      roughness: 0.4,
      metalness: 0.72,
    }),
  );

  const canvasEdgeMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xede8dc,
      roughness: 0.88,
      metalness: 0.02,
    }),
  );

  const paintingTex = createCanvasPaintingTexture();
  const paintingFrontMat = trackMat(
    new THREE.MeshStandardMaterial({
      map: paintingTex,
      roughness: 0.82,
      metalness: 0.02,
    }),
  );

  // Tilted A-frame easel mast assembly (tilts back ~10 deg for natural painting angle)
  const aFrame = new THREE.Group();
  aFrame.rotation.x = -0.16;
  aFrame.position.set(0, 0, 0.14);
  group.add(aFrame);

  // Left and right front legs splayed outward toward floor
  const legGeo = trackGeo(new THREE.BoxGeometry(0.036, 1.72, 0.036));
  const leftLeg = new THREE.Mesh(legGeo, woodMat);
  leftLeg.position.set(-0.19, 0.85, 0);
  leftLeg.rotation.z = -0.11;
  aFrame.add(leftLeg);

  const rightLeg = new THREE.Mesh(legGeo, woodMat);
  rightLeg.position.set(0.19, 0.85, 0);
  rightLeg.rotation.z = 0.11;
  aFrame.add(rightLeg);

  // Center vertical mast
  const mastGeo = trackGeo(new THREE.BoxGeometry(0.04, 1.78, 0.034));
  const centerMast = new THREE.Mesh(mastGeo, darkWoodMat);
  centerMast.position.set(0, 0.94, -0.01);
  aFrame.add(centerMast);

  // Rear A-frame support leg resting cleanly on floor (y = 0)
  const rearLegGeo = trackGeo(new THREE.BoxGeometry(0.036, 1.56, 0.036));
  const rearLeg = new THREE.Mesh(rearLegGeo, darkWoodMat);
  rearLeg.position.set(0, 0.72, -0.25);
  rearLeg.rotation.x = -0.34;
  group.add(rearLeg);

  // Horizontal canvas support tray / ledge
  const ledgeGeo = trackGeo(new THREE.BoxGeometry(0.58, 0.034, 0.075));
  const ledge = new THREE.Mesh(ledgeGeo, woodMat);
  ledge.position.set(0, 1.0, 0.038);
  aFrame.add(ledge);

  const ledgeLipGeo = trackGeo(new THREE.BoxGeometry(0.58, 0.022, 0.014));
  const ledgeLip = new THREE.Mesh(ledgeLipGeo, darkWoodMat);
  ledgeLip.position.set(0, 1.022, 0.07);
  aFrame.add(ledgeLip);

  // Lower cross brace
  const braceGeo = trackGeo(new THREE.BoxGeometry(0.42, 0.032, 0.026));
  const lowerBrace = new THREE.Mesh(braceGeo, darkWoodMat);
  lowerBrace.position.set(0, 0.42, -0.005);
  aFrame.add(lowerBrace);

  // Matte black iron hinge & top clamp
  const hingeGeo = trackGeo(new THREE.CylinderGeometry(0.014, 0.014, 0.06, 12));
  const topHinge = new THREE.Mesh(hingeGeo, ironMat);
  topHinge.rotation.z = Math.PI / 2;
  topHinge.position.set(0, 1.48, -0.02);
  aFrame.add(topHinge);

  const clampGeo = trackGeo(new THREE.BoxGeometry(0.075, 0.04, 0.055));
  const topClamp = new THREE.Mesh(clampGeo, ironMat);
  topClamp.position.set(0, 1.69, 0.022);
  aFrame.add(topClamp);

  // Small studio paint accents resting on the easel tray
  const cupGeo = trackGeo(new THREE.CylinderGeometry(0.02, 0.016, 0.045, 16));
  const accentCupMat = trackMat(
    new THREE.MeshStandardMaterial({ color: 0xe85d04, roughness: 0.35, metalness: 0.1 }),
  );
  const paintJar = new THREE.Mesh(cupGeo, accentCupMat);
  paintJar.position.set(-0.22, 1.04, 0.05);
  aFrame.add(paintJar);

  // Stretched artist canvas resting on the ledge
  const canvasBoxGeo = trackGeo(new THREE.BoxGeometry(0.54, 0.66, 0.026));
  const canvasMaterials = [
    canvasEdgeMat,
    canvasEdgeMat,
    canvasEdgeMat,
    canvasEdgeMat,
    paintingFrontMat, // +Z front face with artwork
    canvasEdgeMat,
  ];
  const stretchedCanvas = new THREE.Mesh(canvasBoxGeo, canvasMaterials);
  stretchedCanvas.position.set(0, 1.345, 0.036);
  aFrame.add(stretchedCanvas);

  return {
    group,
    dispose: () => {
      paintingTex.dispose();
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
    },
  };
}
