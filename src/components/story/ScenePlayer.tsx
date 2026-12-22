import { useEffect, useRef, type ComponentType } from "react";
import { Player, type PlayerRef } from "@remotion/player";
import { OverviewScene, ParentSyncScene, SCENE_FPS, SCENE_FRAMES, SCENE_SIZE, SCENE_STILL, WakeWindowScene } from "./scenes";

const SCENES = { wake: WakeWindowScene, overview: OverviewScene, sync: ParentSyncScene };
export type SceneName = keyof typeof SCENES;

type Props = { scene: SceneName; copy: object; reduceMotion: boolean };

/** Holds the animation runtime, so it is only downloaded when a story tile gets close to the screen. */
const ScenePlayer = ({ scene, copy, reduceMotion }: Props) => {
  const ref = useRef<PlayerRef>(null);
  const wrap = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = wrap.current;
    if (!el || reduceMotion) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) ref.current?.play();
        else ref.current?.pause();
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [reduceMotion]);

  return (
    <div ref={wrap}>
      <Player
        ref={ref}
        component={SCENES[scene] as ComponentType<Record<string, unknown>>}
        inputProps={{ copy }}
        durationInFrames={SCENE_FRAMES}
        fps={SCENE_FPS}
        compositionWidth={SCENE_SIZE}
        compositionHeight={SCENE_SIZE}
        loop
        controls={false}
        clickToPlay={false}
        initialFrame={reduceMotion ? SCENE_STILL : 0}
        style={{ width: "100%", aspectRatio: "1 / 1" }}
      />
    </div>
  );
};

export default ScenePlayer;
