import type { ManifestV3Export } from "@crxjs/vite-plugin";


const manifest: ManifestV3Export = {
    manifest_version: 3,
    name: "AI Job Hunter",
    version: "1.0.0",
    description: "AI-powered LinkedIn job hunting assistant",
    content_scripts: [
        {
            matches: ["https://www.linkedin.com/*"],
            js: ["src/content/linkedin.ts"],
        },
    ],
    action: {
        default_popup: "index.html",
        default_title: "AI Job Hunter",
    },
    background: {
        service_worker: "src/background.ts",
        type: "module",
    },
    icons: {
        "16": "icons/icon16.png",
        "32": "icons/icon32.png",
        "48": "icons/icon48.png",
        "128": "icons/icon128.png",
    },
};

export default manifest;