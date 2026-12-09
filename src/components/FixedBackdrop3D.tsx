import { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Fixed atmospheric + Three.js 3D viewport backdrop.
 * Stays locked to the viewport (position: fixed) while every content section
 * glides, scales, and translates across it during scroll.
 */
export function FixedBackdrop3D() {
  const hostRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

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
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.setAttribute('aria-hidden', 'true');
    host.innerHTML = '';
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const w = Math.max(host.clientWidth, 320);
    const h = Math.max(host.clientHeight, 320);
    const camera = new THREE.PerspectiveCamera(46, w / h, 0.1, 80);
    camera.position.set(0, 0, 12);
    renderer.setSize(w, h, false);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // Architectural 3D wireframe shapes in the "I'm ok!" cat palette
    const disposables: { dispose: () => void }[] = [];
    const shapes: { mesh: THREE.LineSegments; rx: number; ry: number; yBase: number; phase: number }[] = [];

    const specs = [
      { geo: new THREE.IcosahedronGeometry(1.75, 0), pos: [-6.4, 2.8, -3.5], color: 0xd6885e, op: 0.24 },
      { geo: new THREE.OctahedronGeometry(1.25, 0), pos: [6.2, -2.4, -2.5], color: 0x71463b, op: 0.2 },
      { geo: new THREE.TorusGeometry(1.4, 0.04, 8, 48), pos: [-5.2, -3.1, -4.2], color: 0xb38370, op: 0.22 },
      { geo: new THREE.DodecahedronGeometry(1.45, 0), pos: [5.6, 3.2, -4.0], color: 0xf2bd91, op: 0.36 },
    ];

    specs.forEach((s, idx) => {
      const edges = new THREE.EdgesGeometry(s.geo);
      const mat = new THREE.LineBasicMaterial({ color: s.color, transparent: true, opacity: s.op });
      const line = new THREE.LineSegments(edges, mat);
      line.position.set(s.pos[0], s.pos[1], s.pos[2]);
      rootGroup.add(line);
      shapes.push({
        mesh: line,
        rx: 0.06 + idx * 0.025,
        ry: 0.09 + idx * 0.02,
        yBase: s.pos[1],
        phase: idx * 1.5,
      });
      disposables.push(s.geo, edges, mat);
    });

    // Subtle floating ambient dust field in apricot, terracotta & espresso
    const count = 160;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const palette = [
      new THREE.Color(0xf2bd91),
      new THREE.Color(0xd6885e),
      new THREE.Color(0x71463b),
      new THREE.Color(0x9acbc4),
    ];

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 24;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 14;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 10 - 2;
      const c = palette[i % palette.length];
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    pGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    const pMat = new THREE.PointsMaterial({
      size: 0.07,
      vertexColors: true,
      transparent: true,
      opacity: 0.55,
    });
    const points = new THREE.Points(pGeo, pMat);
    rootGroup.add(points);
    disposables.push(pGeo, pMat);

    // Track scroll progress & pointer for smooth fixed-stage depth response
    let scrollRatio = 0;
    const pointer = { x: 0, y: 0 };

    const onScroll = () => {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      scrollRatio = Math.min(1, Math.max(0, window.scrollY / max));
    };
    const onPointerMove = (e: PointerEvent) => {
      pointer.x = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    onScroll();

    const ro = new ResizeObserver(() => {
      const nw = Math.max(host.clientWidth, 320);
      const nh = Math.max(host.clientHeight, 320);
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh, false);
    });
    ro.observe(host);

    const clock = new THREE.Clock();
    let rafId = 0;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      // Subtle fixed camera response to scroll progress + mouse parallax
      const targetCamX = pointer.x * 0.45;
      const targetCamY = -pointer.y * 0.3;
      const targetRotY = scrollRatio * 0.55;
      const targetRotX = scrollRatio * 0.22;

      camera.position.x += (targetCamX - camera.position.x) * 0.04;
      camera.position.y += (targetCamY - camera.position.y) * 0.04;
      rootGroup.rotation.y += (targetRotY - rootGroup.rotation.y) * 0.05;
      rootGroup.rotation.x += (targetRotX - rootGroup.rotation.x) * 0.05;

      points.rotation.y = t * 0.025;
      for (const s of shapes) {
        s.mesh.rotation.x = t * s.rx;
        s.mesh.rotation.y = t * s.ry;
        s.mesh.position.y = s.yBase + Math.sin(t * 0.65 + s.phase) * 0.35;
      }

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointermove', onPointerMove);
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
    };
  }, []);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Fixed warm cream + ice-mint + ginger studio atmosphere */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 18%, rgba(242, 189, 145, 0.34) 0%, rgba(255, 253, 251, 0.92) 44%, rgba(235, 244, 243, 0.88) 100%)',
        }}
      />

      {/* Fixed architectural micro-grid */}
      <div
        className="absolute inset-0 opacity-65"
        style={{
          backgroundSize: '40px 40px',
          backgroundImage:
            'linear-gradient(to right, rgba(113, 70, 59, 0.055) 1px, transparent 1px), linear-gradient(to bottom, rgba(113, 70, 59, 0.055) 1px, transparent 1px)',
        }}
      />

      {/* Fixed 3D perspective studio floor horizon */}
      <div className="perspective-floor absolute bottom-[-18vh] left-[-25vw] right-[-25vw] h-[54vh] opacity-70" />

      {/* Fixed Three.js 3D geometric layer */}
      <div ref={hostRef} className="absolute inset-0" />
    </div>
  );
}
