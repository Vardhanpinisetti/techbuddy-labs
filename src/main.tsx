import { createRoot } from "react-dom/client";
import "@fontsource-variable/manrope/index.css";
import "@fontsource-variable/inter/index.css";
import "@fontsource/playfair-display/latin-700-italic.css";
import "./style.css";
import "./themes.css";
import "./services.css";
import App from "./App";
import { BrowserRouter, Routes, Route } from "react-router";
import { MotionConfig } from "framer-motion";
import { AuthLayout, AuthPage } from "./auth/Auth";
import "./auth/auth.css";
const lite =
  navigator.hardwareConcurrency <= 4 ||
  matchMedia("(prefers-reduced-motion: reduce)").matches;
if (lite) document.documentElement.classList.add("lite");
createRoot(document.getElementById("root")!).render(
  <MotionConfig reducedMotion={lite ? "always" : "user"}>
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Routes>
        <Route path="/" element={<App lite={lite} />} />
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<AuthPage mode="login" />} />
          <Route path="/signup" element={<AuthPage mode="signup" />} />
          <Route
            path="/forgot-password"
            element={<AuthPage mode="forgot-password" />}
          />
        </Route>
        <Route path="*" element={<App lite={lite} />} />
      </Routes>
    </BrowserRouter>
  </MotionConfig>,
);
