import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

interface FurStrand {
  pos: THREE.Vector3;
  normal: THREE.Vector3;
  tangentU: THREE.Vector3;
  tangentV: THREE.Vector3;
  length: number;
  width: number;
  // Directional stroke bend in local tangent space (u, v) + velocities for spring physics
  bendU: number;
  bendV: number;
  velU: number;
  velV: number;
  // Radial puff during head-shake
  puff: number;
  velPuff: number;
  phase: number;
}

const TEASE_QUIPS = [
  'hey!! >_<',
  'stop teasing!',
  'nyaa~!',
  'my ears!!',
  "I'm ok! >w<",
];

const PURR_QUIPS = ['purr...', 'mrrp~', 'so soft...', "I'm ok!"];

/**
 * Interactive 3D Ginger Tabby Cat Head built with Three.js.
 * - Real directional "stroking" fur physics across 560+ instanced 3D fur tufts
 *   that bend and flow along the exact mouse/touch velocity vector.
 * - Expressive eyes & ears that lean into petting and blink naturally.
 * - Rapid dampened head-shake + fur puff + ear flap when clicked/teased.
 */
export function CatHead3D() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const teaseTriggerRef = useRef<() => void>(() => {});
  const [moodText, setMoodText] = useState<string | null>(null);
  const [isStrokingUI, setIsStrokingUI] = useState(false);
  const [reducedMotion] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;


    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    renderer.domElement.setAttribute('role', 'img');
    renderer.domElement.setAttribute(
      'aria-label',
      'Interactive 3D ginger tabby cat head. Stroke with your cursor or finger to brush its fur; click to tease and make it shake its head.'
    );
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const w = Math.max(container.clientWidth, 300);
    const h = Math.max(container.clientHeight, 300);
    const camera = new THREE.PerspectiveCamera(36, w / h, 0.1, 50);
    camera.position.set(0, 0.15, 6.2);
    renderer.setSize(w, h, false);

    // Warm studio lighting tailored to the "I'm ok!" cat palette
    scene.add(new THREE.AmbientLight(0xfff8f0, 1.25));
    const keyLight = new THREE.DirectionalLight(0xfffdfb, 1.35);
    keyLight.position.set(3.5, 4.5, 5.5);
    scene.add(keyLight);
    const warmRim = new THREE.PointLight(0xf2bd91, 2.2, 18);
    warmRim.position.set(-4.0, 2.0, 3.0);
    scene.add(warmRim);
    const mintBounce = new THREE.PointLight(0xebf4f3, 1.4, 16);
    mintBounce.position.set(2.5, -3.2, 3.5);
    scene.add(mintBounce);

    // Master head rig (rotates when leaning into pets or shaking when teased)
    const headGroup = new THREE.Group();
    scene.add(headGroup);

    const disposables: { dispose: () => void }[] = [];
    const track = <T extends { dispose: () => void }>(obj: T): T => {
      disposables.push(obj);
      return obj;
    };

    // 1. Skull — slightly darker than the fur so gaps between blades read as soft shading
    const SKULL = { x: 1.42 * 1.14, y: 1.42 * 0.94, z: 1.42 * 0.98 };
    const skullGeo = track(new THREE.SphereGeometry(1.42, 64, 48));
    skullGeo.scale(1.14, 0.94, 0.98);
    const skullMat = track(
      new THREE.MeshStandardMaterial({ color: 0xe3a578, roughness: 0.85, metalness: 0.0 })
    );
    headGroup.add(new THREE.Mesh(skullGeo, skullMat));

    // Muzzle: two compact whisker pads + a small chin, tucked into the face (not floating balls)
    const muzzleMat = track(new THREE.MeshStandardMaterial({ color: 0xfff6ec, roughness: 0.7 }));
    const padGeo = track(new THREE.SphereGeometry(0.3, 32, 24));
    padGeo.scale(1.12, 0.82, 0.78);
    const leftCheek = new THREE.Mesh(padGeo, muzzleMat);
    leftCheek.position.set(-0.21, -0.37, 1.2);
    const rightCheek = new THREE.Mesh(padGeo, muzzleMat);
    rightCheek.position.set(0.21, -0.37, 1.2);
    const chinGeo = track(new THREE.SphereGeometry(0.2, 24, 18));
    chinGeo.scale(1.15, 0.7, 0.75);
    const chinMesh = new THREE.Mesh(chinGeo, muzzleMat);
    chinMesh.position.set(0, -0.6, 1.14);
    headGroup.add(leftCheek, rightCheek, chinMesh);

    // Whisker-follicle dots on each pad
    const dotGeo = track(new THREE.SphereGeometry(0.018, 8, 8));
    const dotMat = track(new THREE.MeshStandardMaterial({ color: 0xc89a82, roughness: 0.8 }));
    [-1, 1].forEach((side) => {
      [[0.16, -0.31], [0.25, -0.35], [0.19, -0.41], [0.29, -0.43]].forEach(([dx, dy]) => {
        const d = new THREE.Mesh(dotGeo, dotMat);
        d.position.set(side * dx, dy, 1.43 - Math.abs(dx - 0.21) * 0.35);
        headGroup.add(d);
      });
    });

    // 2. Ears — smooth flattened cones (not 4-sided pyramids) with a pink inner ear
    const outerEarGeo = track(new THREE.ConeGeometry(0.6, 1.2, 32, 1));
    outerEarGeo.scale(1.0, 1.0, 0.46);
    const innerEarGeo = track(new THREE.ConeGeometry(0.38, 0.86, 32, 1));
    innerEarGeo.scale(1.0, 1.0, 0.3);
    const earOuterMat = track(new THREE.MeshStandardMaterial({ color: 0xeeb387, roughness: 0.78 }));
    const earInnerMat = track(new THREE.MeshStandardMaterial({ color: 0xeba08f, roughness: 0.6 }));
    const earTipMat = track(new THREE.MeshStandardMaterial({ color: 0xc27047, roughness: 0.8 }));
    const earTipGeo = track(new THREE.ConeGeometry(0.16, 0.3, 24, 1));
    earTipGeo.scale(1.0, 1.0, 0.5);

    const buildEar = (side: -1 | 1) => {
      const pivot = new THREE.Group();
      pivot.position.set(side * 0.9, 0.96, 0.02);
      pivot.rotation.set(0.1, side * -0.2, side * -0.34);
      const outer = new THREE.Mesh(outerEarGeo, earOuterMat);
      outer.position.y = 0.46;
      const inner = new THREE.Mesh(innerEarGeo, earInnerMat);
      inner.position.set(0, 0.36, 0.16);
      const tip = new THREE.Mesh(earTipGeo, earTipMat);
      tip.position.y = 0.92;
      pivot.add(outer, inner, tip);
      return pivot;
    };
    const leftEar = buildEar(-1);
    const rightEar = buildEar(1);
    headGroup.add(leftEar, rightEar);

    // 3. Nose — rounded pink triangle sitting where the two pads meet
    const noseShape = new THREE.Shape();
    noseShape.moveTo(-0.13, 0.05);
    noseShape.quadraticCurveTo(0, 0.1, 0.13, 0.05);
    noseShape.quadraticCurveTo(0.14, 0.02, 0.1, -0.02);
    noseShape.lineTo(0.025, -0.085);
    noseShape.quadraticCurveTo(0, -0.105, -0.025, -0.085);
    noseShape.lineTo(-0.1, -0.02);
    noseShape.quadraticCurveTo(-0.14, 0.02, -0.13, 0.05);
    const noseGeo = track(
      new THREE.ExtrudeGeometry(noseShape, {
        depth: 0.06,
        bevelEnabled: true,
        bevelThickness: 0.03,
        bevelSize: 0.02,
        bevelSegments: 4,
        curveSegments: 12,
      })
    );
    const noseMat = track(new THREE.MeshStandardMaterial({ color: 0xd9776c, roughness: 0.38 }));
    const noseMesh = new THREE.Mesh(noseGeo, noseMat);
    noseMesh.position.set(0, -0.18, 1.38);
    noseMesh.rotation.x = -0.25;
    headGroup.add(noseMesh);

    // Mouth: philtrum line from the nose + a clean "w"
    const smileMat = track(new THREE.MeshStandardMaterial({ color: 0x3d231b, roughness: 0.5 }));
    const philtrum = new THREE.Mesh(
      track(
        new THREE.TubeGeometry(
          new THREE.LineCurve3(new THREE.Vector3(0, -0.28, 1.445), new THREE.Vector3(0, -0.36, 1.42)),
          4,
          0.016,
          8,
          false
        )
      ),
      smileMat
    );
    headGroup.add(philtrum);
    const buildSmileArc = (side: -1 | 1) => {
      const curve = new THREE.QuadraticBezierCurve3(
        new THREE.Vector3(0, -0.36, 1.42),
        new THREE.Vector3(side * 0.08, -0.45, 1.44),
        new THREE.Vector3(side * 0.17, -0.37, 1.43)
      );
      return new THREE.Mesh(track(new THREE.TubeGeometry(curve, 20, 0.016, 8, false)), smileMat);
    };
    headGroup.add(buildSmileArc(-1), buildSmileArc(1));

    // 4. Eyes — amber iris + large dark pupil + catchlights (still the big cute "I'm ok!" eyes)
    const openEyesGroup = new THREE.Group();
    const irisMat = track(
      new THREE.MeshStandardMaterial({ color: 0xc98b3c, roughness: 0.25, metalness: 0.05 })
    );
    const eyeMat = track(
      new THREE.MeshStandardMaterial({ color: 0x24140f, roughness: 0.15, metalness: 0.1 })
    );
    const rimMat = track(new THREE.MeshStandardMaterial({ color: 0x3d231b, roughness: 0.6 }));
    const glintMat = track(new THREE.MeshBasicMaterial({ color: 0xfffdfb }));
    const rimGeo = track(new THREE.SphereGeometry(0.235, 32, 24));
    rimGeo.scale(1.0, 1.1, 0.55);
    const irisGeo = track(new THREE.SphereGeometry(0.21, 32, 24));
    irisGeo.scale(1.0, 1.1, 0.6);
    const pupilGeo = track(new THREE.SphereGeometry(0.155, 32, 24));
    pupilGeo.scale(0.92, 1.12, 0.5);
    const glintGeo = track(new THREE.SphereGeometry(0.058, 12, 12));
    const smallGlintGeo = track(new THREE.SphereGeometry(0.028, 10, 10));

    const buildEye = (side: -1 | 1) => {
      const grp = new THREE.Group();
      grp.position.set(side * 0.55, 0.12, 1.22);
      grp.rotation.y = side * 0.32; // follow the curve of the face
      const rim = new THREE.Mesh(rimGeo, rimMat);
      rim.position.z = -0.015;
      const iris = new THREE.Mesh(irisGeo, irisMat);
      const pupil = new THREE.Mesh(pupilGeo, eyeMat);
      pupil.position.z = 0.055;
      const g1 = new THREE.Mesh(glintGeo, glintMat);
      g1.position.set(side * -0.06, 0.08, 0.13);
      const g2 = new THREE.Mesh(smallGlintGeo, glintMat);
      g2.position.set(side * 0.06, -0.07, 0.125);
      grp.add(rim, iris, pupil, g1, g2);
      return grp;
    };
    const leftEye = buildEye(-1);
    const rightEye = buildEye(1);
    openEyesGroup.add(leftEye, rightEye);
    headGroup.add(openEyesGroup);

    // Happy (^ ^) and teased (> <) eyes, re-centred on the new eye positions
    const happyEyesGroup = new THREE.Group();
    const buildArcEye = (side: -1 | 1, teased: boolean) => {
      const curve = teased
        ? new THREE.QuadraticBezierCurve3(
            new THREE.Vector3(side * 0.4, 0.24, 1.33),
            new THREE.Vector3(side * 0.64, 0.12, 1.32),
            new THREE.Vector3(side * 0.42, 0.0, 1.33)
          )
        : new THREE.QuadraticBezierCurve3(
            new THREE.Vector3(side * 0.36, 0.06, 1.34),
            new THREE.Vector3(side * 0.55, 0.26, 1.36),
            new THREE.Vector3(side * 0.74, 0.06, 1.26)
          );
      return new THREE.Mesh(track(new THREE.TubeGeometry(curve, 16, 0.04, 8, false)), smileMat);
    };
    happyEyesGroup.add(buildArcEye(-1, false), buildArcEye(1, false));
    happyEyesGroup.visible = false;
    headGroup.add(happyEyesGroup);

    const teasedEyesGroup = new THREE.Group();
    teasedEyesGroup.add(buildArcEye(-1, true), buildArcEye(1, true));
    teasedEyesGroup.visible = false;
    headGroup.add(teasedEyesGroup);

    // Soft blush, placed on the cheek surface just in front of the fur
    const blushGeo = track(new THREE.CircleGeometry(0.15, 24));
    const blushMat = track(
      new THREE.MeshBasicMaterial({ color: 0xe48a7a, transparent: true, opacity: 0.32, depthWrite: false })
    );
    const leftBlush = new THREE.Mesh(blushGeo, blushMat);
    leftBlush.position.set(-0.78, -0.2, 1.3);
    leftBlush.rotation.y = -0.6;
    const rightBlush = new THREE.Mesh(blushGeo, blushMat);
    rightBlush.position.set(0.78, -0.2, 1.3);
    rightBlush.rotation.y = 0.6;
    headGroup.add(leftBlush, rightBlush);

    // 5. Whiskers — rooted in the pads and fanning outward and slightly back
    const whiskerMat = track(new THREE.MeshStandardMaterial({ color: 0x5a3a2f, roughness: 0.6 }));
    const WHISKER_LEN = 1.25;
    const whiskerGeo = track(new THREE.CylinderGeometry(0.006, 0.013, WHISKER_LEN, 6));
    whiskerGeo.rotateZ(-Math.PI / 2); // thin top (+y) -> +x tip, thick base at the root
    whiskerGeo.translate(WHISKER_LEN / 2, 0, 0); // root at origin, tip at +x

    const whiskerGroupL = new THREE.Group();
    const whiskerGroupR = new THREE.Group();
    [
      { y: -0.3, fan: 0.16 },
      { y: -0.36, fan: 0.0 },
      { y: -0.42, fan: -0.16 },
    ].forEach(({ y, fan }) => {
      const wR = new THREE.Mesh(whiskerGeo, whiskerMat);
      wR.position.set(0.4, y, 1.3);
      wR.rotation.set(0, 0.28, fan);
      whiskerGroupR.add(wR);

      const wL = new THREE.Mesh(whiskerGeo, whiskerMat);
      wL.position.set(-0.4, y, 1.3);
      wL.rotation.set(0, Math.PI - 0.28, fan);
      whiskerGroupL.add(wL);
    });
    headGroup.add(whiskerGroupL, whiskerGroupR);

    // 6. FUR COAT — short, soft blades that lie along the head (same stroke physics as before)
    const tuftGeo = track(new THREE.ConeGeometry(0.075, 0.3, 6));
    tuftGeo.scale(1.35, 1.0, 0.32);
    tuftGeo.translate(0, 0.14, 0); // root at origin
    const tuftMat = track(new THREE.MeshStandardMaterial({ roughness: 0.7, metalness: 0.0 }));

    const strands: FurStrand[] = [];
    const strandColors: THREE.Color[] = [];
    const totalCandidates = 2100;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));

    const cFurLight = new THREE.Color(0xf6c9a2);
    const cFurMain = new THREE.Color(0xf2bd91);
    const cFurWarm = new THREE.Color(0xeaa979);
    const cStripe = new THREE.Color(0xd6885e);
    const cStripeDeep = new THREE.Color(0xb8643f);
    const cCream = new THREE.Color(0xfff6ec);
    const cCreamShade = new THREE.Color(0xf4e4d4);
    const cEspresso = new THREE.Color(0x8c5543);

    // Distance from point (x, y) to segment (ax, ay)-(bx, by)
    const segDist = (x: number, y: number, ax: number, ay: number, bx: number, by: number) => {
      const dx = bx - ax;
      const dy = by - ay;
      const t = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy)));
      return Math.hypot(x - (ax + t * dx), y - (ay + t * dy));
    };
    // Classic tabby "M" on the forehead, in unit-sphere (ux, uy) coordinates
    const M_POINTS: [number, number][] = [
      [-0.3, 0.3], [-0.22, 0.56], [0, 0.38], [0.22, 0.56], [0.3, 0.3],
    ];
    const distToM = (x: number, y: number) => {
      let d = Infinity;
      for (let k = 0; k < M_POINTS.length - 1; k++) {
        const [ax, ay] = M_POINTS[k];
        const [bx, by] = M_POINTS[k + 1];
        d = Math.min(d, segDist(x, y, ax, ay, bx, by));
      }
      return d;
    };

    const worldUp = new THREE.Vector3(0, 1, 0);
    const fallbackAxis = new THREE.Vector3(1, 0, 0);

    for (let i = 0; i < totalCandidates; i++) {
      const yNorm = 1 - (i / (totalCandidates - 1)) * 2;
      const rSlice = Math.sqrt(Math.max(0, 1 - yNorm * yNorm));
      const theta = goldenAngle * i;

      const ux = Math.cos(theta) * rSlice;
      const uy = yNorm;
      const uz = Math.sin(theta) * rSlice;

      // Bare face zones: eyes, nose/pads/chin, and a little space under the ears' front
      const inLeftEye = Math.hypot(ux + 0.34, uy - 0.09) < 0.2 && uz > 0.55;
      const inRightEye = Math.hypot(ux - 0.34, uy - 0.09) < 0.2 && uz > 0.55;
      const inMuzzle = Math.hypot(ux * 0.9, uy + 0.32) < 0.3 && uz > 0.6;
      if (inLeftEye || inRightEye || inMuzzle) continue;

      // Roots sit just inside the skull so the coat looks seamless
      const pos = new THREE.Vector3(ux * SKULL.x * 0.985, uy * SKULL.y * 0.985, uz * SKULL.z * 0.985);
      const normal = new THREE.Vector3(ux / 1.14, uy / 0.94, uz / 0.98).normalize();

      const refAxis = Math.abs(normal.dot(worldUp)) > 0.92 ? fallbackAxis : worldUp;
      const tangentU = new THREE.Vector3().crossVectors(refAxis, normal).normalize();
      const tangentV = new THREE.Vector3().crossVectors(normal, tangentU).normalize();

      // Colour: base ginger with variation, tabby markings, cream muzzle & chin
      let color = i % 5 === 0 ? cFurWarm : i % 3 === 0 ? cFurLight : cFurMain;
      const front = uz > 0.35;
      const isM = front && distToM(ux, uy) < 0.045;
      const isCrownStripe =
        uy > 0.55 && (Math.abs(ux) < 0.045 || Math.abs(Math.abs(ux) - 0.15) < 0.035);
      const isEyeLine = front && uy > -0.02 && uy < 0.06 && Math.abs(ux) > 0.5 && Math.abs(ux) < 0.72;
      const isCheekStripe =
        Math.abs(ux) > 0.66 && uy > -0.32 && uy < 0.1 && Math.sin(uy * 24 + 0.6) > 0.45;
      const isBackStripe = uz < -0.2 && Math.sin(uy * 13 + Math.abs(ux) * 5) > 0.55;
      const isCream =
        (front && Math.hypot(ux * 0.85, uy + 0.32) < 0.46) || (uy < -0.5 && uz > 0.2);

      if (isCream) {
        color = i % 2 === 0 ? cCream : cCreamShade;
      } else if (isM) {
        color = cEspresso;
      } else if (isCrownStripe || isEyeLine) {
        color = cStripeDeep;
      } else if (isCheekStripe || isBackStripe) {
        color = cStripe;
      }

      // Lengths: short on the face, a soft ruff on the cheeks, short tucked chin
      const faceShort = front && uy > -0.2 && Math.abs(ux) < 0.55 ? 0.62 : 1.0;
      const cheekRuff = Math.abs(ux) > 0.7 && uy < 0.1 && uy > -0.45 ? 1.4 : 1.0;
      const chinTuck = uy < -0.55 ? 0.42 : uy < -0.3 ? 0.68 : 1.0; // no hanging fringe under the jaw

      strands.push({
        pos,
        normal,
        tangentU,
        tangentV,
        length: (0.62 + (i % 4) * 0.05) * faceShort * cheekRuff * chinTuck,
        width: 0.9 + (i % 3) * 0.1,
        bendU: 0,
        bendV: 0,
        velU: 0,
        velV: 0,
        puff: 0,
        velPuff: 0,
        phase: i * 0.23,
      });
      strandColors.push(color);
    }

    const furMesh = new THREE.InstancedMesh(tuftGeo, tuftMat, strands.length);
    for (let i = 0; i < strands.length; i++) {
      furMesh.setColorAt(i, strandColors[i]);
    }
    if (furMesh.instanceColor) furMesh.instanceColor.needsUpdate = true;
    headGroup.add(furMesh);

    // Invisible slightly larger raycast sphere for super smooth stroking hit detection
    const hitGeo = track(new THREE.SphereGeometry(1.65, 24, 18));
    hitGeo.scale(1.16, 1.04, 1.02);
    const hitMat = track(new THREE.MeshBasicMaterial({ visible: false }));
    const hitSphere = new THREE.Mesh(hitGeo, hitMat);
    headGroup.add(hitSphere);

    // Interaction state: stroking velocity, head-shake tease timer, blinking
    const raycaster = new THREE.Raycaster();
    const ndc = new THREE.Vector2(99, 99);
    const prevHitLocal = new THREE.Vector3();
    let hasPrevHit = false;
    let hoveringCat = false;
    let strokeEnergy = 0; // builds up while gently stroking -> happy squint & lean-in
    let shakeTime = -10; // timestamp of last click/tease
    let teaseIdx = 0;
    let purrIdx = 0;
    let lastMoodStamp = 0;

    const showMood = (msg: string, duration = 1600) => {
      setMoodText(msg);
      const stamp = performance.now();
      lastMoodStamp = stamp;
      window.setTimeout(() => {
        if (lastMoodStamp === stamp) setMoodText(null);
      }, duration);
    };

    const triggerTeaseShake = () => {
      shakeTime = clock.getElapsedTime();
      strokeEnergy = 0;
      const msg = TEASE_QUIPS[teaseIdx % TEASE_QUIPS.length];
      teaseIdx++;
      showMood(msg, 1750);

      // Give every fur strand an outward puff + chaotic sideways flutter!
      for (let i = 0; i < strands.length; i++) {
        const s = strands[i];
        s.velPuff += 0.24 + (i % 7) * 0.02;
        s.velU += (i % 2 === 0 ? 1 : -1) * 0.22;
        s.velV += ((i % 3) - 1) * 0.12;
      }
    };
    teaseTriggerRef.current = triggerTeaseShake;

    const applyStrokeAt = (clientX: number, clientY: number) => {
      const rect = renderer.domElement.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      ndc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      ndc.y = -((clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(ndc, camera);
      const hits = raycaster.intersectObject(hitSphere, false);
      if (hits.length > 0) {
        hoveringCat = true;
        renderer.domElement.style.cursor = 'grab';
        const hitLocal = headGroup.worldToLocal(hits[0].point.clone());

        if (hasPrevHit) {
          const delta = hitLocal.clone().sub(prevHitLocal);
          const speed = delta.length();
          if (speed > 0.004 && speed < 1.2) {
            const brushDir = delta.clone().normalize();
            const brushRadius = 1.05;
            const force = Math.min(0.42, speed * 2.1);

            for (let i = 0; i < strands.length; i++) {
              const s = strands[i];
              const d = s.pos.distanceTo(hitLocal);
              if (d < brushRadius) {
                const falloff = Math.pow(1 - d / brushRadius, 1.45);
                // Project pointer velocity onto the strand's local tangent plane so fur shifts in exact stroke direction!
                const pushU = brushDir.dot(s.tangentU) * force * falloff;
                const pushV = brushDir.dot(s.tangentV) * force * falloff;
                s.velU += pushU;
                s.velV += pushV;
                // Slightly press fur down as the hand glides over it
                s.velPuff -= 0.03 * falloff;
              }
            }

            strokeEnergy = Math.min(1, strokeEnergy + speed * 0.45);
            if (strokeEnergy > 0.52 && clock.getElapsedTime() - shakeTime > 1.5) {
              setIsStrokingUI(true);
              if (!lastMoodStamp || performance.now() - lastMoodStamp > 1800) {
                showMood(PURR_QUIPS[purrIdx % PURR_QUIPS.length], 1400);
                purrIdx++;
              }
            }
          }
        }
        prevHitLocal.copy(hitLocal);
        hasPrevHit = true;
      } else {
        hoveringCat = false;
        hasPrevHit = false;
        renderer.domElement.style.cursor = 'pointer';
      }
    };

    const onPointerMove = (e: PointerEvent) => applyStrokeAt(e.clientX, e.clientY);
    const onPointerLeave = () => {
      hoveringCat = false;
      hasPrevHit = false;
      ndc.set(0, 0);
      setIsStrokingUI(false);
    };
    const onClick = () => triggerTeaseShake();
    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        hasPrevHit = false;
        applyStrokeAt(e.touches[0].clientX, e.touches[0].clientY);
      }
    };
    const onTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        applyStrokeAt(e.touches[0].clientX, e.touches[0].clientY);
      }
    };

    renderer.domElement.style.cursor = 'pointer';
    renderer.domElement.addEventListener('click', onClick);
    if (!reducedMotion) {
      renderer.domElement.addEventListener('pointermove', onPointerMove);
      renderer.domElement.addEventListener('pointerleave', onPointerLeave);
      renderer.domElement.addEventListener('touchstart', onTouchStart, { passive: true });
      renderer.domElement.addEventListener('touchmove', onTouchMove, { passive: true });
    }

    let visible = true;
    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    io.observe(container);

    const ro = new ResizeObserver(() => {
      const nw = Math.max(container.clientWidth, 260);
      const nh = Math.max(container.clientHeight, 260);
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh, false);
    });
    ro.observe(container);

    // Pre-allocated math helpers for zero-GC 60fps fur simulation
    const dummy = new THREE.Object3D();
    const upVec = new THREE.Vector3(0, 1, 0);
    const dirVec = new THREE.Vector3();
    const quat = new THREE.Quaternion();
    const clock = new THREE.Clock();
    let rafId = 0;

    const updateFurInstances = (elapsed: number, isShaking: boolean) => {
      for (let i = 0; i < strands.length; i++) {
        const s = strands[i];

        // Damped spring physics: fur stays visibly brushed in the stroke direction before relaxing back!
        const stiffness = 0.026;
        const damping = 0.9;
        s.velU = (s.velU - s.bendU * stiffness) * damping;
        s.velV = (s.velV - s.bendV * stiffness) * damping;
        s.bendU = Math.max(-2.1, Math.min(2.1, s.bendU + s.velU));
        s.bendV = Math.max(-2.1, Math.min(2.1, s.bendV + s.velV));

        s.velPuff = (s.velPuff - s.puff * 0.08) * 0.85;
        s.puff = Math.max(-0.2, Math.min(0.85, s.puff + s.velPuff));

        // Sleek natural fur lay hugs the head contour smoothly, puffing up when shaken!
        const flutter = isShaking ? Math.sin(elapsed * 42 + s.phase) * 0.42 : 0;
        const outwardLift = 0.2 + s.puff * 0.95;
        const naturalSweepV = -1.18; // sleekly combed downward/outward along the coat

        dirVec
          .copy(s.normal)
          .multiplyScalar(outwardLift)
          .addScaledVector(s.tangentU, s.bendU * 1.45 + flutter)
          .addScaledVector(s.tangentV, naturalSweepV + s.bendV * 1.45)
          .normalize();

        quat.setFromUnitVectors(upVec, dirVec);
        dummy.position.copy(s.pos);
        dummy.quaternion.copy(quat);
        dummy.scale.set(s.width, s.length * (1 + s.puff * 0.45), s.width);
        dummy.updateMatrix();
        furMesh.setMatrixAt(i, dummy.matrix);
      }
      furMesh.instanceMatrix.needsUpdate = true;
    };

    // Initial render for reduced-motion or first frame
    updateFurInstances(0, false);
    renderer.render(scene, camera);

    // One cleanup for both modes: listeners, observers, GPU buffers.
    const cleanup = () => {
      io.disconnect();
      ro.disconnect();
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('pointerleave', onPointerLeave);
      renderer.domElement.removeEventListener('click', onClick);
      renderer.domElement.removeEventListener('touchstart', onTouchStart);
      renderer.domElement.removeEventListener('touchmove', onTouchMove);
      furMesh.dispose();
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
    };
    if (reducedMotion) return cleanup;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (!visible) return;

      const t = clock.getElapsedTime();
      const shakeAge = t - shakeTime;
      const isShaking = shakeAge >= 0 && shakeAge < 1.35;

      // Decay stroking energy gently when cursor stops moving
      strokeEnergy = Math.max(0, strokeEnergy - 0.008);
      if (strokeEnergy < 0.25) setIsStrokingUI(false);

      // 1. Head Orientation: rapid teased shake OR affectionate lean into cursor stroke!
      let targetRotY = hoveringCat ? ndc.x * 0.34 : Math.sin(t * 0.65) * 0.14;
      let targetRotX = hoveringCat ? -ndc.y * 0.26 - strokeEnergy * 0.1 : Math.cos(t * 0.5) * 0.06;
      let targetRotZ = hoveringCat ? -ndc.x * 0.12 * (0.5 + strokeEnergy) : Math.sin(t * 0.45) * 0.04;

      if (isShaking) {
        const decay = Math.exp(-shakeAge * 3.1);
        const rapidShake = Math.sin(shakeAge * 36) * decay;
        targetRotY = rapidShake * 0.68;
        targetRotZ = Math.cos(shakeAge * 30) * decay * 0.28;
        targetRotX = -0.14 * decay;
      }

      const lerpRate = isShaking ? 0.38 : 0.085;
      headGroup.rotation.y += (targetRotY - headGroup.rotation.y) * lerpRate;
      headGroup.rotation.x += (targetRotX - headGroup.rotation.x) * lerpRate;
      headGroup.rotation.z += (targetRotZ - headGroup.rotation.z) * lerpRate;
      headGroup.position.y = Math.sin(t * 1.4) * 0.06 + (isShaking ? Math.abs(Math.sin(shakeAge * 36)) * 0.06 * Math.exp(-shakeAge * 3) : 0);

      // 2. Ear animations (flatten during teased shake, happy slight droop during pets, occasional twitch)
      const earTwitch = Math.sin(t * 5.2) > 0.96 ? 0.14 : 0;
      const shakeEarFlap = isShaking ? Math.sin(shakeAge * 36) * Math.exp(-shakeAge * 2.8) * 0.35 : 0;
      const petFold = strokeEnergy * 0.16;
      leftEar.rotation.z = 0.36 + petFold + shakeEarFlap + earTwitch;
      rightEar.rotation.z = -0.36 - petFold + shakeEarFlap;

      // Whisker vibration during shake or purring
      const whiskerWiggle = isShaking
        ? Math.sin(shakeAge * 45) * Math.exp(-shakeAge * 3) * 0.22
        : strokeEnergy * Math.sin(t * 22) * 0.04;
      whiskerGroupL.rotation.z = whiskerWiggle;
      whiskerGroupR.rotation.z = -whiskerWiggle;

      // 3. Expressive Eye States (Teased > < | Happy ^ ^ | Blinking | Open curious)
      const blinkCycle = t % 4.4;
      const isBlinking = blinkCycle > 4.26;

      if (isShaking && shakeAge < 1.05) {
        openEyesGroup.visible = false;
        happyEyesGroup.visible = false;
        teasedEyesGroup.visible = true;
      } else if (strokeEnergy > 0.45) {
        openEyesGroup.visible = false;
        happyEyesGroup.visible = true;
        teasedEyesGroup.visible = false;
      } else {
        openEyesGroup.visible = true;
        happyEyesGroup.visible = false;
        teasedEyesGroup.visible = false;
        const scaleY = isBlinking ? 0.12 : 1.0;
        leftEye.scale.y += (scaleY - leftEye.scale.y) * 0.4;
        rightEye.scale.y += (scaleY - rightEye.scale.y) * 0.4;
      }

      // 4. Step 580+ 3D fur tufts
      updateFurInstances(t, isShaking);

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      cleanup();
    };
  }, []);

  return (
    <div className="relative flex flex-col items-center justify-center">
      {/* Live pixel reaction bubble when stroked or teased */}
      <div className="pointer-events-none h-7">
        {moodText && (
          <span className="font-pixel inline-block rounded-lg border-2 border-[#71463B] bg-[#FFFDFB] px-3 py-0.5 text-xs font-bold text-[#3D231B] shadow-[3px_3px_0px_0px_#F2BD91]">
            {moodText}
          </span>
        )}
      </div>

      <div
        ref={containerRef}
        className="h-[260px] w-full max-w-[320px] sm:h-[360px] sm:max-w-[420px]"
      />

      <div className="mt-1 flex flex-wrap items-center justify-center gap-2.5">
        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8F5A4B]">
          {reducedMotion
            ? 'Click the cat to say hi'
            : isStrokingUI
              ? 'Purring, fur brushed!'
              : 'Stroke fur to pet · Click to tease'}
        </p>
        <button
          type="button"
          onClick={() => teaseTriggerRef.current()}
          className="cursor-pointer rounded-lg border border-[#71463B]/40 bg-[#FCE8D5] px-2.5 py-1 font-mono text-[10px] font-bold uppercase text-[#3D231B] transition-colors hover:border-[#71463B] hover:bg-[#F2BD91]"
        >
          Boop Nose
        </button>
      </div>
    </div>
  );
}
