import { Apple, Play } from "lucide-react";
import logo from "@/assets/logo.webp";
import shotRecipes from "@/assets/shot-recipes.webp";
import shotWakeWindow from "@/assets/shot-wake-window.webp";
import shotBlw from "@/assets/shot-blw.webp";
import { assetUrl } from "@/lib/assetUrl";
import { useLanguage } from "@/i18n/LanguageContext";
import FooterLandscape from "@/components/FooterLandscape";
import MagneticCta from "@/components/MagneticCta";
import { APP_STORE_URL, GOOGLE_PLAY_URL } from "@/constants/storeUrls";
import { guidesIndexPath, topicPath, TOPIC_ANCHOR, featuresPath, type TopicId } from "@/lib/guidePaths";

const FOOTER_TOPICS: TopicId[] = [
  "wake-windows",
  "sleep-regression",
  "sleep-routines",
  "solids",
  "blw",
  "growth",
];
import { COMPARE_PAGE_PATH } from "@/lib/appCompareCopy";
import { OPEN_COOKIE_SETTINGS_EVENT } from "@/lib/cookieConsent";

const bandGhost =
  "!border-white/25 !bg-transparent !text-[hsl(36_28%_94%)] !shadow-none hover:!bg-white/8";
const bandPrimary = "!bg-primary !text-primary-foreground !shadow-none";

const linkHover = "whitespace-nowrap transition-colors hover:text-foreground";

const recipesUrl = assetUrl(shotRecipes);
const wakeWindowUrl = assetUrl(shotWakeWindow);
const blwUrl = assetUrl(shotBlw);

const CTAFooter = () => {
  const { contentLanguage, t } = useLanguage();

  const links = [
    ...FOOTER_TOPICS.map((topic) => ({ href: topicPath(contentLanguage, topic), label: TOPIC_ANCHOR[topic][contentLanguage] })),
    ...(contentLanguage === "de"
      ? [
          { href: COMPARE_PAGE_PATH.pregnancy, label: "Schwangerschafts-Apps im Vergleich" },
          { href: COMPARE_PAGE_PATH.baby, label: "Baby-Apps im Vergleich" },
        ]
      : []),
    { href: featuresPath(contentLanguage), label: t("nav.features") },
    { href: guidesIndexPath(contentLanguage), label: `${t("nav.guides")} →` },
  ];

  return (
    <footer>
      <section id="download" className="py-16 md:py-24">
        <div className="container">
          <div className="grid overflow-hidden night-surface rounded-[1.75rem] lg:grid-cols-[minmax(0,1fr)_minmax(280px,0.92fr)]">
            <div className="flex flex-col justify-center px-7 py-10 sm:px-12 sm:py-14 lg:py-16 lg:pr-8">
              <h2 className="max-w-[16ch] text-balance text-display-md text-[hsl(36_28%_96%)]">
                {t("cta.title")}
              </h2>
              <p className="mt-4 max-w-[34ch] text-base leading-relaxed text-muted-foreground sm:text-lg">
                {t("cta.subtitle")}
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <MagneticCta
                  href={APP_STORE_URL}
                  variant="ghost"
                  faceClassName={bandGhost}
                  trackEventName="store_click"
                  trackParams={{ store: "app_store", location: "footer" }}
                >
                  <Apple className="w-5 h-5" />
                  {t("nav.appStore")}
                </MagneticCta>
                <MagneticCta
                  href={GOOGLE_PLAY_URL}
                  variant="primary"
                  faceClassName={bandPrimary}
                  trackEventName="store_click"
                  trackParams={{ store: "google_play", location: "footer" }}
                >
                  <Play className="w-5 h-5" />
                  {t("nav.googlePlay")}
                </MagneticCta>
              </div>
            </div>

            <div className="relative h-[300px] sm:h-[360px] lg:h-auto lg:min-h-[460px] [mask-image:linear-gradient(to_bottom,black_58%,transparent_96%)]">
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 opacity-70 [background-image:radial-gradient(hsl(36_28%_96%/0.22)_0.7px,transparent_0.7px)] [background-size:14px_14px] [mask-image:radial-gradient(ellipse_at_center,black_12%,transparent_70%)]"
              />
              <img
                src={recipesUrl}
                alt=""
                width={480}
                height={995}
                className="absolute bottom-[-18%] left-[7%] w-[36%] -rotate-[7deg] select-none"
                loading="lazy"
                decoding="async"
              />
              <img
                src={blwUrl}
                alt=""
                width={480}
                height={995}
                className="absolute bottom-[-18%] right-[7%] w-[36%] rotate-[7deg] select-none"
                loading="lazy"
                decoding="async"
              />
              <img
                src={wakeWindowUrl}
                alt="Moonli Smart Sleep"
                width={480}
                height={995}
                className="absolute bottom-[-10%] left-1/2 w-[42%] -translate-x-1/2 select-none"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
        </div>
      </section>

      <FooterLandscape>
        <div className="rounded-[1.75rem] bg-card px-6 py-8 text-card-foreground shadow-[0_24px_60px_-28px_rgb(20_20_45/0.55)] sm:px-10 sm:py-10">
          <div className="grid gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] md:gap-12">
            <div>
              <div className="flex items-center gap-3">
                <img src={assetUrl(logo)} alt="" width={44} height={44} loading="lazy" className="h-11 w-11 rounded-full object-cover" />
                <span className="text-xl font-semibold text-foreground">Moonli</span>
              </div>
              <p className="mt-4 max-w-[46ch] text-sm leading-relaxed text-muted-foreground">
                {t("testimonials.trust").replace("🇦🇹 ", "")}
              </p>
              <a href="mailto:hello@moonli.net" className={`mt-4 inline-block text-sm font-semibold text-foreground ${linkHover}`}>
                hello@moonli.net
              </a>
            </div>

            <nav aria-label={t("nav.guides")}>
              <p className="mb-3 text-sm font-semibold text-foreground">{t("nav.guides")}</p>
              <ul className="grid gap-x-8 gap-y-2.5 text-sm text-muted-foreground sm:grid-cols-2">
                {links.map(({ href, label }) => (
                  <li key={href}>
                    <a href={href} className={linkHover}>
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div className="mt-8 flex flex-col gap-4 border-t border-border pt-6 text-sm text-muted-foreground lg:flex-row lg:items-center lg:justify-between">
            <span className="shrink-0">© {new Date().getFullYear()} Moonli</span>
            <div className="flex flex-wrap gap-x-5 gap-y-2.5">
              <a href="/imprint/" className={linkHover}>{t("footer.imprint")}</a>
              <a href="/privacy/" className={linkHover}>{t("footer.privacy")}</a>
              <a href="/terms/" className={linkHover}>{t("footer.terms")}</a>
              <a href="/cookies/" className={linkHover}>{t("footer.cookies")}</a>
              <button
                type="button"
                onClick={() => window.dispatchEvent(new CustomEvent(OPEN_COOKIE_SETTINGS_EVENT))}
                className={linkHover}
              >
                {t("footer.cookieSettings")}
              </button>
              <a href="/data-deletion/" className={linkHover}>{t("footer.dataDeletion")}</a>
            </div>
          </div>
        </div>
      </FooterLandscape>
    </footer>
  );
};

export default CTAFooter;
