import { lazy, Suspense } from "react";
import { information } from "./data/information";
import { Recovery, Connectivity } from "./components/Recovery";
import Entrance from "./components/Entrance";
import SiteLayout from "./components/layout/SiteLayout";
import { createRoot } from "react-dom/client";
import "./fonts.css";
import "@fontsource/playfair-display/latin-700-italic.css";
import "./style.css";
import "./themes.css";
import "./services.css";
import App from "./App";
import { BrowserRouter, Routes, Route } from "react-router";
import { MotionConfig } from "framer-motion";
const AuthLayout = lazy(() =>
  import("./auth/Auth").then((m) => ({ default: m.AuthLayout })),
);
const AuthPage = lazy(() =>
  import("./auth/Auth").then((m) => ({ default: m.AuthPage })),
);
import "./public.css";
const Information = lazy(() => import("./pages/Information"));
const About = lazy(() => import("./pages/About"));
const SecurityDemo =
  import.meta.env.MODE === "connected"
    ? lazy(() => import("./auth/SecurityDemo"))
    : null;
const Services = lazy(() => import("./pages/Services"));
const Academy = lazy(() => import("./pages/Academy"));
const Careers = lazy(() => import("./pages/Careers"));
const NotFound = lazy(() => import("./pages/NotFound"));
const lite =
  navigator.hardwareConcurrency <= 4 ||
  matchMedia("(prefers-reduced-motion: reduce)").matches;
if (lite) document.documentElement.classList.add("lite");
createRoot(document.getElementById("root")!).render(
  <MotionConfig reducedMotion={lite ? "always" : "user"}>
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Recovery>
        <Connectivity />
        <Entrance />
        <Routes>
          <Route element={<SiteLayout />}>
            <Route index element={<App lite={lite} />} />
            <Route path="about" element={<About />} />
            <Route path="services" element={<Services />} />
            <Route path="academy" element={<Academy />} />
            <Route path="careers" element={<Careers />} />
            {information.map(([, path]) => (
              <Route
                key={path}
                path={path}
                element={<Information key={path} path={path} />}
              />
            ))}
            <Route path="*" element={<NotFound />} />
          </Route>
          <Route
            element={
              <Suspense
                fallback={
                  <div className="route-loading" role="status">
                    Loading…
                  </div>
                }
              >
                <AuthLayout />
              </Suspense>
            }
          >
            {SecurityDemo && (
              <Route
                path="security-demo"
                element={
                  <Suspense
                    fallback={
                      <p role="status" style={{ minHeight: "30rem" }}>
                        Loading…
                      </p>
                    }
                  >
                    <SecurityDemo />
                  </Suspense>
                }
              />
            )}
            <Route path="/login" element={<AuthPage mode="login" />} />
            <Route path="/signup" element={<AuthPage mode="signup" />} />
            <Route
              path="/forgot-password"
              element={<AuthPage mode="forgot-password" />}
            />
          </Route>
        </Routes>
      </Recovery>
    </BrowserRouter>
  </MotionConfig>,
);
