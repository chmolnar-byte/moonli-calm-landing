import { useLanguage } from "@/i18n/LanguageContext";
import { GUIDE_UI } from "@/lib/guideUi";

/** Day scene in light mode, night scene in dark mode; the hidden one is never downloaded (lazy + display: none). */
const SCENES = [
  { src: "/images/guides/care-work.jpg", visibility: "dark:hidden" },
  { src: "/images/guides/night-exhaustion.jpg", visibility: "hidden dark:block" },
];

const FounderSection = () => {
  const { t, contentLanguage } = useLanguage();

  return (
    <section className="relative py-20 md:py-24">
      <div className="container relative z-10">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <figure className="lg:order-2">
            <div className="overflow-hidden rounded-[2rem] shadow-[0_24px_60px_-36px_hsl(24_24%_12%/0.45)]">
              {SCENES.map(({ src, visibility }) => (
                <img
                  key={src}
                  src={src}
                  alt=""
                  width={1280}
                  height={720}
                  className={`h-auto w-full ${visibility}`}
                  loading="lazy"
                  decoding="async"
                />
              ))}
            </div>
            <figcaption className="mt-3 text-center text-xs text-muted-foreground">
              {GUIDE_UI[contentLanguage].imageCredit}
            </figcaption>
          </figure>
          <div className="max-w-[62ch]">
            <h2 className="mb-5 text-balance text-display-md text-foreground">{t("pricing.about.title")}</h2>
            <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">{t("pricing.about.text")}</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FounderSection;
