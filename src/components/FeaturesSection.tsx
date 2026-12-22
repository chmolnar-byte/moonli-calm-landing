import PhoneDemoVideo from "@/components/PhoneDemoVideo";
import { useLanguage } from "@/i18n/LanguageContext";
import { cn } from "@/lib/utils";
import { Plus } from "lucide-react";
import { useState } from "react";

type StageVideo = {
  poster: string;
  webm: string;
  mp4: string;
  maskClass: string;
};

type Stage = {
  id: string;
  title: string;
  kicker: string;
  desc: string;
  notes?: string[];
  video: StageVideo;
};

const FeaturesSection = () => {
  const { t } = useLanguage();
  const [active, setActive] = useState(0);

  const notes = t("features.tracking.items")
    .split("|")
    .map((item) => item.trim())
    .filter(Boolean);

  const stages: Stage[] = [
    {
      id: "tracking",
      title: t("features.tracking.title"),
      kicker: t("features.tracking.focus"),
      desc: t("features.tracking.desc"),
      notes,
      video: {
        poster: "/videos/tracking-poster.webp",
        webm: "/videos/tracking-loop.webm",
        mp4: "/videos/tracking-loop.mp4",
        maskClass: "demo-phone--tracking",
      },
    },
    {
      id: "knowledge",
      title: t("features.groups.knowledge.title"),
      kicker: t("features.groups.knowledge.subtitle"),
      desc: t("features.groups.knowledge.desc"),
      video: {
        poster: "/videos/knowledge-poster.webp",
        webm: "/videos/knowledge-loop.webm",
        mp4: "/videos/knowledge-loop.mp4",
        maskClass: "demo-phone--knowledge",
      },
    },
    {
      id: "sync",
      title: t("features.sync.title"),
      kicker: t("features.sync.focus"),
      desc: t("features.sync.desc"),
      video: {
        poster: "/videos/partner-poster.webp",
        webm: "/videos/partner-loop.webm",
        mp4: "/videos/partner-loop.mp4",
        maskClass: "demo-phone--partner",
      },
    },
    {
      id: "media",
      title: t("features.groups.entertainment.title"),
      kicker: t("features.groups.entertainment.subtitle"),
      desc: t("features.groups.entertainment.desc"),
      video: {
        poster: "/videos/media-poster.webp",
        webm: "/videos/media-loop.webm",
        mp4: "/videos/media-loop.mp4",
        maskClass: "demo-phone--media",
      },
    },
    {
      id: "parent",
      title: t("features.groups.parent.title"),
      kicker: t("features.groups.parent.subtitle"),
      desc: t("features.groups.parent.desc"),
      video: {
        poster: "/videos/parent-poster.webp",
        webm: "/videos/parent-loop.webm",
        mp4: "/videos/parent-loop.mp4",
        maskClass: "demo-phone--parent",
      },
    },
  ];

  const current = stages[active];

  return (
    <section className="relative py-14 md:py-20">
      <div className="container">
        <h2 className="mb-6 text-display-md text-foreground md:mb-8">{t("features.title")}</h2>

        <div className="lg:hidden">
          <div role="tablist" aria-label={t("features.title")} className="flex flex-wrap gap-2">
            {stages.map((stage, index) => (
              <button
                key={stage.id}
                type="button"
                role="tab"
                aria-selected={index === active}
                onClick={() => setActive(index)}
                className={cn(
                  "rounded-full border px-4 py-2 text-left text-[13px] font-semibold leading-tight transition-colors",
                  index === active
                    ? "border-foreground bg-foreground text-background"
                    : "border-border bg-card text-foreground/70",
                )}
              >
                {stage.title}
              </button>
            ))}
          </div>

          <div key={current.id} className="feature-swap">
            <div className="feature-stage-panel relative mt-8 flex justify-center rounded-[2rem] py-8">
              <PhoneDemoVideo
                label={current.title}
                poster={current.video.poster}
                webm={current.video.webm}
                mp4={current.video.mp4}
                className="demo-phone feature-stage-phone relative"
                maskClass={current.video.maskClass}
              />
            </div>

            <div className="mt-8 rounded-[1.75rem] border border-border bg-card p-6">
              <h3 className="text-[1.75rem] font-semibold leading-[1.1] tracking-[-0.03em] text-foreground">{current.title}</h3>
              <p className="mt-3 text-[15px] font-semibold text-primary">{current.kicker}</p>
              <p className="mt-2 text-base leading-relaxed text-muted-foreground">{current.desc}</p>
              {current.notes && (
                <ul className="mt-4 flex flex-wrap gap-2">
                  {current.notes.map((note) => (
                    <li key={note} className="rounded-full bg-foreground/[0.06] px-3 py-1.5 text-sm font-semibold text-foreground/80">
                      {note}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>

        <div className="hidden items-center gap-8 lg:grid lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-16 xl:gap-24">
          <div className="order-2 lg:order-1" role="tablist" aria-label={t("features.title")}>
            {stages.map((stage, index) => {
              const selected = index === active;
              return (
                <button
                  key={stage.id}
                  type="button"
                  role="tab"
                  id={`feature-tab-${stage.id}`}
                  aria-selected={selected}
                  aria-controls="feature-stage"
                  onClick={() => setActive(index)}
                  className={cn(
                    "feature-topic group relative block w-full rounded-[1.5rem] border border-transparent px-7 py-4 text-left",
                    selected && "feature-topic--active my-2 border-border bg-card py-7 shadow-[0_20px_44px_-32px_hsl(24_24%_12%/0.5)]",
                  )}
                >
                  <span
                    className={cn(
                      "feature-topic-title block font-semibold tracking-[-0.035em]",
                      selected
                        ? "text-[1.7rem] leading-[1.05] text-foreground sm:text-[2.15rem]"
                        : "pr-10 text-xl text-foreground/70 sm:text-2xl",
                    )}
                  >
                    {stage.title}
                  </span>
                  {!selected && (
                    <Plus className="absolute right-7 top-1/2 h-5 w-5 -translate-y-1/2 text-primary" aria-hidden />
                  )}
                  {selected && (
                    <span className="mt-3 block max-w-[46ch]">
                      <span className="block text-sm font-semibold text-primary">{stage.kicker}</span>
                      <span className="mt-1.5 block text-[15px] leading-relaxed text-muted-foreground">
                        {stage.desc}
                      </span>
                      {stage.notes && (
                        <span className="mt-4 flex flex-wrap gap-2 text-sm font-semibold text-foreground/80">
                          {stage.notes.map((note) => (
                            <span key={note} className="rounded-full bg-foreground/[0.06] px-3 py-1.5">
                              {note}
                            </span>
                          ))}
                        </span>
                      )}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <div
            id="feature-stage"
            role="tabpanel"
            aria-labelledby={`feature-tab-${current.id}`}
            className="order-1 flex justify-center lg:order-2"
          >
            <div className="feature-stage-panel rounded-[2.5rem] px-14 py-10 xl:px-20">
              <div key={current.id} className="feature-swap relative">
                <PhoneDemoVideo
                  label={current.title}
                  poster={current.video.poster}
                  webm={current.video.webm}
                  mp4={current.video.mp4}
                  className="demo-phone feature-stage-phone relative"
                maskClass={current.video.maskClass}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
