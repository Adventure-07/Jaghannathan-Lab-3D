import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { BACTERIA_HOTSPOTS, type BacterialHotspot } from '../data/bacteriaNodes';

interface BacteriaLabCanvasProps {
  selectedHotspot: BacterialHotspot | null;
  onSelectHotspot: (spot: BacterialHotspot) => void;
  resetSignal: number;
  showPins: boolean;
}

interface HotspotVisual {
  spot: BacterialHotspot;
  group: THREE.Group;
  hitMesh: THREE.Mesh;
  coreMesh: THREE.Mesh;
  ringMesh: THREE.Mesh;
  worldPos: THREE.Vector3;
}

const OVERVIEW_CAM_POS = new THREE.Vector3(0.0, 1.25, 11.4);
const OVERVIEW_TARGET = new THREE.Vector3(0, 0, 0);

export function BacteriaLabCanvas({
  selectedHotspot,
  onSelectHotspot,
  resetSignal,
  showPins,
}: BacteriaLabCanvasProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const pinRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const selectedRef = useRef<BacterialHotspot | null>(selectedHotspot);
  const onSelectRef = useRef(onSelectHotspot);

  const cameraGoalRef = useRef<{
    active: boolean;
    camPos: THREE.Vector3;
    target: THREE.Vector3;
  }>({
    active: false,
    camPos: OVERVIEW_CAM_POS.clone(),
    target: OVERVIEW_TARGET.clone(),
  });

  const [hoveredSpot, setHoveredSpot] = useState<BacterialHotspot | null>(null);
  const [webglError, setWebglError] = useState(false);

  selectedRef.current = selectedHotspot;
  onSelectRef.current = onSelectHotspot;

  useEffect(() => {
    if (!selectedHotspot) return;
    const spotPos = new THREE.Vector3(...selectedHotspot.position);
    const offset = new THREE.Vector3(...selectedHotspot.cameraOffset);
    const desktopShift = window.innerWidth >= 1024 ? 0.65 : 0;
    const target = spotPos.clone().add(new THREE.Vector3(desktopShift, 0, 0));
    const camPos = spotPos.clone().add(offset);
    cameraGoalRef.current = {
      active: true,
      camPos,
      target,
    };
  }, [selectedHotspot]);

  useEffect(() => {
    if (resetSignal === 0) return;
    cameraGoalRef.current = {
      active: true,
      camPos: OVERVIEW_CAM_POS.clone(),
      target: OVERVIEW_TARGET.clone(),
    };
  }, [resetSignal]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglError(true);
      return;
    }

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      45,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.copy(OVERVIEW_CAM_POS);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.065;
    controls.enablePan = false;
    controls.minDistance = 2.6;
    controls.maxDistance = 17;
    controls.rotateSpeed = 0.78;
    controls.zoomSpeed = 0.85;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 0.48;
    controls.target.copy(OVERVIEW_TARGET);

    const stopFlightOnUserInteract = () => {
      cameraGoalRef.current.active = false;
    };
    controls.addEventListener('start', stopFlightOnUserInteract);

    // Sculptural Daylight Lab Lighting
    scene.add(new THREE.AmbientLight(0xfff7ed, 1.5));

    const keyWarm = new THREE.DirectionalLight(0xffffff, 2.1);
    keyWarm.position.set(6, 9, 8);
    scene.add(keyWarm);

    const amberLight = new THREE.PointLight(0xf97316, 42, 42);
    amberLight.position.set(-7, 5, 6);
    scene.add(amberLight);

    const emeraldFill = new THREE.PointLight(0x14b8a6, 26, 40);
    emeraldFill.position.set(6, -5, -6);
    scene.add(emeraldFill);

    const dnaAssembly = new THREE.Group();
    dnaAssembly.rotation.z = -0.18;
    scene.add(dnaAssembly);

    // 1. Subtle Glass Molecular Orbital Gyro Rings framing the 3D DNA Double Helix
    const gyroMat = new THREE.MeshPhysicalMaterial({
      color: 0xfdba74,
      emissive: 0xf97316,
      emissiveIntensity: 0.1,
      roughness: 0.12,
      transmission: 0.6,
      transparent: true,
      opacity: 0.35,
      clearcoat: 1.0,
    });
    const gyroA = new THREE.Mesh(new THREE.TorusGeometry(4.35, 0.025, 14, 120), gyroMat);
    gyroA.rotation.x = Math.PI / 2.6;
    gyroA.rotation.y = 0.35;
    const gyroB = new THREE.Mesh(new THREE.TorusGeometry(4.65, 0.02, 14, 120), gyroMat);
    gyroB.rotation.x = -Math.PI / 3.1;
    gyroB.rotation.y = -0.4;
    dnaAssembly.add(gyroA, gyroB);
    const flagellaMeshes: Array<{ mesh: THREE.Mesh; phase: number }> = [
      { mesh: gyroA, phase: 0 },
      { mesh: gyroB, phase: 1.5 },
    ];

    // 2. Hero Sculptural 3D DNA Double Helix (Primary Centerpiece!)
    const dnaMatA = new THREE.MeshPhysicalMaterial({
      color: 0xea580c,
      emissive: 0xc2410c,
      emissiveIntensity: 0.26,
      roughness: 0.09,
      metalness: 0.08,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
    });
    const dnaMatB = new THREE.MeshPhysicalMaterial({
      color: 0x0d9488,
      emissive: 0x0f766e,
      emissiveIntensity: 0.24,
      roughness: 0.09,
      metalness: 0.08,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
    });

    const dnaPtsA: THREE.Vector3[] = [];
    const dnaPtsB: THREE.Vector3[] = [];
    const dnaSteps = 64;
    const dnaLength = 7.8;
    const dnaRadius = 1.28;
    const dnaTurns = 2.45;

    for (let i = 0; i <= dnaSteps; i++) {
      const t = i / dnaSteps;
      const angle = t * Math.PI * 2 * dnaTurns;
      const x = (t - 0.5) * dnaLength;
      dnaPtsA.push(new THREE.Vector3(x, Math.cos(angle) * dnaRadius, Math.sin(angle) * dnaRadius));
      dnaPtsB.push(
        new THREE.Vector3(
          x,
          Math.cos(angle + Math.PI) * dnaRadius,
          Math.sin(angle + Math.PI) * dnaRadius
        )
      );
    }

    const curveA = new THREE.CatmullRomCurve3(dnaPtsA);
    const curveB = new THREE.CatmullRomCurve3(dnaPtsB);

    dnaAssembly.add(
      new THREE.Mesh(new THREE.TubeGeometry(curveA, 160, 0.115, 18, false), dnaMatA),
      new THREE.Mesh(new THREE.TubeGeometry(curveB, 160, 0.115, 18, false), dnaMatB)
    );

    // Phosphate Backbone Beads + Two-Tone Nucleotide Base-Pair Rungs (A-T / G-C)
    const phosphateGeo = new THREE.SphereGeometry(0.165, 18, 18);
    const hBondGeo = new THREE.SphereGeometry(0.085, 14, 14);
    const hBondMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      emissive: 0xfbbf24,
      emissiveIntensity: 0.4,
      roughness: 0.1,
      clearcoat: 1.0,
    });

    const pairPalette = [
      [0xf97316, 0x0d9488], // A - T
      [0xf59e0b, 0x0284c7], // G - C
      [0xe11d48, 0x10b981],
    ];

    const totalRungs = 26;
    for (let r = 0; r < totalRungs; r++) {
      const t = (r + 0.5) / totalRungs;
      const pA = curveA.getPointAt(t);
      const pB = curveB.getPointAt(t);
      const mid = new THREE.Vector3().addVectors(pA, pB).multiplyScalar(0.5);

      // Phosphate beads on both strands
      const beadA = new THREE.Mesh(phosphateGeo, dnaMatA);
      beadA.position.copy(pA);
      const beadB = new THREE.Mesh(phosphateGeo, dnaMatB);
      beadB.position.copy(pB);
      dnaAssembly.add(beadA, beadB);

      // Half-rungs meeting at center hydrogen bond
      const [colA, colB] = pairPalette[r % pairPalette.length];
      const halfA = new THREE.Vector3().subVectors(mid, pA);
      const halfB = new THREE.Vector3().subVectors(mid, pB);

      const matHalfA = new THREE.MeshPhysicalMaterial({
        color: colA,
        roughness: 0.18,
        clearcoat: 0.8,
        transparent: true,
        opacity: 0.88,
      });
      const matHalfB = new THREE.MeshPhysicalMaterial({
        color: colB,
        roughness: 0.18,
        clearcoat: 0.8,
        transparent: true,
        opacity: 0.88,
      });

      const cylA = new THREE.Mesh(
        new THREE.CylinderGeometry(0.052, 0.052, halfA.length(), 12),
        matHalfA
      );
      cylA.position.copy(pA).addScaledVector(halfA, 0.5);
      cylA.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), halfA.clone().normalize());

      const cylB = new THREE.Mesh(
        new THREE.CylinderGeometry(0.052, 0.052, halfB.length(), 12),
        matHalfB
      );
      cylB.position.copy(pB).addScaledVector(halfB, 0.5);
      cylB.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), halfB.clone().normalize());

      const bondPearl = new THREE.Mesh(hBondGeo, hBondMat);
      bondPearl.position.copy(mid);

      dnaAssembly.add(cylA, cylB, bondPearl);
    }

    // 3. Interactive Molecular & DNA Hotspot Nodes
    const hotspotVisuals: HotspotVisual[] = [];
    const hitMeshes: THREE.Mesh[] = [];

    BACTERIA_HOTSPOTS.forEach((spot, index) => {
      const group = new THREE.Group();
      group.position.set(...spot.position);
      dnaAssembly.add(group);

      const color = new THREE.Color(spot.color);
      const mat = new THREE.MeshPhysicalMaterial({
        color,
        emissive: color,
        emissiveIntensity: 0.42,
        roughness: 0.14,
        metalness: 0.12,
        clearcoat: 1.0,
      });

      let coreGeo: THREE.BufferGeometry;
      if (spot.kind === 'plasmid') {
        coreGeo = new THREE.TorusGeometry(0.36, 0.075, 16, 42);
      } else if (spot.kind === 'ribosome') {
        coreGeo = new THREE.DodecahedronGeometry(0.28, 1);
      } else if (spot.kind === 'flagellum' || spot.kind === 'receptor') {
        coreGeo = new THREE.OctahedronGeometry(0.32, 1);
      } else {
        coreGeo = new THREE.IcosahedronGeometry(0.3, 2);
      }

      const coreMesh = new THREE.Mesh(coreGeo, mat);
      group.add(coreMesh);

      if (spot.kind === 'ribosome') {
        const satMat = mat.clone();
        const sat = new THREE.Mesh(new THREE.SphereGeometry(0.16, 16, 16), satMat);
        sat.position.set(0.26, 0.16, 0.12);
        group.add(sat);
      }

      const ringGeo = new THREE.TorusGeometry(0.46, 0.022, 12, 48);
      const ringMat = new THREE.MeshBasicMaterial({
        color,
        transparent: true,
        opacity: 0.7,
      });
      const ringMesh = new THREE.Mesh(ringGeo, ringMat);
      ringMesh.rotation.x = Math.PI / 3 + index * 0.25;
      group.add(ringMesh);

      const hitMesh = new THREE.Mesh(
        new THREE.SphereGeometry(0.6, 12, 12),
        new THREE.MeshBasicMaterial({ visible: false })
      );
      hitMesh.userData = { spotId: spot.id };
      group.add(hitMesh);
      hitMeshes.push(hitMesh);

      hotspotVisuals.push({
        spot,
        group,
        hitMesh,
        coreMesh,
        ringMesh,
        worldPos: new THREE.Vector3(),
      });
    });

    // 4. Soft Translucent Bio-Bokeh Depth Spheres (organic glass atmosphere)
    const pCount = 48;
    const bokehGroup = new THREE.Group();
    const palette = [0xf97316, 0xfbbf24, 0x14b8a6, 0xfb7185];
    const orbGeo = new THREE.SphereGeometry(1, 20, 20);
    for (let i = 0; i < pCount; i++) {
      const r = 5.2 + Math.random() * 9.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const orbMat = new THREE.MeshBasicMaterial({
        color: palette[i % palette.length],
        transparent: true,
        opacity: 0.09 + Math.random() * 0.1,
        depthWrite: false,
      });
      const orb = new THREE.Mesh(orbGeo, orbMat);
      const s = 0.12 + Math.random() * 0.34;
      orb.scale.set(s, s, s);
      orb.position.set(
        r * Math.sin(phi) * Math.cos(theta),
        r * Math.sin(phi) * Math.sin(theta),
        r * Math.cos(phi) - 2.5
      );
      bokehGroup.add(orb);
    }
    scene.add(bokehGroup);

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2(-99, -99);
    let downX = 0;
    let downY = 0;
    let hoveredId: string | null = null;

    const updatePointer = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    };

    const onPointerMove = (e: PointerEvent) => {
      updatePointer(e);
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(hitMeshes, false);
      if (hits.length > 0) {
        const hitId = hits[0].object.userData.spotId as string;
        if (hoveredId !== hitId) {
          hoveredId = hitId;
          const found = BACTERIA_HOTSPOTS.find((s) => s.id === hitId) ?? null;
          setHoveredSpot(found);
          renderer.domElement.style.cursor = 'pointer';
        }
      } else if (hoveredId !== null) {
        hoveredId = null;
        setHoveredSpot(null);
        renderer.domElement.style.cursor = 'grab';
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      downX = e.clientX;
      downY = e.clientY;
    };

    const onPointerUp = (e: PointerEvent) => {
      const dist = Math.hypot(e.clientX - downX, e.clientY - downY);
      if (dist > 6) return;
      updatePointer(e);
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(hitMeshes, false);
      if (hits.length > 0) {
        const hitId = hits[0].object.userData.spotId as string;
        const found = BACTERIA_HOTSPOTS.find((s) => s.id === hitId);
        if (found) onSelectRef.current(found);
      }
    };

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    renderer.domElement.style.cursor = 'grab';
    renderer.domElement.addEventListener('pointermove', onPointerMove);
    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointerup', onPointerUp);
    window.addEventListener('resize', onResize);

    const clock = new THREE.Clock();
    let rafId = 0;
    const tempVec = new THREE.Vector3();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      controls.autoRotate = selectedRef.current === null;

      if (cameraGoalRef.current.active) {
        camera.position.lerp(cameraGoalRef.current.camPos, 0.075);
        controls.target.lerp(cameraGoalRef.current.target, 0.085);
        if (
          camera.position.distanceTo(cameraGoalRef.current.camPos) < 0.03 &&
          controls.target.distanceTo(cameraGoalRef.current.target) < 0.03
        ) {
          cameraGoalRef.current.active = false;
        }
      }

      controls.update();

      dnaAssembly.position.y = Math.sin(t * 0.7) * 0.08;
      flagellaMeshes.forEach((f, idx) => {
        f.mesh.rotation.z = t * (idx === 0 ? 0.12 : -0.09);
      });

      bokehGroup.rotation.y = t * 0.022;
      bokehGroup.rotation.x = Math.sin(t * 0.15) * 0.05;

      const width = window.innerWidth;
      const height = window.innerHeight;

      hotspotVisuals.forEach((vis, i) => {
        const isSel = selectedRef.current?.id === vis.spot.id;
        const isHov = hoveredId === vis.spot.id;
        const targetScale = isSel ? 1.45 : isHov ? 1.28 : 1 + Math.sin(t * 2.4 + i) * 0.06;

        vis.coreMesh.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.15);
        vis.coreMesh.rotation.y += 0.015;
        vis.coreMesh.rotation.x += 0.008;
        vis.ringMesh.rotation.z += 0.022;
        const rScale = isSel ? 1.55 : isHov ? 1.32 : 1;
        vis.ringMesh.scale.lerp(new THREE.Vector3(rScale, rScale, rScale), 0.15);

        const pinEl = pinRefs.current[vis.spot.id];
        if (pinEl) {
          vis.group.getWorldPosition(vis.worldPos);
          tempVec.copy(vis.worldPos).project(camera);

          const behindCamera = tempVec.z > 1;
          const x = (tempVec.x * 0.5 + 0.5) * width;
          const y = (-tempVec.y * 0.5 + 0.5) * height;
          const distToCam = camera.position.distanceTo(vis.worldPos);
          const occludedByPanel =
            selectedRef.current !== null && width >= 1024 && x > width - 540;

          if (behindCamera || occludedByPanel || x < 24 || x > width - 24 || y < 64 || y > height - 74) {
            pinEl.style.opacity = '0';
            pinEl.style.pointerEvents = 'none';
          } else {
            const depthOpacity = Math.max(0.65, Math.min(1, 1.35 - distToCam * 0.05));
            pinEl.style.opacity = isSel ? '1' : String(depthOpacity);
            pinEl.style.pointerEvents = 'auto';
            pinEl.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -135%)`;
          }
        }
      });

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      controls.removeEventListener('start', stopFlightOnUserInteract);
      controls.dispose();
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
    };
  }, []);

  if (webglError) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-orange-50 text-stone-700 p-6 text-center">
        WebGL 3D view is unavailable in this browser environment. Switch to All Details to inspect all portfolio regions.
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-0">
      {/* Organic Silk-Wave & Bio-Bokeh Backdrop (replaces square graph grid) */}
      <div className="fixed inset-0 pointer-events-none biolab-grid" />
      <svg
        className="fixed inset-0 w-full h-full pointer-events-none opacity-45"
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="silkA" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fb923c" stopOpacity="0.22" />
            <stop offset="50%" stopColor="#f59e0b" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#14b8a6" stopOpacity="0.16" />
          </linearGradient>
        </defs>
        <path
          d="M-80 680 C 260 510, 560 820, 940 610 C 1220 455, 1380 540, 1520 420"
          fill="none"
          stroke="url(#silkA)"
          strokeWidth="2.5"
        />
        <path
          d="M-60 260 C 310 410, 650 110, 1010 290 C 1260 415, 1390 250, 1520 310"
          fill="none"
          stroke="url(#silkA)"
          strokeWidth="2"
        />
        <circle cx="240" cy="700" r="210" fill="none" stroke="#fdba74" strokeOpacity="0.22" strokeWidth="1.2" />
        <circle cx="1180" cy="210" r="260" fill="none" stroke="#5eead4" strokeOpacity="0.18" strokeWidth="1.2" />
      </svg>
      <div className="fixed -top-24 -left-24 w-96 h-96 rounded-full bg-orange-300/25 blur-3xl pointer-events-none bio-orb-slow" />
      <div className="fixed -bottom-24 -right-24 w-[28rem] h-[28rem] rounded-full bg-teal-300/15 blur-3xl pointer-events-none bio-orb-slow" />
      <div ref={mountRef} className="relative z-[1] w-full h-full" />

      {showPins && (
        <div className="fixed inset-0 pointer-events-none z-10 overflow-hidden">
          {BACTERIA_HOTSPOTS.map((spot) => {
            const isSelected = selectedHotspot?.id === spot.id;
            const isHovered = hoveredSpot?.id === spot.id;
            return (
              <button
                key={spot.id}
                ref={(el) => {
                  pinRefs.current[spot.id] = el;
                }}
                type="button"
                onClick={() => onSelectHotspot(spot)}
                className={`absolute top-0 left-0 pointer-events-auto transition-[border-color,background-color] duration-200 rounded-full px-2.5 py-1 text-[11px] font-mono-tech flex items-center gap-1.5 cursor-pointer shadow-md backdrop-blur-md ${
                  isSelected
                    ? 'bg-orange-600 text-white border border-orange-950/20 font-semibold shadow-orange-500/30'
                    : isHovered
                      ? 'bg-white text-stone-900 border border-orange-500'
                      : 'bg-white/95 text-stone-800 border border-orange-300/70 hover:border-orange-500'
                }`}
                style={{ opacity: 0 }}
              >
                <span
                  className="w-2 h-2 rounded-full shrink-0"
                  style={{
                    backgroundColor: isSelected ? '#ffffff' : spot.color,
                  }}
                />
                <span className="whitespace-nowrap">{spot.organelleName.split(' — ')[0]}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
