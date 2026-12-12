'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

export default function Bouquet3DStage() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    const width = container.clientWidth || 520;
    const height = container.clientHeight || 460;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 1.35, 5.2);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    container.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableZoom = false;
    controls.enablePan = false;
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.minPolarAngle = Math.PI / 3.2;
    controls.maxPolarAngle = Math.PI / 1.8;

    // Soft Studio Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.15);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xfff5f7, 1.8);
    keyLight.position.set(3, 5, 4);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x93c5fd, 1.4);
    rimLight.position.set(-4, 3, -3);
    scene.add(rimLight);

    const fillLight = new THREE.PointLight(0x1e3a8a, 0.8, 12);
    fillLight.position.set(0, -2, 3);
    scene.add(fillLight);

    // Bouquet Group
    const bouquetGroup = new THREE.Group();
    scene.add(bouquetGroup);

    // Korean Wrap Outer Cone (Pastel Blue)
    const outerWrapGeo = new THREE.ConeGeometry(1.18, 2.25, 36, 1, true);
    const outerWrapMat = new THREE.MeshStandardMaterial({
      color: 0xbfdbfe,
      roughness: 0.45,
      metalness: 0.05,
      side: THREE.DoubleSide,
    });
    const outerWrap = new THREE.Mesh(outerWrapGeo, outerWrapMat);
    outerWrap.rotation.x = Math.PI;
    outerWrap.position.y = -0.35;
    bouquetGroup.add(outerWrap);

    // Korean Wrap Inner Layer (Soft Pink / Cream)
    const innerWrapGeo = new THREE.ConeGeometry(1.02, 2.05, 32, 1, true);
    const innerWrapMat = new THREE.MeshStandardMaterial({
      color: 0xfce7f3,
      roughness: 0.55,
      side: THREE.DoubleSide,
    });
    const innerWrap = new THREE.Mesh(innerWrapGeo, innerWrapMat);
    innerWrap.rotation.x = Math.PI;
    innerWrap.position.y = -0.22;
    bouquetGroup.add(innerWrap);

    // Navy Satin Ribbon Collar
    const ribbonGeo = new THREE.TorusGeometry(0.46, 0.085, 16, 48);
    const ribbonMat = new THREE.MeshStandardMaterial({
      color: 0x1e3a8a,
      roughness: 0.3,
      metalness: 0.25,
    });
    const ribbon = new THREE.Mesh(ribbonGeo, ribbonMat);
    ribbon.rotation.x = Math.PI / 2;
    ribbon.position.y = -0.62;
    bouquetGroup.add(ribbon);

    // Flower Blooms (Pastel Blue, Blush Pink, Cream White)
    const bloomPositions = [
      { pos: [0, 0.92, 0.05], color: 0xf9a8d4, scale: 0.42 },
      { pos: [-0.46, 0.78, 0.22], color: 0x93c5fd, scale: 0.36 },
      { pos: [0.48, 0.76, 0.18], color: 0xfbcfe8, scale: 0.35 },
      { pos: [-0.22, 0.68, -0.36], color: 0xffffff, scale: 0.34 },
      { pos: [0.28, 0.72, -0.34], color: 0xbfdbfe, scale: 0.35 },
      { pos: [0, 0.58, 0.46], color: 0xf472b6, scale: 0.32 },
      { pos: [-0.55, 0.54, -0.14], color: 0xfdf2f8, scale: 0.3 },
      { pos: [0.56, 0.52, -0.12], color: 0x60a5fa, scale: 0.3 },
    ];

    bloomPositions.forEach(({ pos, color, scale }) => {
      const flower = new THREE.Group();
      const coreGeo = new THREE.IcosahedronGeometry(scale * 0.68, 2);
      const coreMat = new THREE.MeshStandardMaterial({
        color,
        roughness: 0.38,
        metalness: 0.05,
      });
      const core = new THREE.Mesh(coreGeo, coreMat);
      flower.add(core);

      // Subtle outer petals
      for (let i = 0; i < 5; i += 1) {
        const angle = (i / 5) * Math.PI * 2;
        const petalGeo = new THREE.SphereGeometry(scale * 0.45, 12, 12);
        const petal = new THREE.Mesh(petalGeo, coreMat);
        petal.scale.set(1, 0.65, 0.8);
        petal.position.set(Math.cos(angle) * scale * 0.42, -0.05, Math.sin(angle) * scale * 0.42);
        flower.add(petal);
      }

      flower.position.set(...pos);
      bouquetGroup.add(flower);
    });

    // Eucalyptus / Foliage Accents
    const leafMat = new THREE.MeshStandardMaterial({
      color: 0x6ee7b7,
      roughness: 0.5,
    });
    const leafCoords = [
      [-0.72, 0.72, 0.1, 0.5],
      [0.74, 0.7, -0.08, -0.5],
      [0.1, 1.05, -0.45, 0.25],
      [-0.35, 0.95, 0.4, -0.3],
    ];
    leafCoords.forEach(([x, y, z, rz]) => {
      const leafGeo = new THREE.SphereGeometry(0.22, 10, 10);
      const leaf = new THREE.Mesh(leafGeo, leafMat);
      leaf.scale.set(0.45, 1.35, 0.25);
      leaf.position.set(x, y, z);
      leaf.rotation.z = rz;
      bouquetGroup.add(leaf);
    });

    // Floating Petals & Sparkle Particles
    const particleCount = 48;
    const particleGeo = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i += 1) {
      positions[i * 3] = (Math.random() - 0.5) * 5.2;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 4.2;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 3.5;
    }
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0x93c5fd,
      size: 0.065,
      transparent: true,
      opacity: 0.75,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // Cursor reactivity
    const pointer = { x: 0, y: 0 };
    const handlePointerMove = (e) => {
      const rect = container.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    };
    container.addEventListener('pointermove', handlePointerMove);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 520;
      const h = container.clientHeight || 460;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    let frameId;
    const clock = new THREE.Clock();
    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      bouquetGroup.position.y = Math.sin(t * 1.4) * 0.1;
      bouquetGroup.rotation.y += 0.004;

      particles.rotation.y = t * 0.06 + pointer.x * 0.18;
      particles.rotation.x = pointer.y * 0.12;

      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(frameId);
      container.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', handleResize);
      controls.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className="relative flex h-[380px] w-full items-center justify-center overflow-hidden rounded-3xl border border-blue-100 bg-gradient-to-br from-[#EFF6FF] via-white to-[#DBEAFE]/70 shadow-lg sm:h-[440px]">
      <div ref={containerRef} className="h-full w-full cursor-grab active:cursor-grabbing" />
      <span className="pointer-events-none absolute bottom-4 right-4 rounded-full border border-blue-200/80 bg-white/85 px-3 py-1 text-[10px] font-semibold text-[#1E3A8A] backdrop-blur-xs">
        Drag untuk putar buket 3D
      </span>
    </div>
  );
}
