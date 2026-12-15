import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { useTheme } from "@/app/ThemeProvider";
import darkLandscape from "@/assets/background/terminal-dark-landscape.webm";
import darkLandscapeStill from "@/assets/background/terminal-dark-landscape.webp";
import darkPortrait from "@/assets/background/terminal-dark-portrait.webm";
import darkPortraitStill from "@/assets/background/terminal-dark-portrait.webp";
import lightLandscape from "@/assets/background/terminal-light-landscape.webm";
import lightLandscapeStill from "@/assets/background/terminal-light-landscape.webp";
import lightPortrait from "@/assets/background/terminal-light-portrait.webm";
import lightPortraitStill from "@/assets/background/terminal-light-portrait.webp";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/** Recorded by `tools/background-video/render.mjs`; each still is its video's first frame. */
const SCENES = {
  dark: {
    landscape: { video: darkLandscape, still: darkLandscapeStill },
    portrait: { video: darkPortrait, still: darkPortraitStill },
  },
  light: {
    landscape: { video: lightLandscape, still: lightLandscapeStill },
    portrait: { video: lightPortrait, still: lightPortraitStill },
  },
};

/** Past this shape the mark sits beside the heading instead of behind it. */
const LANDSCAPE = "(min-aspect-ratio: 11/10)";

/** The visitor has asked their browser to spend less data. */
const savesData = () =>
  (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true;

export function AmbientBackground() {
  const { pathname } = useLocation();
  const { theme } = useTheme();
  const reduced = useReducedMotion();
  const [shape, setShape] = useState<"landscape" | "portrait" | null>(null);
  const hero = pathname === "/";

  useEffect(() => {
    const query = window.matchMedia(LANDSCAPE);
    const update = () => setShape(query.matches ? "landscape" : "portrait");
    query.addEventListener("change", update);
    // Let the page and existing fog paint before requesting the picture.
    let second = 0;
    const first = requestAnimationFrame(() => {
      second = requestAnimationFrame(update);
    });
    return () => {
      query.removeEventListener("change", update);
      cancelAnimationFrame(first);
      cancelAnimationFrame(second);
    };
  }, []);

  const scene = shape && !reduced ? SCENES[theme][shape] : null;

  return (
    <div aria-hidden className="ambient pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="ambient-terminal" data-mode={hero ? "hero" : "ambient"}>
        {scene && <Terminal key={scene.still} {...scene} moving={hero} />}
      </div>
      <i className="ambient-fog" />
    </div>
  );
}

/**
 * The still, and on the home page its video over it. Every other page keeps
 * the still alone, so nothing moves behind a lab or downloads for one. The
 * video is asked for after the still has arrived and shows once it plays;
 * where it cannot (no VP9, autoplay refused), the still simply stays.
 */
function Terminal({ video, still, moving }: { video: string; still: string; moving: boolean }) {
  const [loaded, setLoaded] = useState(false);
  const [playing, setPlaying] = useState(false);
  const wanted = loaded && moving && !savesData();

  useEffect(() => {
    if (!wanted) setPlaying(false);
  }, [wanted]);

  return (
    <>
      <img src={still} alt="" onLoad={() => setLoaded(true)} className="ambient-picture" />
      {wanted && (
        <video
          src={video}
          autoPlay
          muted
          loop
          playsInline
          disablePictureInPicture
          tabIndex={-1}
          onPlaying={() => setPlaying(true)}
          className="ambient-picture"
          style={{ visibility: playing ? "visible" : "hidden" }}
        />
      )}
    </>
  );
}
