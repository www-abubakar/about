import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// For GitHub Pages project sites, set base to "/REPOSITORY-NAME/".
// Example: base: "/portfolio/" if your repository is named "portfolio".
export default defineConfig({
  plugins: [react()],
  base: "/",
});