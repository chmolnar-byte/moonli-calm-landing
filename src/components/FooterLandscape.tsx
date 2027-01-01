import { useEffect, useRef, useState, type ReactNode } from "react";
import sceneDay from "@/assets/footer/scene-day.webp";
import sceneNight from "@/assets/footer/scene-night.webp";
import cloudBigDay from "@/assets/footer/cloud-big-day.webp";
import cloudBigNight from "@/assets/footer/cloud-big-night.webp";
import cloudSmallDay from "@/assets/footer/cloud-small-day.webp";
import cloudSmallNight from "@/assets/footer/cloud-small-night.webp";
import moon from "@/assets/footer/moon.webp";
import { assetUrl } from "@/lib/assetUrl";

type Asset = Parameters<typeof assetUrl>[0];
type PictureProps = { day: Asset; night: Asset; width: number; height: number; className: string };

/** Both versions are in the page; a lazy image that is not displayed is never downloaded. */
const DayNight = ({ day, night, width, height, className }: PictureProps) => (
  <>
    <img src={assetUrl(day)} alt="" width={width} height={height} loading="lazy" decoding="async" className={`${className} dark:hidden`} />
    <img src={assetUrl(night)} alt="" width={width} height={height} loading="lazy" decoding="async" className={`${className} hidden dark:block`} />
  </>
);

/** Painted landscape (scripts/generate-footer-scene.mjs) with the footer panel standing on its front hill. */
const FooterLandscape = ({ children }: { children: ReactNode }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`footer-land ${visible ? "is-visible" : ""}`}>
      <div className="footer-land-view" aria-hidden>
        <DayNight day={sceneDay} night={sceneNight} width={2000} height={1000} className="footer-land-scene" />
        <DayNight day={cloudSmallDay} night={cloudSmallNight} width={400} height={190} className="footer-land-cloud footer-land-cloud--small" />
        <DayNight day={cloudBigDay} night={cloudBigNight} width={740} height={330} className="footer-land-cloud footer-land-cloud--big" />
        <img src={assetUrl(moon)} alt="" width={520} height={520} loading="lazy" decoding="async" className="footer-land-moon" />
      </div>
      <div className="footer-land-panel">
        <div className="container">{children}</div>
      </div>
    </div>
  );
};

export default FooterLandscape;
