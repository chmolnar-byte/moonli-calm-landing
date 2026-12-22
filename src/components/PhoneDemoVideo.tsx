import { Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

type PhoneDemoVideoProps = {
  label: string;
  poster: string;
  webm: string;
  mp4: string;
  className?: string;
  /** CSS mask built from the poster image, so it is held back together with it. */
  maskClass?: string;
};

const PhoneDemoVideo = ({
  label,
  poster,
  webm,
  mp4,
  className = "",
  maskClass = "",
}: PhoneDemoVideoProps) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [near, setNear] = useState(false);

  // <video poster> has no native lazy loading: hold it back until the phone is close to the screen.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setNear(true);
        io.disconnect();
      },
      { rootMargin: "800px 0px" },
    );
    io.observe(video);
    return () => io.disconnect();
  }, []);

  const start = () => {
    const video = videoRef.current;
    if (!video) return;
    setPlaying(true);
    void video.play().catch(() => setPlaying(false));
  };

  const pause = () => {
    videoRef.current?.pause();
    setPlaying(false);
  };

  return (
    <div className={near ? `${className} ${maskClass}` : className}>
      <video
        ref={videoRef}
        className="pointer-events-none aspect-[540/1106] select-none"
        poster={near ? poster : undefined}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden={playing ? undefined : true}
        aria-label={playing ? label : undefined}
      >
        <source src={webm} type="video/webm" />
        <source src={mp4} type="video/mp4" />
      </video>
      {!playing ? (
        <button type="button" className="demo-play" onClick={start} aria-label={`Video abspielen: ${label}`}>
          <span className="demo-play-mark">
            <Play className="h-3.5 w-3.5 fill-current" aria-hidden />
            Play
          </span>
        </button>
      ) : (
        <button type="button" className="demo-play demo-play--pause" onClick={pause} aria-label={`Video pausieren: ${label}`} />
      )}
    </div>
  );
};

export default PhoneDemoVideo;
