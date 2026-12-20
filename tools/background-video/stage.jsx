import { createRoot } from "react-dom/client";
import FaultyTerminal from "./FaultyTerminal.jsx";

/** The terminal as the home page draws it, with a fixed seed so every run matches. */
const light = new URLSearchParams(location.search).get("theme") === "light";

createRoot(document.getElementById("root")).render(
  <FaultyTerminal
    tint={light ? "#4A6A96" : "#409CFF"}
    lightMode={light}
    glyphs="blocks"
    scale={1.5}
    digitSize={1.2}
    timeScale={0.5}
    brightness={light ? 0.45 : 0.75}
    glow={light ? 0.25 : 0.5}
    persistence={0.5}
    mouseStrength={0.5}
    mouseGlow={0.6}
    curvature={0.1}
    vignette={0.25}
    clickEffect="glitch"
    mouseReact
    glitchAmount={1}
    flickerAmount={1}
    pageLoadAnimation={false}
    variation={3.7}
    dpr={1}
  />,
);
