import { Suspense, useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, Sparkles, useTexture } from "@react-three/drei";
import * as THREE from "three";
import { MarchingCubes } from "three/examples/jsm/objects/MarchingCubes.js";
import type { MotionValue } from "framer-motion";

type SceneProps = {
  progress: MotionValue<number>;
  /** When false the render loop stops, so an off-screen hero costs no GPU time. */
  active?: boolean;
  dark?: boolean;
  /** Called once the phones have really been drawn. */
  onReady?: () => void;
  textures: { sleep: string; weekly: string; growth: string };
};

const PHONE_W = 1;
const PHONE_H = 921 / 447;

/** Phones fill the wide desktop stage; the narrow mobile canvas needs more distance so the side phones stay in frame. */
const CameraFit = () => {
  const camera = useThree((state) => state.camera);
  const size = useThree((state) => state.size);
  useEffect(() => {
    camera.position.z = size.width / size.height < 0.9 ? 6.4 : 5.4;
    camera.updateProjectionMatrix();
  }, [camera, size]);
  return null;
};

/** On linen the pale night moon disappears, so daylight gets a warmer, deeper gold. */
const MOON = {
  dark: { base: "#fbeac4", shade: "183,140,78", light: "255,250,232", emissive: 0.5, glow: "255,236,190", bowl: 0.5, rim: 0.5 },
  light: { base: "#f6c58a", shade: "206,120,72", light: "255,236,206", emissive: 0.4, glow: "255,206,150", bowl: 0.36, rim: 0.26 },
};

/** Craters as [x, y, radius]; x 0–512 is the half of the texture that faces the camera. */
const CRATERS = [
  [318, 196, 40], [196, 176, 26], [250, 300, 30], [352, 290, 20], [160, 262, 17], [282, 128, 15],
  [222, 236, 11], [330, 356, 17], [398, 226, 14], [190, 340, 14], [276, 232, 8], [136, 200, 9],
];

const paintMoon = (tone: (typeof MOON)["dark"]) => {
  const c = document.createElement("canvas");
  c.width = 1024;
  c.height = 512;
  const g = c.getContext("2d")!;
  g.fillStyle = tone.base;
  g.fillRect(0, 0, 1024, 512);

  const blob = (x: number, y: number, r: number, rgb: string, alpha: number) => {
    const grad = g.createRadialGradient(x, y, 0, x, y, r);
    grad.addColorStop(0, `rgba(${rgb},${alpha})`);
    grad.addColorStop(1, `rgba(${rgb},0)`);
    g.fillStyle = grad;
    g.fillRect(x - r, y - r, r * 2, r * 2);
  };
  // Large soft plains first, then craters with a shaded bowl and a lit lower rim.
  [[210, 210, 120], [330, 250, 100], [250, 350, 90], [300, 130, 70]].forEach(([x, y, r]) => blob(x, y, r, tone.shade, 0.26));
  CRATERS.forEach(([x, y, r]) => {
    const bowl = g.createLinearGradient(x + r * 0.7, y - r * 0.7, x - r * 0.7, y + r * 0.7);
    bowl.addColorStop(0, `rgba(${tone.shade},${tone.bowl})`);
    bowl.addColorStop(1, `rgba(${tone.shade},${tone.bowl * 0.3})`);
    g.fillStyle = bowl;
    g.beginPath();
    g.arc(x, y, r, 0, Math.PI * 2);
    g.fill();
    g.strokeStyle = `rgba(${tone.light},${tone.rim})`;
    g.lineWidth = Math.max(1.5, r * 0.1);
    g.beginPath();
    g.arc(x, y, r, Math.PI * 0.3, Math.PI * 1.2);
    g.stroke();
  });

  const texture = new THREE.CanvasTexture(c);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
};

const paintGlow = (rgb: string) => {
  const c = document.createElement("canvas");
  c.width = c.height = 256;
  const g = c.getContext("2d")!;
  const grad = g.createRadialGradient(128, 128, 20, 128, 128, 128);
  grad.addColorStop(0, `rgba(${rgb},0.6)`);
  grad.addColorStop(0.45, `rgba(${rgb},0.18)`);
  grad.addColorStop(1, `rgba(${rgb},0)`);
  g.fillStyle = grad;
  g.fillRect(0, 0, 256, 256);
  const texture = new THREE.CanvasTexture(c);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
};

const Moon = ({ dark }: { dark: boolean }) => {
  const tone = dark ? MOON.dark : MOON.light;
  const ball = useRef<THREE.Mesh>(null);
  const surface = useMemo(() => paintMoon(tone), [tone]);
  const glow = useMemo(() => paintGlow(tone.glow), [tone]);
  useEffect(() => () => surface.dispose(), [surface]);
  useEffect(() => () => glow.dispose(), [glow]);

  useFrame(({ clock }) => {
    if (ball.current) ball.current.rotation.y = Math.sin(clock.elapsedTime * 0.12) * 0.22;
  });

  return (
    <group position={[0.95, 1.55, -3.4]}>
      <sprite scale={[5.2, 5.2, 1]} position={[0, 0, -1]}>
        <spriteMaterial map={glow} transparent depthWrite={false} toneMapped={false} />
      </sprite>
      <mesh ref={ball}>
        <sphereGeometry args={[1, 64, 64]} />
        <meshStandardMaterial map={surface} emissive="#ffffff" emissiveMap={surface} emissiveIntensity={tone.emissive} roughness={1} />
      </mesh>
    </group>
  );
};

/** Puffs as [x, y, z, radius] in the -1..1 cube; marching cubes melts them into one smooth cloud. */
const PUFFS = [
  [0, 0.06, 0, 0.4], [0.42, -0.08, 0.02, 0.29], [-0.42, -0.06, 0, 0.3], [-0.18, 0.24, 0.02, 0.26], [0.2, 0.28, -0.04, 0.25],
  [0.67, -0.18, 0, 0.18], [-0.67, -0.17, 0, 0.19], [0.14, -0.15, 0.2, 0.25], [-0.2, -0.16, 0.2, 0.24],
];

const buildCloud = () => {
  const SUBTRACT = 90;
  const material = new THREE.MeshBasicMaterial();
  const field = new MarchingCubes(52, material, false, false, 24000);
  field.isolation = 80;
  PUFFS.forEach(([x, y, z, r]) => {
    const d = r / 2;
    field.addBall((x + 1) / 2, (y + 1) / 2, (z + 1) / 2, (field.isolation + SUBTRACT) * d * d, SUBTRACT);
  });
  field.update();
  material.dispose();
  return field.geometry;
};

const Cloud = ({ geometry, position, scale = 1, speed = 0.15, dark }: { geometry: THREE.BufferGeometry; position: [number, number, number]; scale?: number; speed?: number; dark: boolean }) => {
  const ref = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    if (!ref.current) return;
    ref.current.position.x = position[0] + Math.sin(clock.elapsedTime * speed) * 0.35;
    ref.current.position.y = position[1] + Math.sin(clock.elapsedTime * speed * 2.3) * 0.05;
  });
  return (
    <mesh ref={ref} geometry={geometry} position={position} scale={scale} frustumCulled={false}>
      <meshStandardMaterial color={dark ? "#dcd9f2" : "#ffffff"} roughness={1} emissive={dark ? "#8f8ad0" : "#fff1e4"} emissiveIntensity={dark ? 0.16 : 0.42} />
    </mesh>
  );
};

const Clouds = ({ dark }: { dark: boolean }) => {
  const geometry = useMemo(buildCloud, []);
  useEffect(() => () => geometry.dispose(), [geometry]);
  return (
    <>
      <Cloud geometry={geometry} position={[-1.55, 1.45, -2.4]} scale={0.86} speed={0.12} dark={dark} />
      <Cloud geometry={geometry} position={[-1.7, -1.35, -1.6]} scale={0.7} speed={0.18} dark={dark} />
      <Cloud geometry={geometry} position={[1.2, -1.4, -1.2]} scale={0.7} speed={0.1} dark={dark} />
    </>
  );
};

/** Outline measured from the screenshots, so the metal body sits exactly behind the picture at every angle. */
const BODY = { w: 0.972, h: PHONE_H - 0.014, r: 0.182, depth: 0.075, bevel: 0.01 };

const buildBody = () => {
  const { w, h, r, depth, bevel } = BODY;
  const x = w / 2 - bevel;
  const y = h / 2 - bevel;
  const q = r - bevel;
  const shape = new THREE.Shape();
  shape.moveTo(-x + q, -y);
  shape.lineTo(x - q, -y);
  shape.absarc(x - q, -y + q, q, -Math.PI / 2, 0, false);
  shape.lineTo(x, y - q);
  shape.absarc(x - q, y - q, q, 0, Math.PI / 2, false);
  shape.lineTo(-x + q, y);
  shape.absarc(-x + q, y - q, q, Math.PI / 2, Math.PI, false);
  shape.lineTo(-x, -y + q);
  shape.absarc(-x + q, -y + q, q, Math.PI, Math.PI * 1.5, false);
  const geometry = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: true, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 4, curveSegments: 24 });
  geometry.translate(0, 0, -depth - bevel - 0.002);
  return geometry;
};

/** Blurred contact shadow, so the front phone lifts off the ones behind it. */
const paintShadow = () => {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 448;
  const g = c.getContext("2d")!;
  g.shadowColor = "rgba(22,18,40,1)";
  g.shadowBlur = 44;
  g.shadowOffsetX = 1000;
  g.fillStyle = "#000";
  g.fillRect(56 - 1000, 56, 144, 336);
  return new THREE.CanvasTexture(c);
};

type PhoneProps = {
  texture: THREE.Texture;
  body: THREE.BufferGeometry;
  shadow: THREE.Texture;
  position: [number, number, number];
  rotation: [number, number, number];
  scale?: number;
};

const Phone = ({ texture, body, shadow, position, rotation, scale = 1 }: PhoneProps) => (
  <group position={position} rotation={rotation} scale={scale}>
    <mesh position={[0, -0.09, -0.2]}>
      <planeGeometry args={[1.78, 2.75]} />
      <meshBasicMaterial map={shadow} transparent opacity={0.42} depthWrite={false} toneMapped={false} />
    </mesh>
    <mesh geometry={body}>
      <meshStandardMaterial color="#76818f" metalness={0.35} roughness={0.38} />
    </mesh>
    <mesh>
      <planeGeometry args={[PHONE_W, PHONE_H]} />
      <meshBasicMaterial map={texture} transparent toneMapped={false} />
    </mesh>
  </group>
);

const Rig = ({ progress, textures, onReady }: SceneProps) => {
  const frames = useRef(0);
  const group = useRef<THREE.Group>(null);
  const left = useRef<THREE.Group>(null);
  const right = useRef<THREE.Group>(null);

  const tex = useTexture(
    [textures.sleep, textures.weekly, textures.growth],
    (loaded) => {
      (Array.isArray(loaded) ? loaded : [loaded]).forEach((t) => {
        t.colorSpace = THREE.SRGBColorSpace;
        t.anisotropy = 16;
      });
    },
  ) as THREE.Texture[];
  const [sleepTex, weeklyTex, growthTex] = tex;
  const body = useMemo(buildBody, []);
  const shadow = useMemo(paintShadow, []);
  useEffect(() => () => { body.dispose(); shadow.dispose(); }, [body, shadow]);

  useFrame((state, delta) => {
    // The third tick means two full frames are on screen, shaders and textures included.
    if (frames.current < 3 && ++frames.current === 3) onReady?.();
    // On phones the canvas starts further down the page, so it is seen mid-scroll: move less to keep all three in frame.
    const p = progress.get() * (state.size.width / state.size.height < 0.9 ? 0.3 : 1);
    const px = state.pointer.x;
    const py = state.pointer.y;
    if (group.current) {
      group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, px * 0.35 + p * 1.4, 3, delta);
      group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, -py * 0.18, 3, delta);
      group.current.position.y = THREE.MathUtils.damp(group.current.position.y, -p * 1.2, 3, delta);
    }
    if (left.current) left.current.position.x = THREE.MathUtils.damp(left.current.position.x, -1.15 - p * 0.9, 3, delta);
    if (right.current) right.current.position.x = THREE.MathUtils.damp(right.current.position.x, 1.15 + p * 0.9, 3, delta);
  });

  return (
    <>
      <group ref={group}>
        <group ref={left} position={[-1.15, -0.2, -0.5]}>
          <Float speed={1.2} rotationIntensity={0.15} floatIntensity={0.5}>
            <Phone texture={weeklyTex} body={body} shadow={shadow} position={[0, 0, 0]} rotation={[0, 0.35, 0.08]} scale={0.85} />
          </Float>
        </group>
        <group ref={right} position={[1.15, -0.2, -0.5]}>
          <Float speed={1.4} rotationIntensity={0.15} floatIntensity={0.5}>
            <Phone texture={growthTex} body={body} shadow={shadow} position={[0, 0, 0]} rotation={[0, -0.35, -0.08]} scale={0.85} />
          </Float>
        </group>
        <Float speed={1.6} rotationIntensity={0.1} floatIntensity={0.7}>
          <Phone texture={sleepTex} body={body} shadow={shadow} position={[0, 0.05, 0.4]} rotation={[0, 0, 0]} scale={1.1} />
        </Float>
      </group>
    </>
  );
};

const Hero3DScene = ({ progress, textures, active = true, dark = false, onReady }: SceneProps) => (
  <Canvas
    frameloop={active ? "always" : "never"}
    dpr={Math.min(2, Math.max(1.5, window.devicePixelRatio))}
    camera={{ position: [0, 0, 6.2], fov: 38 }}
    gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
    style={{ background: "transparent" }}
  >
    <ambientLight intensity={0.35} />
    <hemisphereLight args={dark ? ["#fff6e6", "#4b4a86", 1.1] : ["#ffffff", "#f0c4a4", 1.5]} />
    <directionalLight position={[3, 4, 5]} intensity={1.6} color="#fff0d6" />
    <pointLight position={[-4, 3, -2]} intensity={14} color="#f6d79b" />
    <CameraFit />
    <Moon dark={dark} />
    <Clouds dark={dark} />
    <Sparkles count={50} scale={[7, 6, 3]} size={3} speed={0.3} color={dark ? "#ffe9b8" : "#e2a04e"} opacity={0.8} />
    <Suspense fallback={null}>
      <Rig progress={progress} textures={textures} onReady={onReady} />
    </Suspense>
  </Canvas>
);

export default Hero3DScene;
