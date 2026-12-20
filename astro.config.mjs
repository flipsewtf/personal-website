// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import mdx from '@astrojs/mdx';

import cloudflare from '@astrojs/cloudflare';

export default defineConfig({
    site: 'https://flipse.town',
    integrations: [sitemap(), mdx()],

    devToolbar: {
        enabled: true,
    },

    server: {
        host: true,
    },

    markdown: {
        shikiConfig: {
            theme: 'gruvbox-dark-hard',
        },
    },

    vite: {
        resolve: {
            alias: {
                '@': '/src',
            },
        },
        server: {
            watch: {
                usePolling: true,
                interval: 100,
            },
        },
    },

    adapter: cloudflare(),
});
