import React, { StrictMode, Suspense, lazy } from "react";
import {
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import { Analytics } from "@vercel/analytics/react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { EASE_OUT } from "./lib/motion";
import { AppErrorBoundary } from "./components/AppErrorBoundary";
import { NotFound } from "./components/NotFound";
import { ScrollToTop } from "./components/ScrollToTop";
import { useIsClient } from "./hooks/useIsClient";

// Lazy load pages to improve initial load performance
const ScalehubStartupLp = lazy(() =>
  import("./screens/ScalehubStartupLp").then((module) => ({
    default: module.ScalehubStartupLp,
  })),
);
const ProjectDetail = lazy(() =>
  import("./screens/ProjectDetail").then((module) => ({
    default: module.ProjectDetail,
  })),
);
const ProjectWriteup = lazy(() =>
  import("./screens/ProjectWriteup").then((module) => ({
    default: module.ProjectWriteup,
  })),
);
const Resume = lazy(() =>
  import("./pages/Resume").then((module) => ({ default: module.Resume })),
);
const Cv = lazy(() =>
  import("./pages/Cv").then((module) => ({ default: module.Cv })),
);
const Experience = lazy(() =>
  import("./pages/Experience").then((module) => ({ default: module.Experience })),
);
const SkillDetail = lazy(() =>
  import("./pages/SkillDetail").then((module) => ({
    default: module.SkillDetail,
  })),
);
const Presentations = lazy(() =>
  import("./pages/Presentations").then((module) => ({
    default: module.Presentations,
  })),
);
const Policy = lazy(() =>
  import("./pages/Policy").then((module) => ({ default: module.Policy })),
);
const Research = lazy(() =>
  import("./pages/Research").then((module) => ({ default: module.Research })),
);
const Industry = lazy(() =>
  import("./pages/Industry").then((module) => ({ default: module.Industry })),
);
const Education = lazy(() =>
  import("./pages/Education").then((module) => ({ default: module.Education })),
);

const LoadingFallback = () => (
  <div className="min-h-svh flex items-center justify-center bg-paper">
    <div className="animate-pulse flex flex-col items-center">
      <div className="h-12 w-12 bg-black/5 rounded-full mb-4"></div>
      <div className="h-4 w-32 bg-black/5 rounded-full"></div>
    </div>
  </div>
);

const AnimatedRoutes = () => {
  const location = useLocation();
  // The first page arrives as finished HTML, so it doesn't fade in from nothing.
  const isClient = useIsClient();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={isClient ? { opacity: 0 } : false}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.25, ease: EASE_OUT }}
      >
        <Routes location={location}>
          <Route path="/" element={<ScalehubStartupLp />} />
          <Route path="/project/:id" element={<ProjectDetail />} />
          <Route path="/project/:id/full" element={<ProjectWriteup />} />
          <Route path="/bio" element={<Resume />} />
          <Route path="/cv" element={<Cv />} />
          <Route path="/experience" element={<Experience />} />
          <Route path="/experience/:id" element={<SkillDetail />} />
          <Route path="/presentations" element={<Presentations />} />
          <Route path="/policy" element={<Policy />} />
          <Route path="/research" element={<Research />} />
          <Route path="/industry" element={<Industry />} />
          <Route path="/education" element={<Education />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
};

const RoutedApp = () => {
  const location = useLocation();

  return (
    <AppErrorBoundary key={location.pathname}>
      <ScrollToTop />
      <Suspense fallback={<LoadingFallback />}>
        <AnimatedRoutes />
      </Suspense>
    </AppErrorBoundary>
  );
};

/** Everything inside the router. The browser and the build render this same
 *  tree, each with its own router, so React can take over the prerendered HTML. */
export const App = ({ router: Router }: { router: React.FC<React.PropsWithChildren> }): JSX.Element => (
  <StrictMode>
    {/* reducedMotion="user" makes every motion component honor the OS
        "reduce motion" setting globally: transform and scroll animations are
        disabled so content lands without large slides, no per-component wiring. */}
    <MotionConfig reducedMotion="user">
      <Router>
        <RoutedApp />
      </Router>
    </MotionConfig>
    <Analytics />
  </StrictMode>
);
