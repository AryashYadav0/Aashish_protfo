import { useEffect, useRef } from "react";
import * as THREE from "three";
import { useFinePointer, useReducedMotion } from "../hooks/useMotion";

function createStarGeometry(points = 5, outer = 1, inner = 0.44): THREE.BufferGeometry {
  const pts: THREE.Vector3[] = [];
  const total = points * 2;
  for (let i = 0; i < total; i++) {
    const r = i % 2 === 0 ? outer : inner;
    const a = (i / total) * Math.PI * 2 - Math.PI / 2;
    pts.push(new THREE.Vector3(Math.cos(a) * r, Math.sin(a) * r, 0));
  }
  return new THREE.BufferGeometry().setFromPoints(pts);
}

function createDiamondRing(radius = 1): THREE.BufferGeometry {
  const pts: THREE.Vector3[] = [];
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    pts.push(new THREE.Vector3(Math.cos(a) * radius, Math.sin(a) * radius, 0));
  }
  const geo = new THREE.BufferGeometry().setFromPoints(pts);
  return geo;
}

// Deterministic pseudo-random so layout & reduced-motion frame are always composed nicely
function mulberry32(seed: number) {
  return function () {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

interface ShapeItem {
  obj: THREE.Object3D;
  speed: number;
  rotX: number;
  rotY: number;
  driftPhase: number;
  baseX: number;
  baseY: number;
}

export function Starfield() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const finePointer = useFinePointer();

  useEffect(() => {
    const container = wrapRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    } catch {
      // WebGL unavailable — CSS drawing marks on container still keep the hero composed
      return;
    }

    renderer.setClearColor(0x000000, 0);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.domElement.className = "block h-full w-full";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(48, 1, 0.1, 160);
    camera.position.set(0, 0, 20);

    const group = new THREE.Group();
    scene.add(group);

    const palette = {
      cocoa: 0x2e221b,
      maroon: 0x6d2628,
      forest: 0x2c4b3b,
      terra: 0xbc5a37,
    };

    const materials = [
      new THREE.LineBasicMaterial({ color: palette.cocoa, transparent: true, opacity: 0.62 }),
      new THREE.LineBasicMaterial({ color: palette.maroon, transparent: true, opacity: 0.78 }),
      new THREE.LineBasicMaterial({ color: palette.forest, transparent: true, opacity: 0.78 }),
      new THREE.LineBasicMaterial({ color: palette.cocoa, transparent: true, opacity: 0.38 }),
    ];
    const fillMats = [
      new THREE.MeshBasicMaterial({ color: palette.maroon }),
      new THREE.MeshBasicMaterial({ color: palette.forest }),
      new THREE.MeshBasicMaterial({ color: palette.cocoa }),
      new THREE.MeshBasicMaterial({ color: palette.terra }),
    ];

    const disposables: { dispose: () => void }[] = [...materials, ...fillMats];

    // Prebuild wireframe edge geometries
    const tetGeo = new THREE.EdgesGeometry(new THREE.TetrahedronGeometry(1, 0));
    const octGeo = new THREE.EdgesGeometry(new THREE.OctahedronGeometry(1, 0));
    const icoGeo = new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(1, 0));
    const boxGeo = new THREE.EdgesGeometry(new THREE.BoxGeometry(1.25, 1.25, 1.25));
    const star5Geo = createStarGeometry(5, 1.3, 0.52);
    const star4Geo = createStarGeometry(4, 1.2, 0.3);
    const hexGeo = createDiamondRing(1.1);

    disposables.push(tetGeo, octGeo, icoGeo, boxGeo, star5Geo, star4Geo, hexGeo);

    const outlineGeos = [tetGeo, octGeo, icoGeo, boxGeo, star5Geo, star4Geo, hexGeo];
    const solidGeos = [
      new THREE.OctahedronGeometry(0.28, 0),
      new THREE.TetrahedronGeometry(0.32, 0),
      new THREE.BoxGeometry(0.34, 0.34, 0.34),
      new THREE.CircleGeometry(0.22, 16),
    ];
    disposables.push(...solidGeos);

    const rand = mulberry32(20260417);
    const items: ShapeItem[] = [];
    const count = 64;

    for (let i = 0; i < count; i++) {
      const isSolid = i % 5 === 4;
      let obj: THREE.Object3D;
      if (isSolid) {
        const g = solidGeos[i % solidGeos.length];
        const m = fillMats[i % fillMats.length];
        obj = new THREE.Mesh(g, m);
        obj.scale.setScalar(0.7 + rand() * 0.9);
      } else {
        const g = outlineGeos[i % outlineGeos.length];
        const m = materials[i % materials.length];
        const lines = i % outlineGeos.length === 4 || i % outlineGeos.length === 5 ? new THREE.LineLoop(g, m) : new THREE.LineSegments(g, m);
        obj = lines;
        const scale = 0.65 + rand() * 1.55;
        obj.scale.setScalar(scale);
      }

      // Spread wide so shapes frame the cream panel and fill edges on ultrawide monitors
      const angle = rand() * Math.PI * 2;
      const radius = 4.5 + rand() * 17;
      const baseX = Math.cos(angle) * radius * 1.25;
      const baseY = Math.sin(angle) * radius * 0.78;
      const z = -62 + rand() * 74;

      obj.position.set(baseX, baseY, z);
      obj.rotation.set(rand() * Math.PI, rand() * Math.PI, rand() * Math.PI);
      group.add(obj);

      items.push({
        obj,
        speed: 3.2 + rand() * 5.5,
        rotX: (rand() - 0.5) * 0.9,
        rotY: (rand() - 0.5) * 1.1,
        driftPhase: rand() * Math.PI * 2,
        baseX,
        baseY,
      });
    }

    // A few faint concentric drafting circles far in the distance for depth reference
    const ringMat = new THREE.LineBasicMaterial({ color: palette.cocoa, transparent: true, opacity: 0.14 });
    disposables.push(ringMat);
    for (let r = 0; r < 3; r++) {
      const curve = new THREE.EllipseCurve(0, 0, 14 + r * 9, 14 + r * 9, 0, Math.PI * 2, false, 0);
      const pts = curve.getPoints(128).map((p) => new THREE.Vector3(p.x, p.y, 0));
      const g = new THREE.BufferGeometry().setFromPoints(pts);
      disposables.push(g);
      const ring = new THREE.LineLoop(g, ringMat);
      ring.position.z = -55 - r * 3;
      scene.add(ring);
    }

    const pointer = { tx: 0, ty: 0, x: 0, y: 0 };
    let width = 1;
    let height = 1;

    const applySize = () => {
      const rect = container.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      // Keep stars comfortably framed on narrow portrait phones
      camera.fov = width < 640 ? 62 : width < 1024 ? 54 : 48;
      camera.updateProjectionMatrix();
    };
    applySize();

    const renderStill = () => {
      camera.position.set(0, 0, 20);
      camera.lookAt(0, 0, -12);
      renderer.render(scene, camera);
    };

    if (reduced) {
      // Render exactly one crisp, still composition
      renderStill();
      const ro = new ResizeObserver(() => {
        applySize();
        renderStill();
      });
      ro.observe(container);
      return () => {
        ro.disconnect();
        disposables.forEach((d) => d.dispose());
        renderer.dispose();
        renderer.domElement.remove();
      };
    }

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      pointer.tx = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.ty = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    let visible = true;
    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.01 }
    );
    io.observe(container);

    let raf = 0;
    let last = performance.now();
    let elapsed = 0;

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      if (!visible || document.hidden) return;

      elapsed += dt;

      // Touch devices drift on their own; mouse/trackpad steers with damping
      if (!finePointer) {
        pointer.tx = Math.sin(elapsed * 0.28) * 0.75;
        pointer.ty = Math.cos(elapsed * 0.21) * 0.52;
      }

      const damp = 1 - Math.exp(-dt * 2.8);
      pointer.x += (pointer.tx - pointer.x) * damp;
      pointer.y += (pointer.ty - pointer.y) * damp;

      camera.position.x = pointer.x * 3.6;
      camera.position.y = pointer.y * 2.4;
      camera.lookAt(pointer.x * 1.1, pointer.y * 0.8, -12);

      group.rotation.y = -pointer.x * 0.2;
      group.rotation.x = pointer.y * 0.14;

      for (const item of items) {
        const p = item.obj.position;
        p.z += item.speed * dt;
        p.x = item.baseX + Math.sin(elapsed * 0.45 + item.driftPhase) * 0.9;
        p.y = item.baseY + Math.cos(elapsed * 0.38 + item.driftPhase) * 0.7;
        item.obj.rotation.x += item.rotX * dt;
        item.obj.rotation.y += item.rotY * dt;

        if (p.z > camera.position.z + 2) {
          p.z = -64 - Math.random() * 8;
        }
      }

      renderer.render(scene, camera);
    };

    raf = requestAnimationFrame(tick);

    const ro = new ResizeObserver(() => applySize());
    ro.observe(container);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [reduced, finePointer]);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Crisp SVG dot-grid paper sheet — no gradients */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg width='32' height='32' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='2' cy='2' r='1' fill='%23261C16' fill-opacity='0.13'/%3E%3C/svg%3E\")",
        }}
      />
      <div ref={wrapRef} className="absolute inset-0" />
    </div>
  );
}
