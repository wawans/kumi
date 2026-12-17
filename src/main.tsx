import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import { ThemeProvider } from "@/components/ThemeContext";
import { ShikiProvider } from "@/components/ui/code-highlighted";
import { ToastProvider } from "@/components/ui/toast";
import { TooltipProvider } from "@/components/ui/tooltip";
import { RouterProvider } from "@/router";
import App from "./App";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeProvider>
      <RouterProvider>
        <ToastProvider>
          <TooltipProvider delay={250}>
            <ShikiProvider
              languages={["tsx", "typescript", "bash", "json", "css", "markdown"]}
            >
              <App />
            </ShikiProvider>
          </TooltipProvider>
        </ToastProvider>
      </RouterProvider>
    </ThemeProvider>
  </StrictMode>,
);
