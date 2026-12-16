import { Route, Routes, useLocation } from "react-router-dom";
import { lazy, Suspense, useEffect } from "react";
import { AddressRouter } from "@/app/AddressRouter";
import { AmbientBackground } from "@/components/layout/AmbientBackground";
import { PageShell } from "@/components/layout/PageShell";
import { LabPage } from "@/pages/LabPage";
import { NotFoundPage } from "@/pages/NotFoundPage";

/**
 * The home page is its own chunk. A visitor who arrives on a lab, which is
 * how a shared link arrives, never needed the grid or the field of marks
 * behind it, and they were most of the entry bundle. The home page's own HTML
 * asks for the chunk alongside the entry (tools/prerender.mjs), so arriving
 * on the home page costs no extra round trip.
 */
const HomePage = lazy(() => import("@/pages/HomePage").then((m) => ({ default: m.HomePage })));

/** The calculator page and its simulator: their own chunk, fetched only there. */
const CalculatorPage = lazy(() =>
  import("@/pages/CalculatorPage").then((m) => ({ default: m.CalculatorPage })),
);

/**
 * What a lazy page stands in while its chunk arrives: an empty box one screen
 * tall.
 *
 * With nothing there (`fallback={null}`) the empty main collapsed and the
 * footer stood at the bottom of the screen until the page arrived and pushed
 * it out of view. That jump was most of the home page's layout shift, CLS
 * 0.26 on a laptop and 0.31 on a phone (tools/perf-shifts.mjs). Holding
 * the footer below the fold means nothing visible moves when the page
 * arrives.
 */
const pageFallback = <div aria-hidden className="min-h-dvh" />;

function ScrollToTop() {
  const { pathname } = useLocation();
  // Block body on purpose: `scrollTo` returns a Promise in current Chrome, and
  // a concise arrow would hand that back to React as a cleanup function.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

/**
 * The routes, inside the chrome.
 *
 * The shell itself is not keyed. It used to be — the whole thing, header and
 * footer included, was thrown away and rebuilt on every navigation so that
 * `AnimatePresence` could cross-fade it. That also replayed the header's
 * load-time signal on every click, which it is not meant to do. Only the main
 * region is keyed now, which is the only part that actually changes.
 */
function AnimatedRoutes() {
  const location = useLocation();
  return (
    <PageShell routeKey={location.pathname}>
      <Routes location={location}>
        <Route
          path="/"
          element={
            <Suspense fallback={pageFallback}>
              <HomePage />
            </Suspense>
          }
        />
        <Route path="/labs/:slug" element={<LabPage />} />
        <Route
          path="/calculator"
          element={
            <Suspense fallback={pageFallback}>
              <CalculatorPage />
            </Suspense>
          }
        />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </PageShell>
  );
}

export default function App() {
  return (
    <AddressRouter>
      {/* Outside the routes on purpose: the shell remounts on every
          navigation, and the room the pages stand in should not. */}
      <AmbientBackground />
      <ScrollToTop />
      <AnimatedRoutes />
    </AddressRouter>
  );
}
