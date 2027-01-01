import { defineConfig, fontProviders } from "astro/config";

export default defineConfig({
  site: "https://landing-lab-02-goodside.vercel.app",
  fonts: [
    {
      provider: fontProviders.fontsource(),
      name: "Figtree",
      cssVariable: "--font-sans",
      weights: ["400 700"],
      styles: ["normal"],
      fallbacks: ["sans-serif"],
    },
  ],
});
