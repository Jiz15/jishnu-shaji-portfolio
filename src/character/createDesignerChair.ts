import * as THREE from 'three';

/**
 * Builds a minimalist mid-century architectural studio chair centered at (0, 0, 0).
 * Seat cushion top sits at y = 0.405m to align cleanly with the character's seated hip height.
 */
export function createDesignerChair(): {
  group: THREE.Group;
  dispose: () => void;
} {
  const group = new THREE.Group();
  group.name = 'DesignerStudioChair';

  const geometries: THREE.BufferGeometry[] = [];
  const materials: THREE.Material[] = [];

  const trackGeo = <T extends THREE.BufferGeometry>(geo: T): T => {
    geometries.push(geo);
    return geo;
  };
  const trackMat = <T extends THREE.Material>(mat: T): T => {
    materials.push(mat);
    return mat;
  };

  // Materials matching the portfolio palette: matte obsidian shell, warm alabaster wool cushion, brushed steel legs
  const shellMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x161619,
      roughness: 0.42,
      metalness: 0.12,
    }),
  );

  const cushionMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xd6d2ca,
      roughness: 0.88,
      metalness: 0.02,
    }),
  );

  const metalMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x26262a,
      roughness: 0.28,
      metalness: 0.82,
    }),
  );

  const accentMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xe85d04,
      roughness: 0.35,
      metalness: 0.25,
    }),
  );

  // Tapered 4-leg tubular steel frame (floor y = 0 to underside y = 0.355)
  const legPositions: Array<[number, number, number, number]> = [
    [-0.22, -0.18, 0.08, 0.08],
    [0.22, -0.18, -0.08, 0.08],
    [-0.21, 0.18, 0.08, -0.08],
    [0.21, 0.18, -0.08, -0.08],
  ];

  const legGeo = trackGeo(new THREE.CylinderGeometry(0.013, 0.01, 0.37, 16));
  const footCapGeo = trackGeo(new THREE.CylinderGeometry(0.013, 0.015, 0.014, 16));

  legPositions.forEach(([lx, lz, rz, rx]) => {
    const leg = new THREE.Mesh(legGeo, metalMat);
    leg.position.set(lx, 0.18, lz);
    leg.rotation.set(rx, 0, rz);
    group.add(leg);

    const footCap = new THREE.Mesh(footCapGeo, accentMat);
    footCap.position.set(lx * 1.07, 0.007, lz * 1.07);
    group.add(footCap);
  });

  // Cross-brace under seat
  const braceGeoX = trackGeo(new THREE.CylinderGeometry(0.009, 0.009, 0.42, 12));
  const brace1 = new THREE.Mesh(braceGeoX, metalMat);
  brace1.rotation.z = Math.PI / 2;
  brace1.position.set(0, 0.32, 0);
  group.add(brace1);

  const braceGeoZ = trackGeo(new THREE.CylinderGeometry(0.009, 0.009, 0.34, 12));
  const brace2 = new THREE.Mesh(braceGeoZ, metalMat);
  brace2.rotation.x = Math.PI / 2;
  brace2.position.set(0, 0.32, 0);
  group.add(brace2);

  // Sculpted seat base shell (y = 0.335 to 0.375)
  const seatShellGeo = trackGeo(new THREE.BoxGeometry(0.54, 0.036, 0.46));
  const seatShell = new THREE.Mesh(seatShellGeo, shellMat);
  seatShell.position.set(0, 0.352, 0.01);
  group.add(seatShell);

  // Soft seat cushion (top surface at y = 0.405)
  const seatCushionGeo = trackGeo(new THREE.BoxGeometry(0.5, 0.044, 0.42));
  const seatCushion = new THREE.Mesh(seatCushionGeo, cushionMat);
  seatCushion.position.set(0, 0.383, 0.02);
  group.add(seatCushion);

  // Subtle burnt-orange accent spine strut connecting seat to backrest
  const spineStrutGeo = trackGeo(new THREE.BoxGeometry(0.055, 0.34, 0.022));
  const spineStrut = new THREE.Mesh(spineStrutGeo, metalMat);
  spineStrut.position.set(0, 0.52, -0.225);
  spineStrut.rotation.x = -0.14;
  group.add(spineStrut);

  const spinePinGeo = trackGeo(new THREE.CylinderGeometry(0.008, 0.008, 0.028, 14));
  const spinePin = new THREE.Mesh(spinePinGeo, accentMat);
  spinePin.rotation.x = Math.PI / 2;
  spinePin.position.set(0, 0.64, -0.242);
  group.add(spinePin);

  // Curved backrest shell + cushion (centered around y = 0.68, z = -0.21)
  const backShellGeo = trackGeo(new THREE.BoxGeometry(0.48, 0.3, 0.028));
  const backShell = new THREE.Mesh(backShellGeo, shellMat);
  backShell.position.set(0, 0.69, -0.22);
  backShell.rotation.x = -0.12;
  group.add(backShell);

  const backCushionGeo = trackGeo(new THREE.BoxGeometry(0.45, 0.27, 0.038));
  const backCushion = new THREE.Mesh(backCushionGeo, cushionMat);
  backCushion.position.set(0, 0.69, -0.195);
  backCushion.rotation.x = -0.12;
  group.add(backCushion);

  const dispose = () => {
    geometries.forEach((g) => g.dispose());
    materials.forEach((m) => m.dispose());
  };

  return { group, dispose };
}
