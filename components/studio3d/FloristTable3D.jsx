import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

export default function FloristTable3D({ isRegisterMode = false }) {
  const hostRef = useRef(null);
  const controlsRef = useRef(null);
  const [loadState, setLoadState] = useState('loading');

  useEffect(() => {
    if (controlsRef.current) {
      controlsRef.current.autoRotateSpeed = isRegisterMode ? -0.85 : 0.85;
    }
  }, [isRegisterMode]);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return undefined;

    const width = host.clientWidth || 640;
    const height = host.clientHeight || 720;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#A9B99F');

    const camera = new THREE.PerspectiveCamera(35, width / height, 0.1, 100);
    camera.position.set(0, 1.55, 4.9);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.04;
    host.appendChild(renderer.domElement);

    // Realistic studio HDRI environment reflections via RoomEnvironment
    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    scene.environmentIntensity = 0.72;

    const ambientLight = new THREE.AmbientLight('#FFFBF5', 0.45);
    scene.add(ambientLight);

    const hemiLight = new THREE.HemisphereLight('#FFFFFF', '#64765F', 0.85);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight('#FFF3E0', 1.45);
    keyLight.position.set(4.5, 7.5, 5.5);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 20;
    keyLight.shadow.camera.left = -3.5;
    keyLight.shadow.camera.right = 3.5;
    keyLight.shadow.camera.top = 3.5;
    keyLight.shadow.camera.bottom = -3.5;
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight('#FADCD6', 0.65);
    fillLight.position.set(-4.5, 4.0, 3.5);
    scene.add(fillLight);

    const rimLight = new THREE.PointLight('#FFE7B8', 1.0, 14);
    rimLight.position.set(-2.4, 3.2, -3.2);
    scene.add(rimLight);

    // Soft shadow catcher floor to ground the 3D bouquet realistically
    const shadowFloor = new THREE.Mesh(
      new THREE.CircleGeometry(4.5, 48),
      new THREE.ShadowMaterial({ opacity: 0.22 })
    );
    shadowFloor.rotation.x = -Math.PI / 2;
    shadowFloor.position.y = -1.18;
    shadowFloor.receiveShadow = true;
    scene.add(shadowFloor);

    // Soft floating bokeh light particles
    const sparkleMat = new THREE.MeshBasicMaterial({
      color: '#FFF2C6',
      transparent: true,
      opacity: 0.75,
    });
    const sparkleCoords = [
      [-1.35, 1.05, 0.2, 0.026, 0.2],
      [-1.1, 0.25, 0.45, 0.02, 1.3],
      [1.25, 1.12, 0.15, 0.028, 0.8],
      [1.38, 0.15, -0.25, 0.022, 2.2],
      [-0.55, 1.48, -0.25, 0.022, 3.1],
      [0.62, 1.42, 0.2, 0.018, 4.0],
    ];
    const sparkles = sparkleCoords.map(([x, y, z, r, phase]) => {
      const m = new THREE.Mesh(new THREE.SphereGeometry(r, 10, 10), sparkleMat);
      m.position.set(x, y, z);
      m.userData = { baseY: y, phase };
      scene.add(m);
      return m;
    });

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.minDistance = 2.8;
    controls.maxDistance = 8.2;
    controls.minPolarAngle = Math.PI * 0.18;
    controls.maxPolarAngle = Math.PI * 0.56;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 0.85;
    controls.target.set(0, 0.2, 0);
    controls.update();
    controlsRef.current = controls;

    // Load the detailed AveloraSignatureBouquet GLB model
    const loader = new GLTFLoader();
    let loadedModel = null;
    let baseModelY = 0;
    let disposed = false;

    loader.load(
      '/models/bouquet.glb',
      (gltf) => {
        if (disposed) return;

        const model = gltf.scene;
        const box = new THREE.Box3().setFromObject(model);
        const size = new THREE.Vector3();
        box.getSize(size);

        const maxDim = Math.max(size.x, size.y, size.z) || 1;
        const scale = 2.75 / maxDim;
        model.scale.setScalar(scale);

        const scaledBox = new THREE.Box3().setFromObject(model);
        const scaledCenter = new THREE.Vector3();
        scaledBox.getCenter(scaledCenter);

        model.position.x -= scaledCenter.x;
        model.position.z -= scaledCenter.z;
        model.position.y -= scaledBox.min.y + 1.18;
        baseModelY = model.position.y;

        model.traverse((child) => {
          if (child.isMesh) {
            child.castShadow = true;
            child.receiveShadow = true;
          }
        });

        loadedModel = model;
        scene.add(model);
        setLoadState('ready');
      },
      undefined,
      () => {
        if (!disposed) {
          setLoadState('error');
        }
      }
    );

    const onResize = () => {
      if (!host) return;
      const w = host.clientWidth;
      const h = host.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    let animId = 0;
    const clock = new THREE.Clock();
    const animate = () => {
      animId = requestAnimationFrame(animate);
      const t = clock.elapsedTime;

      if (loadedModel) {
        loadedModel.position.y = baseModelY + Math.sin(t * 1.35) * 0.025;
      }

      sparkles.forEach((s) => {
        s.position.y = s.userData.baseY + Math.sin(t * 1.9 + s.userData.phase) * 0.06;
        s.scale.setScalar(0.75 + Math.sin(t * 2.8 + s.userData.phase) * 0.3);
      });

      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      disposed = true;
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', onResize);
      controls.dispose();
      controlsRef.current = null;
      if (loadedModel) {
        scene.remove(loadedModel);
      }
      envTarget.dispose();
      roomEnv.dispose();
      pmrem.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === host) {
        host.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className="relative h-full w-full">
      <div ref={hostRef} className="h-full w-full cursor-grab active:cursor-grabbing" />

      {loadState === 'loading' && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <span className="rounded-full border border-white/25 bg-[#5F7058]/85 px-4 py-2 text-xs font-semibold text-[#FAF6EE] backdrop-blur">
            Memuat model 3D bouket...
          </span>
        </div>
      )}

      {loadState === 'error' && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center px-6">
          <div className="max-w-xs rounded-2xl border border-white/25 bg-[#5F7058]/90 p-4 text-center text-xs text-white/90">
            Model <code>/models/bouquet.glb</code> belum tersedia.
          </div>
        </div>
      )}

      {loadState === 'ready' && (
        <div className="pointer-events-none absolute right-5 top-5 rounded-full border border-white/25 bg-[#5F7058]/75 px-4 py-1.5 text-[11px] font-medium text-[#FAF6EE] backdrop-blur">
          Geser untuk memutar 3D • Scroll untuk zoom
        </div>
      )}
    </div>
  );
}
