import { AbsoluteFill, Easing, Img, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import sleepShot from "@/assets/hero-sleep.webp";
import { assetUrl } from "@/lib/assetUrl";

export const SCENE_SIZE = 720;
export const SCENE_FPS = 30;
export const SCENE_FRAMES = 240;
/** Everything has landed and the closing fade has not started: the still for reduced motion. */
export const SCENE_STILL = 226;

type Title = { title: string; sub: string };
export type WakeCopy = Title & { weeks: string; months: string; minutes: string; regression: string; regressionNote: string };
export type OverviewCopy = Title & {
  sleep: string;
  sleepUnit: string;
  food: string;
  foodUnit: string;
  diapers: string;
  diapersUnit: string;
  more: string;
  chips: string[];
};
export type SyncCopy = Title & { parent1: string; parent2: string; evt1: string; evt2: string };

const NIGHT = "#1b2046";
const CREAM = "#f6e7c8";
const TERRA = "#c8714f";
const SAGE = "#7fa596";
const PURPLE = "#8e7bdc";
const BLUE = "#6fb3e0";
const SUN = "#e8b95a";
const CHIP_COLORS = [PURPLE, SUN, BLUE, SAGE, TERRA];

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const Stars = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      {Array.from({ length: 26 }).map((_, i) => {
        const x = (i * 137) % SCENE_SIZE;
        const y = (i * 89) % (SCENE_SIZE * 0.7);
        const o = Math.round((0.2 + 0.4 * Math.abs(Math.sin((frame + i * 11) / 22))) * 100) / 100;
        return (
          <div
            key={i}
            style={{ position: "absolute", left: x, top: y, width: 2 + (i % 3), height: 2 + (i % 3), borderRadius: 4, background: CREAM, opacity: o }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

const Frame = ({ children }: { children: React.ReactNode }) => {
  const frame = useCurrentFrame();
  return (
  <AbsoluteFill style={{ background: `radial-gradient(circle at 30% 20%, #2b3270, ${NIGHT} 65%)`, fontFamily: "inherit", overflow: "hidden" }}>
    <Stars />
    {/* Fade out before the loop restarts instead of cutting. */}
    <AbsoluteFill style={{ opacity: interpolate(frame, [SCENE_FRAMES - 12, SCENE_FRAMES - 1], [1, 0], clamp) }}>{children}</AbsoluteFill>
  </AbsoluteFill>
  );
};

const Caption = ({ copy }: { copy: Title }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 200 } });
  return (
    <div
      style={{
        position: "absolute",
        left: 48,
        right: 48,
        top: 44,
        color: CREAM,
        opacity: s,
        transform: `translateY(${(1 - s) * 18}px)`,
      }}
    >
      {/* The title already stands next to the tile as the section heading. */}
      <div style={{ fontSize: 36, fontWeight: 700, lineHeight: 1.12 }}>{copy.sub}</div>
    </div>
  );
};

/** Wake window by age, floating bars (lower part = minimum, brighter part = range up to the maximum). */
const WAKE_DATA = [
  { age: "0–6", unit: "weeks", min: 45, max: 60 },
  { age: "2–3", unit: "months", min: 75, max: 90 },
  { age: "4–6", unit: "months", min: 90, max: 120 },
  { age: "7–9", unit: "months", min: 120, max: 180 },
  { age: "10–12", unit: "months", min: 180, max: 240 },
] as const;

export const WakeWindowScene = ({ copy }: { copy: WakeCopy }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const BASE = 610;
  const PX = 1.6;
  const LEFT = 60;
  const STEP = 120;
  const HIGHLIGHT = 2;

  const note = spring({ frame: frame - 100, fps, config: { damping: 14, stiffness: 120 } });
  const pulse = 0.5 + 0.5 * Math.sin(frame / 8);

  return (
    <Frame>
      <Caption copy={copy} />

      <div style={{ position: "absolute", left: LEFT - 20, width: STEP * 5 + 40, top: BASE, height: 3, background: "rgba(246,231,200,0.25)" }} />

      {WAKE_DATA.map((d, i) => {
        const s = spring({ frame: frame - 14 - i * 9, fps, config: { damping: 15, stiffness: 100 } });
        const hl = i === HIGHLIGHT;
        const lit = hl ? interpolate(frame, [95, 115], [0, 1], clamp) : 0;
        const full = d.max * PX * s;
        const low = d.min * PX * s;
        const x = LEFT + i * STEP + 12;
        const unit = d.unit === "weeks" ? copy.weeks : copy.months;
        return (
          <div key={d.age}>
            <div style={{ position: "absolute", left: x, width: 76, top: BASE - full, height: full, borderRadius: 16, overflow: "hidden", background: hl ? `linear-gradient(180deg, #f0a27c, ${TERRA})` : "linear-gradient(180deg, #b3a2f7, #7d69d2)", opacity: hl ? 0.55 + lit * 0.45 : 1, boxShadow: hl ? `0 0 ${lit * 34}px rgba(240,162,124,0.55)` : "none" }}>
              <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: low, background: "rgba(27,32,70,0.42)", borderTop: "2px solid rgba(255,255,255,0.35)" }} />
            </div>
            <div style={{ position: "absolute", left: x - 22, width: 120, top: BASE - full - 34, textAlign: "center", color: hl && lit > 0.5 ? "#f7bd9f" : CREAM, fontSize: 25, fontWeight: 700, opacity: s }}>
              {d.min}–{d.max}
            </div>
            <div style={{ position: "absolute", left: x - 22, width: 120, top: BASE + 14, textAlign: "center", color: CREAM, opacity: 0.8, fontSize: 24 }}>
              {d.age} {unit}
            </div>
          </div>
        );
      })}

      <div style={{ position: "absolute", left: LEFT - 10, top: BASE + 48, color: CREAM, opacity: 0.55, fontSize: 20 }}>{copy.minutes}</div>

      {/* 4-month regression callout */}
      <div
        style={{
          position: "absolute",
          left: 48,
          top: 170,
          width: 310,
          padding: "14px 18px",
          borderRadius: 20,
          background: "rgba(92,54,70,0.92)",
          border: `2px solid ${TERRA}`,
          color: CREAM,
          opacity: note,
          transform: `scale(${0.85 + note * 0.15})`,
          transformOrigin: "bottom left",
        }}
      >
        <div style={{ fontSize: 28, fontWeight: 700, color: "#f2b394" }}>{copy.regression}</div>
        <div style={{ fontSize: 22, opacity: 0.85, marginTop: 4, lineHeight: 1.25 }}>{copy.regressionNote}</div>
      </div>
      <svg width={SCENE_SIZE} height={SCENE_SIZE} style={{ position: "absolute", inset: 0, opacity: note }}>
        <path d={`M 250 ${288} Q 345 ${300} ${LEFT + HIGHLIGHT * STEP + 50} ${BASE - 120 * PX - 50}`} stroke={TERRA} strokeWidth={3} fill="none" strokeDasharray="6 6" />
        <circle cx={LEFT + HIGHLIGHT * STEP + 50} cy={BASE - 120 * PX - 50} r={9 + pulse * 5} fill="none" stroke={TERRA} strokeWidth={3} opacity={1 - pulse * 0.6} />
      </svg>
    </Frame>
  );
};

type IconProps = { c: string; size: number };

const MoonIcon = ({ c, size }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 96 96" fill="none">
    <path d="M56 12A37 37 0 1 0 85 62A31 31 0 0 1 56 12Z" fill={c} />
    <path d="M45 13A37 37 0 0 0 48 86A40 40 0 0 1 45 13Z" fill="#fff" opacity={0.28} />
    <path d="M31 50q6 6 12 0M42 65q5 4 10 0" stroke={NIGHT} strokeWidth={3.5} strokeLinecap="round" />
    <path d="M74 14l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" fill={SUN} />
    <circle cx={84} cy={44} r={3} fill={CREAM} />
  </svg>
);

/** Baby bottle: teat, screw ring, clear body with milk and scale marks. */
const BottleIcon = ({ c, size }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 96 96" fill="none">
    <g transform="rotate(14 48 48)">
      <path d="M34 24C34 17 43 18 42 10C41 2 55 2 54 10C53 18 62 17 62 24Z" fill="#f2b394" />
      <path d="M30 34H66C70 38 71 42 71 47V80C71 87 67 91 60 91H36C29 91 25 87 25 80V47C25 42 26 38 30 34Z" fill="rgba(255,255,255,0.2)" stroke={CREAM} strokeWidth={3} />
      <path d="M28 56Q38 51 48 56T68 56V80C68 85 65 88 60 88H36C31 88 28 85 28 80Z" fill="#fffaf0" />
      <path d="M54 64H63M58 71H63M54 78H63" stroke={c} strokeWidth={3} strokeLinecap="round" />
      <rect x={26} y={23} width={44} height={12} rx={4} fill={c} />
      <path d="M36 26V32M44 26V32M52 26V32M60 26V32" stroke="#fff" strokeOpacity={0.5} strokeWidth={2} strokeLinecap="round" />
    </g>
  </svg>
);

const DiaperIcon = ({ c, size }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 96 96" fill="none">
    <path d="M9 24H87V42C72 43 64 54 63 70C62 77 57 80 48 80C39 80 34 77 33 70C32 54 24 43 9 42Z" fill="#f3f9fd" />
    <path d="M9 42C24 43 32 54 33 70M87 42C72 43 64 54 63 70" stroke={c} strokeWidth={3.5} strokeLinecap="round" strokeDasharray="1 6" />
    <rect x={7} y={20} width={82} height={10} rx={5} fill={c} />
    <rect x={7} y={30} width={17} height={9} rx={3} fill={c} opacity={0.6} />
    <rect x={72} y={30} width={17} height={9} rx={3} fill={c} opacity={0.6} />
    <path d="M48 62C38 55 38 45 44 45C46.5 45 48 48 48 48C48 48 49.5 45 52 45C58 45 58 55 48 62Z" fill="#f2b394" />
  </svg>
);

/** Everything at a glance: sleep, feeding, diapers as three tiles with counting numbers. */
export const OverviewScene = ({ copy }: { copy: OverviewCopy }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  // After ~3 s the three tiles shrink up to make room for the "and much more" topics.
  const c = interpolate(frame, [95, 125], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const lerp = (a: number, b: number) => a + (b - a) * c;
  const tiles = [
    { name: copy.sleep, unit: copy.sleepUnit, color: PURPLE, Icon: MoonIcon, value: (p: number) => `${Math.round(11 * p)} h ${String(Math.round(40 * p)).padStart(2, "0")}` },
    { name: copy.food, unit: copy.foodUnit, color: SUN, Icon: BottleIcon, value: (p: number) => `${Math.round(6 * p)}` },
    { name: copy.diapers, unit: copy.diapersUnit, color: BLUE, Icon: DiaperIcon, value: (p: number) => `${Math.round(7 * p)}` },
  ];

  return (
    <Frame>
      <Caption copy={copy} />
      <div style={{ position: "absolute", left: 28, right: 28, top: lerp(170, 140), display: "flex", gap: 16 }}>
        {tiles.map((t, i) => {
          const s = spring({ frame: frame - 16 - i * 14, fps, config: { damping: 14, stiffness: 110 } });
          const p = interpolate(frame, [30 + i * 14, 100 + i * 14], [0, 1], clamp);
          const bob = Math.sin((frame + i * 20) / 16) * 4;
          return (
            <div
              key={t.name}
              style={{
                flex: 1,
                height: lerp(430, 238),
                borderRadius: 28,
                background: `linear-gradient(180deg, ${t.color}2e, rgba(246,231,200,0.05) 70%)`,
                border: `2px solid ${t.color}99`,
                lineHeight: 1.2,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 6,
                opacity: s,
                transform: `translateY(${(1 - s) * 50 + bob}px) scale(${0.9 + s * 0.1})`,
              }}
            >
              <div style={{ width: lerp(136, 84), height: lerp(136, 84), borderRadius: "50%", background: `radial-gradient(circle at 35% 28%, ${t.color}66, ${t.color}22 72%)`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <t.Icon c={t.color} size={lerp(92, 58)} />
              </div>
              <div style={{ color: CREAM, fontSize: lerp(30, 24), fontWeight: 700, marginTop: lerp(10, 4) }}>{t.name}</div>
              <div style={{ color: t.color, fontSize: lerp(44, 32), fontWeight: 700, fontVariantNumeric: "tabular-nums" }}>{t.value(p)}</div>
              <div style={{ color: CREAM, opacity: 0.65, fontSize: lerp(22, 18) }}>{t.unit}</div>
            </div>
          );
        })}
      </div>

      <div
        style={{
          position: "absolute",
          left: 36,
          right: 36,
          top: 400,
          textAlign: "center",
          color: CREAM,
          fontSize: 34,
          fontWeight: 700,
          opacity: interpolate(frame, [115, 135], [0, 1], clamp),
        }}
      >
        {copy.more}
      </div>
      <div style={{ position: "absolute", left: 36, right: 36, top: 462, display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 12 }}>
        {copy.chips.map((chip, i) => {
          const s = spring({ frame: frame - (132 + i * 6), fps, config: { damping: 12, stiffness: 140 } });
          const color = CHIP_COLORS[i % CHIP_COLORS.length];
          return (
            <div
              key={chip}
              style={{
                padding: "10px 22px",
                borderRadius: 999,
                border: `2px solid ${color}`,
                background: `${color}26`,
                color: CREAM,
                fontSize: 26,
                fontWeight: 600,
                opacity: s,
                transform: `scale(${0.6 + s * 0.4})`,
                whiteSpace: "nowrap",
              }}
            >
              {chip}
            </div>
          );
        })}
      </div>
    </Frame>
  );
};

type SyncEvent = { text: string; color: string; Icon: typeof MoonIcon; from: "left" | "right"; at: number; top: number };

const SYNC_PHONE = { width: 232, top: 138, left: 64, right: 424 };
const SYNC_TRAVEL = 34;

/** Both parents track at once: an entry made on one phone travels through the hub and shows up on the other. */
export const ParentSyncScene = ({ copy }: { copy: SyncCopy }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame: frame - 10, fps, config: { damping: 16 } });
  const events: SyncEvent[] = [
    { text: copy.evt1, color: PURPLE, Icon: MoonIcon, from: "left", at: 46, top: 474 },
    { text: copy.evt2, color: BLUE, Icon: DiaperIcon, from: "right", at: 118, top: 554 },
  ];

  const phone = (x: number, tilt: number, delay: number, name: string) => {
    const s = spring({ frame: frame - delay, fps, config: { damping: 15 } });
    return (
      <div style={{ position: "absolute", left: x, top: SYNC_PHONE.top + (1 - s) * 80, width: SYNC_PHONE.width, opacity: s }}>
        <div style={{ textAlign: "center", color: CREAM, fontSize: 30, lineHeight: 1.2, fontWeight: 700, marginBottom: 10 }}>{name}</div>
        <Img
          src={assetUrl(sleepShot)}
          style={{ width: SYNC_PHONE.width, transform: `rotate(${tilt}deg)`, filter: "drop-shadow(0 18px 30px rgba(0,0,0,0.45))" }}
        />
      </div>
    );
  };

  const card = (event: SyncEvent, side: "left" | "right") => {
    const own = event.from === side;
    const s = spring({ frame: frame - event.at - (own ? 0 : SYNC_TRAVEL + 6), fps, config: { damping: 14, stiffness: 130 } });
    return (
      <div
        key={`${event.text}-${side}`}
        style={{
          position: "absolute",
          left: SYNC_PHONE[side] + SYNC_PHONE.width / 2 - 140,
          top: event.top,
          width: 280,
          height: 68,
          padding: "0 14px 0 10px",
          borderRadius: 22,
          background: "#fffaf0",
          boxShadow: "0 12px 26px rgba(8,10,34,0.42)",
          color: NIGHT,
          display: "flex",
          alignItems: "center",
          gap: 10,
          fontSize: 23,
          fontWeight: 700,
          lineHeight: 1.08,
          opacity: Math.min(1, s),
          transform: `translateY(${(1 - s) * 26}px) scale(${0.86 + s * 0.14})`,
        }}
      >
        <span style={{ width: 48, height: 48, flexShrink: 0, borderRadius: 16, background: `${NIGHT}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <event.Icon c={event.color} size={34} />
        </span>
        <span style={{ flex: 1 }}>{event.text}</span>
        <svg width={26} height={26} viewBox="0 0 26 26" style={{ flexShrink: 0 }}>
          <circle cx={13} cy={13} r={13} fill={SAGE} />
          <path d="M7.5 13.5l4 4 7-8" stroke="#fff" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
      </div>
    );
  };

  // The hub lights up while an entry passes through it.
  const pass = events.reduce((sum, e) => sum + interpolate(frame, [e.at + 8, e.at + 22, e.at + 48], [0, 1, 0], clamp), 0);

  const turn = events.reduce((sum, e) => sum + interpolate(frame, [e.at + 6, e.at + 6 + SYNC_TRAVEL], [0, 180], { ...clamp, easing: Easing.inOut(Easing.cubic) }), 0);

  return (
    <Frame>
      <Caption copy={copy} />
      {phone(SYNC_PHONE.left, -4, 14, copy.parent1)}
      {phone(SYNC_PHONE.right, 4, 24, copy.parent2)}

      {events.map((e) => {
        const t = interpolate(frame, [e.at + 6, e.at + 6 + SYNC_TRAVEL], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
        const x = e.from === "left" ? 230 + t * 260 : 490 - t * 260;
        return (
          <div
            key={e.text}
            style={{ position: "absolute", left: x - 11, top: 379, width: 22, height: 22, borderRadius: "50%", background: e.color, border: `3px solid ${CREAM}`, boxShadow: `0 0 26px 8px ${e.color}`, opacity: t > 0 && t < 1 ? 1 : 0 }}
          />
        );
      })}

      <div style={{ position: "absolute", top: 340, left: 310, width: 100, height: 100, display: "flex", alignItems: "center", justifyContent: "center", opacity: enter }}>
        <div style={{ position: "absolute", width: 96 + pass * 54, height: 96 + pass * 54, borderRadius: "50%", border: `4px solid ${SAGE}`, opacity: pass * 0.8 }} />
        <div style={{ width: 92, height: 92, borderRadius: "50%", background: `linear-gradient(160deg, #a5c9ba, ${SAGE})`, border: `4px solid ${NIGHT}`, boxShadow: "0 10px 24px rgba(8,10,34,0.45)", transform: `scale(${1 + pass * 0.08})`, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <svg width={50} height={50} viewBox="0 0 24 24" fill="none" stroke={NIGHT} strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" style={{ transform: `rotate(${turn}deg)` }}>
            <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8M21 3v5h-5M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16M3 21v-5h5" />
          </svg>
        </div>
      </div>

      {events.map((e) => (["left", "right"] as const).map((side) => card(e, side)))}
    </Frame>
  );
};
