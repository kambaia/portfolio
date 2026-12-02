import { createRoot } from "react-dom/client";
import { ReactLenis } from "lenis/react";
import "lenis/dist/lenis.css";
import "./index.css";
import App from "./App.jsx";
import { I18nProvider } from "./i18n/I18nProvider";

createRoot(document.getElementById("root")).render(
  <ReactLenis
    root
    options={{
      lerp: 0.08,
      duration: 1.2,
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.5,
    }}
  >
    <I18nProvider>
      <App />
    </I18nProvider>
  </ReactLenis>
);