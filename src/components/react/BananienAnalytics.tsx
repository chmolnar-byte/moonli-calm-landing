import AnalyticsPageView from "@/components/AnalyticsPageView";
import CookieBanner from "@/components/CookieBanner";
import { LanguageProvider } from "@/i18n/LanguageContext";
import type { Messages } from "@/i18n/translations";

/** Analytics nur mit Einwilligung, ohne Moonli-Navigation: Die Buchseite hat ein eigenes Design. */
const BananienAnalytics = ({ messages }: { messages: Messages }) => (
  <LanguageProvider language="de" messages={messages}>
    <AnalyticsPageView />
    <CookieBanner />
  </LanguageProvider>
);

export default BananienAnalytics;
