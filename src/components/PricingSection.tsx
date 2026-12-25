import { CheckCircle2, Gift, X } from "lucide-react";
import { MagicCard } from "@/components/magic/MagicCard";
import MagneticCta from "@/components/MagneticCta";
import { useLanguage } from "@/i18n/LanguageContext";

type RowState = "included" | "excluded";

/** One scannable line: green check = included, muted cross = not part of this plan. */
const PlanRow = ({ label, state = "included", strong = false }: { label: string; state?: RowState; strong?: boolean }) => {
  const included = state === "included";

  return (
    <li className="flex items-start gap-3 py-1.5">
      {included ? (
        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden />
      ) : (
        <X className="mt-0.5 h-5 w-5 shrink-0 text-muted-foreground/50" aria-hidden />
      )}
      <span
        className={`text-base leading-snug ${
          included ? (strong ? "font-semibold text-foreground" : "font-medium text-foreground") : "text-muted-foreground/70"
        }`}
      >
        {label}
      </span>
    </li>
  );
};

const PricingSection = () => {
  const { t } = useLanguage();

  const freeIncluded = [t("pricing.p.free.in1"), t("pricing.p.free.nap"), t("pricing.free.kb.title"), t("pricing.p.free.in3")];
  const freeExcluded = ["noads", "partner", "kids", "solids", "window"].map((key) => t(`pricing.p.prem.${key}`));
  const premiumItems = ["noads", "partner", "kids", "solids", "window", "report", "media", "parent"];

  return (
    <section className="py-20 md:py-24">
      <div className="container">
        <div className="mb-12 max-w-xl">
          <h2 className="text-display-md mb-3 text-balance text-foreground">{t("pricing.title")}</h2>
          <p className="text-base text-muted-foreground max-w-[52ch]">{t("pricing.subtitle")}</p>
        </div>

        <div className="grid items-stretch gap-5 lg:grid-cols-2">
          <MagicCard className="h-full">
            <div className="flex flex-1 flex-col p-7 sm:p-8">
              <p className="text-sm font-semibold text-muted-foreground">{t("pricing.free.label")}</p>
              <h3 className="mt-3 text-[30px] font-semibold leading-tight tracking-tight text-foreground">Moonli Free</h3>
              <div className="mt-2 flex items-end gap-1">
                <span className="text-[46px] leading-none font-semibold text-foreground">0 €</span>
                <span className="text-muted-foreground text-lg font-semibold">/{t("pricing.forever")}</span>
              </div>
              <p className="mt-4 text-[17px] font-semibold leading-snug text-foreground">{t("pricing.p.free.lead")}</p>

              <ul className="mt-4">
                {freeIncluded.map((label) => (
                  <PlanRow key={label} label={label} />
                ))}
              </ul>

              <div className="mt-4 border-t border-border pt-4">
                <p className="mb-1 text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">{t("pricing.p.onlyPremium")}</p>
                <ul>
                  {freeExcluded.map((label) => (
                    <PlanRow key={label} label={label} state="excluded" />
                  ))}
                </ul>
              </div>

              <div className="mt-auto pt-8">
                <MagneticCta
                  href="/#download"
                  variant="ghost"
                  trackEventName="cta_click"
                  trackParams={{ cta: "download", location: "pricing_free" }}
                >
                  {t("hero.ctaDownload")}
                </MagneticCta>
              </div>
            </div>
          </MagicCard>

          <div className="h-full">
            <MagicCard beam className="h-full">
              <div className="flex flex-1 flex-col bg-[radial-gradient(120%_55%_at_100%_0%,hsl(var(--primary)/0.12),transparent_62%)] p-7 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="rounded-full bg-primary/15 px-3 py-1 text-xs font-bold uppercase tracking-[0.1em] text-primary">
                    {t("pricing.premium.mostSelected")}
                  </p>
                  <p className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-bold leading-none text-primary-foreground shadow-[0_10px_22px_-12px_hsl(var(--primary))]">
                    <Gift className="h-4 w-4 shrink-0" aria-hidden />
                    {t("pricing.premium.trialLead")}
                  </p>
                </div>
                <h3 className="mt-4 text-[30px] font-semibold leading-tight tracking-tight text-foreground">Moonli Premium</h3>
                <div className="mt-2 flex items-end gap-1">
                  <span className="text-[46px] leading-none font-semibold text-foreground">5 €</span>
                  <span className="text-muted-foreground text-lg font-semibold">/{t("pricing.month")}*</span>
                </div>
                <p className="mt-1.5 text-[13px] text-muted-foreground">{t("pricing.premium.priceNote")}</p>

                <p className="mt-4 text-[17px] font-semibold leading-snug text-foreground">{t("pricing.p.prem.lead")}</p>
                <ul className="mt-4">
                  {premiumItems.map((key, index) => (
                    <PlanRow key={key} label={t(`pricing.p.prem.${key}`)} strong={index < 4} />
                  ))}
                </ul>
                <p className="mt-2 pl-8 text-sm text-muted-foreground">{t("pricing.p.prem.more")}</p>

                <div className="mt-auto pt-8">
                  <p className="flex items-start gap-3 rounded-[1.25rem] bg-primary/10 px-4 py-3.5 text-sm leading-relaxed text-foreground/85">
                    <Gift className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden />
                    <span>{t("pricing.premium.trialNote")}</span>
                  </p>
                </div>
              </div>
            </MagicCard>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
