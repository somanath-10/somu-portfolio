import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";

function portfolioPages() {
  let siteUrl;
  return {
    name: "portfolio-pages",
    configResolved(config) {
      const env = loadEnv(config.mode, config.root, ["VITE_SITE_URL", "VERCEL_PROJECT_PRODUCTION_URL"]);
      siteUrl = env.VITE_SITE_URL || (env.VERCEL_PROJECT_PRODUCTION_URL && "https://" + env.VERCEL_PROJECT_PRODUCTION_URL);
    },
    transformIndexHtml(html) {
      if (!siteUrl) return html;
      const image = new URL("/assets/obsidian-knot.webp", siteUrl);
      return html.replaceAll('content="/assets/obsidian-knot.webp"', 'content="' + image.href + '"');
    },
    generateBundle: {
      order: "post",
      handler(_, bundle) {
        const home = bundle["index.html"];
        if (home?.type !== "asset") return;
        const source = String(home.source).replace(/<title>.*<\/title>/,
          '<meta name="robots" content="noindex" /><title>Page not found | Somanath Reddy</title>');
        this.emitFile({ type: "asset", fileName: "404.html", source });
      },
    },
  };
}

export default defineConfig({
  plugins: [react(), portfolioPages()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          react: ["react", "react-dom"],
          scroll: ["gsap", "gsap/ScrollTrigger", "lenis"],
          animation: ["motion/react"],
        },
      },
    },
  },
});
