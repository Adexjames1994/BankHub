// import { defineConfig } from "vite";
// import react from "@vitejs/plugin-react-swc";
// import tailwindcss from "@tailwindcss/vite";

// // https://vite.dev/config/
// export default defineConfig({
//   plugins: [react(), tailwindcss()],
// });


// import { defineConfig } from "vite";
// import react from "@vitejs/plugin-react-swc";
// import tailwindcss from "@tailwindcss/vite";
// import { VitePWA } from "vite-plugin-pwa";

// export default defineConfig({
//   base: "./",

//   plugins: [
//     react(),
//     tailwindcss(),

//     VitePWA({
//       registerType: "autoUpdate",

//       includeAssets: [
//         "favicon.svg",
//         "favicon.ico",
//         "robots.txt",
//       ],

//       manifest: {
//         name: "Open Banking Hub",
//         short_name: "Banking Hub",
//         description:
//           "Manage your accounts, spending, financial insights, and credit score in one secure place.",

//         start_url: "/",
//         scope: "/",

//         display: "standalone",

//         theme_color: "#2563EB",
//         background_color: "#F8FAFC",

//         orientation: "portrait",

//         icons: [
//           {
//             src: "/pwa-192x192.png",
//             sizes: "192x192",
//             type: "image/png",
//           },
//           {
//             src: "/pwa-512x512.png",
//             sizes: "512x512",
//             type: "image/png",
//           },
//           {
//             src: "/pwa-512x512.png",
//             sizes: "512x512",
//             type: "image/png",
//             purpose: "any maskable",
//           },
//         ],
//       },

//       workbox: {
//         globPatterns: [
//           "**/*.{js,css,html,png,jpg,jpeg,svg,ico,woff2}",
//         ],

//         navigateFallback: "index.html",

//         runtimeCaching: [
//           {
//             urlPattern: /^https:\/\/fonts\.(googleapis|gstatic)\.com\/.*/i,
//             handler: "CacheFirst",
//             options: {
//               cacheName: "google-fonts",
//               expiration: {
//                 maxEntries: 10,
//                 maxAgeSeconds: 60 * 60 * 24 * 365,
//               },
//             },
//           },
//         ],
//       },
//     }),
//   ],
// });

import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import tailwindcss from "@tailwindcss/vite";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  base: "./",

  plugins: [
    react(),
    tailwindcss(),

    VitePWA({
      registerType: "autoUpdate",

      includeAssets: [
        "favicon.svg",
        "favicon.ico",
        "robots.txt",
      ],

      manifest: {
        name: "Open Banking Hub",
        short_name: "Banking Hub",
        description:
          "Manage your accounts, spending, financial insights, and credit score in one secure place.",
        start_url: "/",
        scope: "/",
        display: "standalone",
        theme_color: "#2563EB",
        background_color: "#F8FAFC",
        orientation: "portrait",

        icons: [
          {
            src: "/pwa-192x192.png",
            sizes: "192x192",
            type: "image/png",
          },
          {
            src: "/pwa-512x512.png",
            sizes: "512x512",
            type: "image/png",
          },
          {
            src: "/pwa-512x512.png",
            sizes: "512x512",
            type: "image/png",
            purpose: "any maskable",
          },
        ],
      },

      workbox: {
        globPatterns: [
          "**/*.{js,css,html,png,jpg,jpeg,svg,ico,woff2}",
        ],

        navigateFallback: "index.html",

        runtimeCaching: [
          {
            urlPattern: /^https:\/\/fonts\.(googleapis|gstatic)\.com\/.*/i,
            handler: "CacheFirst",
            options: {
              cacheName: "google-fonts",
              expiration: {
                maxEntries: 10,
                maxAgeSeconds: 60 * 60 * 24 * 365,
              },
            },
          },
        ],
      },
    }),
  ],

  server: {
    watch: {
      ignored: [
        "**/release/**",
        "**/dist/**",
        "**/node_modules/**",
      ],
    },
  },
});