import { lazy, Suspense, useEffect, useRef, useState, type ReactNode } from "react";
import { useReducedMotion, type MotionValue } from "framer-motion";
import sleepImg from "@/assets/hero-sleep.webp";
import weeklyImg from "@/assets/hero-wochenbericht.webp";
import growthImg from "@/assets/hero-entwicklung.webp";
import { assetUrl } from "@/lib/assetUrl";
import { useTheme } from "@/theme/ThemeContext";

const Hero3DScene = lazy(() => import("./Hero3DScene"));

const textures = {
  sleep: assetUrl(sleepImg),
  weekly: assetUrl(weeklyImg),
  growth: assetUrl(growthImg),
};

const supportsWebGL = () => {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
};

type Props = { progress: MotionValue<number>; fallback: ReactNode };

/** WebGL hero; falls back to the flat phone mockup for reduced motion or no WebGL. */
const Hero3D = ({ progress, fallback }: Props) => {
  const reduceMotion = useReducedMotion();
  const { theme } = useTheme();
  const [webgl, setWebgl] = useState<boolean | null>(null);
  const [visible, setVisible] = useState(true);
  const [ready, setReady] = useState(false);
  const [showFallback, setShowFallback] = useState(true);
  const wrapRef = useRef<HTMLDivElement>(null);

  // The flat phones are already on screen. Fetch the heavy scene only once the page itself is done,
  // and not at all when the visitor asked to save data.
  useEffect(() => {
    const { connection } = navigator as Navigator & { connection?: { saveData?: boolean } };
    if (connection?.saveData) return;
    let timer = 0;
    const start = () => {
      timer = window.setTimeout(() => setWebgl(supportsWebGL()), 300);
    };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => {
      window.removeEventListener("load", start);
      window.clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { rootMargin: "100px" });
    io.observe(el);
    return () => io.disconnect();
  }, [webgl, reduceMotion]);

  // Keep the flat phones until the 3D ones are drawn, then drop them once the crossfade is over.
  useEffect(() => {
    if (!ready) return;
    const id = window.setTimeout(() => setShowFallback(false), 700);
    return () => window.clearTimeout(id);
  }, [ready]);

  if (webgl === false && !reduceMotion) {
    return (
      <video
        className="mx-auto block aspect-square w-full max-w-[520px] rounded-[2rem]"
        src={`${import.meta.env.BASE_URL}videos/hero-loop.mp4`}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-label="Moonli App unter dem Mond"
      />
    );
  }

  return (
    <div
      ref={wrapRef}
      className="relative mx-auto h-[460px] w-full sm:-mx-16 sm:h-[700px] sm:w-[calc(100%+8rem)] [mask-composite:intersect] [mask-image:linear-gradient(to_right,transparent,black_9%,black_91%,transparent),linear-gradient(to_bottom,transparent,black_9%,black_91%,transparent)]"
      role="img"
      aria-label="Moonli App unter dem Mond"
    >
      {showFallback && (
        <div className={`absolute inset-0 flex items-center justify-center transition-opacity duration-500 ${ready ? "pointer-events-none opacity-0" : ""}`}>
          {fallback}
        </div>
      )}
      {webgl && !reduceMotion && (
        <div className={`absolute inset-0 transition-opacity duration-500 ${ready ? "" : "pointer-events-none opacity-0"}`}>
          <Suspense fallback={null}>
            <Hero3DScene progress={progress} textures={textures} active={visible} dark={theme === "dark"} onReady={() => setReady(true)} />
          </Suspense>
        </div>
      )}
    </div>
  );
};

export default Hero3D;
