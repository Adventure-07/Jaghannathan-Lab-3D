import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { SPECIMEN_PROJECTS, type SpecimenProject } from '../data/portfolioData';

export type SpecimenViewMode = 'dna' | 'cluster';

interface HelixLabCanvasProps {
  selectedId: string | null;
  onSelectSpecimen: (project: SpecimenProject) => void;
  viewMode: SpecimenViewMode;
  interactiveRegionRef?: React.RefObject<HTMLDivElement | null>;
}

interface NodeMeshRecord {
  mesh: THREE.Mesh;
  ring: THREE.Mesh;
  project: SpecimenProject;
  baseScale: number;
}

export function HelixLabCanvas({
  selectedId,
  onSelectSpecimen,
  viewMode,
}: HelixLabCanvasProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const selectedIdRef = useRef<string | null>(selectedId);
  const viewModeRef = useRef<SpecimenViewMode>(viewMode);
  const onSelectRef = useRef(onSelectSpecimen);

  const [hoveredProject, setHoveredProject] = useState<{
    project: SpecimenProject;
    x: number;
    y: number;
  } | null>(null);
  const [webglUnsupported, setWebglUnsupported] = useState(false);

  selectedIdRef.current = selectedId;
  viewModeRef.current = viewMode;
  onSelectRef.current = onSelectSpecimen;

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
      setWebglUnsupported(true);
      return;
    }

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x030812, 0.042);

    const camera = new THREE.PerspectiveCamera(
      44,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.set(0, 0.2, 13.5);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // Lighting — bioluminescent lab setup
    const ambient = new THREE.AmbientLight(0x93c5fd, 0.8);
    scene.add(ambient);

    const keyLight = new THREE.PointLight(0x38bdf8, 42, 40);
    keyLight.position.set(6, 7, 8);
    scene.add(keyLight);

    const tealLight = new THREE.PointLight(0x2dd4bf, 36, 40);
    tealLight.position.set(-7, -5, 6);
    scene.add(tealLight);

    const rimLight = new THREE.DirectionalLight(0xa5b4fc, 1.8);
    rimLight.position.set(0, 8, -8);
    scene.add(rimLight);

    // Main lab vessel group — shifted slightly right on wide screens for split hero balance
    const labGroup = new THREE.Group();
    scene.add(labGroup);

    // Outer translucent glass bio-cylinder containment aura
    const glassChamberGeo = new THREE.CylinderGeometry(4.15, 4.15, 11.4, 48, 1, true);
    const glassChamberMat = new THREE.MeshPhysicalMaterial({
      color: 0xbae6fd,
      transparent: true,
      opacity: 0.08,
      roughness: 0.08,
      metalness: 0.05,
      transmission: 0.72,
      ior: 1.45,
      thickness: 0.5,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const glassChamber = new THREE.Mesh(glassChamberGeo, glassChamberMat);
    labGroup.add(glassChamber);

    // Subtle glass rings around the chamber
    const chamberRingMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.22,
    });
    [-5.5, 0, 5.5].forEach((y) => {
      const ringGeo = new THREE.TorusGeometry(4.18, 0.018, 12, 96);
      const ringMesh = new THREE.Mesh(ringGeo, chamberRingMat);
      ringMesh.rotation.x = Math.PI / 2;
      ringMesh.position.y = y;
      labGroup.add(ringMesh);
    });

    // DNA Double Helix Assembly
    const dnaGroup = new THREE.Group();
    labGroup.add(dnaGroup);

    const glassStrandMatA = new THREE.MeshPhysicalMaterial({
      color: 0x7dd3fc,
      emissive: 0x0284c7,
      emissiveIntensity: 0.35,
      roughness: 0.12,
      metalness: 0.1,
      transmission: 0.65,
      transparent: true,
      opacity: 0.88,
      ior: 1.48,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
    });

    const glassStrandMatB = new THREE.MeshPhysicalMaterial({
      color: 0x5eead4,
      emissive: 0x0d9488,
      emissiveIntensity: 0.35,
      roughness: 0.12,
      metalness: 0.1,
      transmission: 0.65,
      transparent: true,
      opacity: 0.88,
      ior: 1.48,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
    });

    const steps = 40;
    const heightSpan = 9.8;
    const radius = 1.95;
    const turns = 2.15;

    const ptsA: THREE.Vector3[] = [];
    const ptsB: THREE.Vector3[] = [];

    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const angle = t * Math.PI * 2 * turns;
      const y = (t - 0.5) * heightSpan;
      ptsA.push(new THREE.Vector3(Math.cos(angle) * radius, y, Math.sin(angle) * radius));
      ptsB.push(
        new THREE.Vector3(
          Math.cos(angle + Math.PI) * radius,
          y,
          Math.sin(angle + Math.PI) * radius
        )
      );
    }

    const curveA = new THREE.CatmullRomCurve3(ptsA);
    const curveB = new THREE.CatmullRomCurve3(ptsB);

    const tubeA = new THREE.Mesh(
      new THREE.TubeGeometry(curveA, 120, 0.115, 16, false),
      glassStrandMatA
    );
    const tubeB = new THREE.Mesh(
      new THREE.TubeGeometry(curveB, 120, 0.115, 16, false),
      glassStrandMatB
    );
    dnaGroup.add(tubeA, tubeB);

    // Base-pair glass rungs + 8 Interactive Specimen Data Capsules INSIDE the helix
    const rungGlassMat = new THREE.MeshPhysicalMaterial({
      color: 0xe0f2fe,
      transparent: true,
      opacity: 0.34,
      roughness: 0.15,
      metalness: 0.05,
    });

    const nodeRecords: NodeMeshRecord[] = [];
    const interactiveMeshes: THREE.Mesh[] = [];
    const totalRungs = 16;

    for (let r = 0; r < totalRungs; r++) {
      const t = (r + 0.8) / (totalRungs + 0.6);
      const pA = curveA.getPointAt(t);
      const pB = curveB.getPointAt(t);
      const mid = new THREE.Vector3().addVectors(pA, pB).multiplyScalar(0.5);
      const dir = new THREE.Vector3().subVectors(pB, pA);
      const len = dir.length();

      const rungGeo = new THREE.CylinderGeometry(0.038, 0.038, len, 12);
      const rung = new THREE.Mesh(rungGeo, rungGlassMat);
      rung.position.copy(mid);
      rung.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize());
      dnaGroup.add(rung);

      // Attach a Specimen Data Capsule inside every 2nd rung (8 specimens total)
      if (r % 2 === 0 && r / 2 < SPECIMEN_PROJECTS.length) {
        const project = SPECIMEN_PROJECTS[r / 2];
        const color = new THREE.Color(project.accentColor);

        // Glowing specimen core inside glass shell
        const coreGeo = new THREE.IcosahedronGeometry(0.27, 2);
        const coreMat = new THREE.MeshPhysicalMaterial({
          color,
          emissive: color,
          emissiveIntensity: 0.65,
          roughness: 0.16,
          metalness: 0.15,
          clearcoat: 1.0,
        });
        const coreMesh = new THREE.Mesh(coreGeo, coreMat);
        coreMesh.position.copy(mid);
        coreMesh.userData = { projectId: project.id };

        // Orbital glass halo around specimen
        const haloGeo = new THREE.TorusGeometry(0.42, 0.022, 12, 48);
        const haloMat = new THREE.MeshBasicMaterial({
          color,
          transparent: true,
          opacity: 0.65,
        });
        const haloMesh = new THREE.Mesh(haloGeo, haloMat);
        haloMesh.position.copy(mid);
        haloMesh.rotation.x = Math.PI / 3;
        haloMesh.rotation.y = r * 0.4;

        dnaGroup.add(coreMesh, haloMesh);
        interactiveMeshes.push(coreMesh);
        nodeRecords.push({
          mesh: coreMesh,
          ring: haloMesh,
          project,
          baseScale: 1,
        });
      }
    }

    // Microbial / Protein Cluster View (alternative mode inside the glass chamber)
    const clusterGroup = new THREE.Group();
    clusterGroup.visible = false;
    labGroup.add(clusterGroup);

    const clusterShellGeo = new THREE.SphereGeometry(2.35, 36, 36);
    const clusterShellMat = new THREE.MeshPhysicalMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.16,
      roughness: 0.06,
      transmission: 0.85,
      ior: 1.44,
      thickness: 1.1,
      wireframe: false,
    });
    const clusterShell = new THREE.Mesh(clusterShellGeo, clusterShellMat);
    clusterGroup.add(clusterShell);

    const clusterWire = new THREE.Mesh(
      new THREE.IcosahedronGeometry(2.42, 2),
      new THREE.MeshBasicMaterial({
        color: 0x2dd4bf,
        wireframe: true,
        transparent: true,
        opacity: 0.22,
      })
    );
    clusterGroup.add(clusterWire);

    // Floating microscopic bio-particles & bacterial rods around the chamber
    const particleCount = 260;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const palette = [
      new THREE.Color(0x38bdf8),
      new THREE.Color(0x2dd4bf),
      new THREE.Color(0x818cf8),
      new THREE.Color(0x34d399),
    ];

    for (let i = 0; i < particleCount; i++) {
      const r = 1.6 + Math.random() * 10.5;
      const theta = Math.random() * Math.PI * 2;
      const y = (Math.random() - 0.5) * 14;
      positions[i * 3] = Math.cos(theta) * r;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = Math.sin(theta) * r * 0.65;

      const c = palette[i % palette.length];
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const particleMat = new THREE.PointsMaterial({
      size: 0.085,
      vertexColors: true,
      transparent: true,
      opacity: 0.75,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const bioParticles = new THREE.Points(particleGeo, particleMat);
    scene.add(bioParticles);

    // Interaction state (drag-to-rotate + hover raycasting + scroll response)
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2(-99, -99);
    let isDragging = false;
    let dragDistance = 0;
    let prevX = 0;
    let prevY = 0;
    let targetRotY = 0.25;
    let targetRotX = 0.06;
    let hoveredId: string | null = null;

    const updateResponsivePosition = () => {
      const w = window.innerWidth;
      camera.aspect = w / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(w, window.innerHeight);
      if (w >= 1024) {
        labGroup.position.set(2.85, 0, 0);
      } else {
        labGroup.position.set(0, 0.4, -1.8);
      }
    };
    updateResponsivePosition();

    const onPointerMove = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      if (isDragging) {
        const dx = e.clientX - prevX;
        const dy = e.clientY - prevY;
        dragDistance += Math.abs(dx) + Math.abs(dy);
        targetRotY += dx * 0.008;
        targetRotX = Math.max(-0.55, Math.min(0.55, targetRotX + dy * 0.004));
        prevX = e.clientX;
        prevY = e.clientY;
        return;
      }

      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(interactiveMeshes, false);
      if (hits.length > 0) {
        const hitId = hits[0].object.userData.projectId as string;
        hoveredId = hitId;
        const proj = SPECIMEN_PROJECTS.find((p) => p.id === hitId);
        if (proj) {
          document.body.style.cursor = 'pointer';
          setHoveredProject({ project: proj, x: e.clientX, y: e.clientY });
        }
      } else if (hoveredId !== null) {
        hoveredId = null;
        document.body.style.cursor = '';
        setHoveredProject(null);
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      // Only initiate drag if user clicks in canvas/hero background, not inside buttons/cards
      const target = e.target as HTMLElement | null;
      if (target && target.closest('button, a, input, [data-interactive-ui="true"]')) {
        return;
      }
      isDragging = true;
      dragDistance = 0;
      prevX = e.clientX;
      prevY = e.clientY;
    };

    const onPointerUp = () => {
      if (isDragging && dragDistance < 6) {
        raycaster.setFromCamera(pointer, camera);
        const hits = raycaster.intersectObjects(interactiveMeshes, false);
        if (hits.length > 0) {
          const hitId = hits[0].object.userData.projectId as string;
          const proj = SPECIMEN_PROJECTS.find((p) => p.id === hitId);
          if (proj) onSelectRef.current(proj);
        }
      }
      isDragging = false;
    };

    window.addEventListener('resize', updateResponsivePosition);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointerup', onPointerUp);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();
      const scrollRatio =
        window.scrollY / Math.max(1, document.documentElement.scrollHeight - window.innerHeight);

      if (!isDragging) {
        targetRotY += 0.0028;
      }

      const modeIsCluster = viewModeRef.current === 'cluster';
      dnaGroup.visible = !modeIsCluster;
      clusterGroup.visible = modeIsCluster;

      labGroup.rotation.y += (targetRotY + scrollRatio * 1.6 - labGroup.rotation.y) * 0.08;
      labGroup.rotation.x += (targetRotX - labGroup.rotation.x) * 0.08;
      labGroup.position.y = Math.sin(elapsed * 0.8) * 0.16 - scrollRatio * 0.6;

      if (modeIsCluster) {
        clusterWire.rotation.y = elapsed * 0.25;
        clusterWire.rotation.x = Math.sin(elapsed * 0.4) * 0.25;
      }

      bioParticles.rotation.y = elapsed * 0.035 + scrollRatio * 0.5;

      nodeRecords.forEach((rec, idx) => {
        const isSelected = selectedIdRef.current === rec.project.id;
        const isHovered = hoveredId === rec.project.id;
        const targetScale = isSelected ? 1.55 : isHovered ? 1.35 : 1 + Math.sin(elapsed * 2 + idx) * 0.06;
        rec.mesh.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.14);
        rec.mesh.rotation.y += 0.02;
        rec.mesh.rotation.x += 0.01;
        rec.ring.rotation.z += 0.025;
        const ringScale = isSelected ? 1.65 : isHovered ? 1.4 : 1;
        rec.ring.scale.lerp(new THREE.Vector3(ringScale, ringScale, ringScale), 0.14);
      });

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      document.body.style.cursor = '';
      window.removeEventListener('resize', updateResponsivePosition);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      renderer.dispose();
    };
  }, []);

  if (webglUnsupported) {
    return (
      <div className="fixed inset-0 -z-10 pointer-events-none biolab-grid opacity-40" />
    );
  }

  return (
    <>
      <div
        ref={mountRef}
        className="fixed inset-0 z-0 pointer-events-none"
        aria-hidden="true"
      />
      <div className="fixed inset-0 z-0 pointer-events-none biolab-grid opacity-30" />

      {hoveredProject && (
        <div
          className="fixed z-50 pointer-events-none glass-panel rounded-xl px-3.5 py-2.5 text-xs max-w-[260px] shadow-2xl"
          style={{
            left: Math.min(hoveredProject.x + 16, window.innerWidth - 280),
            top: Math.max(12, hoveredProject.y - 20),
          }}
        >
          <div className="flex items-center gap-2 mb-1">
            <span
              className="w-2.5 h-2.5 rounded-full inline-block"
              style={{ backgroundColor: hoveredProject.project.accentColor }}
            />
            <span className="font-mono-tech text-[11px] uppercase tracking-wider text-sky-300">
              Click DNA Node
            </span>
          </div>
          <div className="font-semibold text-white">{hoveredProject.project.title}</div>
          <div className="text-slate-300 text-[11px] mt-0.5">
            {hoveredProject.project.organismOrDataset}
          </div>
        </div>
      )}
    </>
  );
}
