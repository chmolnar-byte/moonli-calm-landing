import { Apple, Play } from "lucide-react";
import logo from "@/assets/logo.webp";
import shotRecipes from "@/assets/shot-recipes.webp";
import shotWakeWindow from "@/assets/shot-wake-window.webp";
import shotBlw from "@/assets/shot-blw.webp";
import { assetUrl } from "@/lib/assetUrl";
import { useLanguage } from "@/i18n/LanguageContext";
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

const recipesUrl = assetUrl(shotRecipes);
const wakeWindowUrl = assetUrl(shotWakeWindow);
const blwUrl = assetUrl(shotBlw);

const CTAFooter = () => {
  const { language, contentLanguage, t } = useLanguage();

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

      <nav aria-label={t("nav.guides")} className="border-t border-border py-8">
        <div className="container">
          <p className="mb-3 text-sm font-semibold text-foreground">{t("nav.guides")}</p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground">
            {FOOTER_TOPICS.map((topic) => (
              <li key={topic}>
                <a href={topicPath(contentLanguage, topic)} className="hover:text-foreground transition-colors">
                  {TOPIC_ANCHOR[topic][contentLanguage]}
                </a>
              </li>
            ))}
            {contentLanguage === "de" && (
              <>
                <li>
                  <a href={COMPARE_PAGE_PATH.pregnancy} className="hover:text-foreground transition-colors">
                    Schwangerschafts-Apps im Vergleich
                  </a>
                </li>
                <li>
                  <a href={COMPARE_PAGE_PATH.baby} className="hover:text-foreground transition-colors">
                    Baby-Apps im Vergleich
                  </a>
                </li>
              </>
            )}
            <li>
              <a href={featuresPath(contentLanguage)} className="hover:text-foreground transition-colors">
                {t("nav.features")}
              </a>
            </li>
            <li>
              <a href={guidesIndexPath(contentLanguage)} className="hover:text-foreground transition-colors">
                {t("nav.guides")} →
              </a>
            </li>
          </ul>
        </div>
      </nav>

      <div className="border-t border-border py-8">
        <div className="container">
          <p className="mb-6 text-sm text-muted-foreground max-w-3xl">
            {t("testimonials.trust").replace("🇦🇹 ", "")}
          </p>
          <div className="flex flex-col items-center gap-5 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
            <div className="flex items-center gap-2 text-sm text-muted-foreground shrink-0">
              <img src={assetUrl(logo)} alt="Moonli" className="w-5 h-5 rounded-full object-cover" />
              <span className="font-semibold text-foreground">MOONLI</span>
              <span>© {new Date().getFullYear()}</span>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2.5 text-sm text-muted-foreground sm:justify-end">
              <a href={guidesIndexPath(contentLanguage)} className="hover:text-foreground transition-colors whitespace-nowrap">{t("nav.guides")}</a>
              <a href="/cookies/" className="hover:text-foreground transition-colors whitespace-nowrap">{t("footer.cookies")}</a>
              <button
                type="button"
                onClick={() => window.dispatchEvent(new CustomEvent(OPEN_COOKIE_SETTINGS_EVENT))}
                className="hover:text-foreground transition-colors whitespace-nowrap"
              >
                {t("footer.cookieSettings")}
              </button>
              <a href="/terms/" className="hover:text-foreground transition-colors whitespace-nowrap">{t("footer.terms")}</a>
              <a href="/privacy/" className="hover:text-foreground transition-colors whitespace-nowrap">{t("footer.privacy")}</a>
              <a href="/data-deletion/" className="hover:text-foreground transition-colors whitespace-nowrap">{t("footer.dataDeletion")}</a>
              <a href="/imprint/" className="hover:text-foreground transition-colors whitespace-nowrap">{t("footer.imprint")}</a>
              <a href="mailto:hello@moonli.net" className="hover:text-foreground transition-colors whitespace-nowrap">hello@moonli.net</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default CTAFooter;
