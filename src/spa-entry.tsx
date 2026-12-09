// Browser entry for the static (Hostinger) build only — see vite.static.config.ts.
// The root route's shell renders <html>, so the app mounts on the document itself.
import { RouterProvider } from "@tanstack/react-router";
import { createRoot } from "react-dom/client";

import { getRouter } from "./router";
// Render-blocking copy of the stylesheet so the first paint is styled.
import "./styles.css";

createRoot(document).render(<RouterProvider router={getRouter()} />);
