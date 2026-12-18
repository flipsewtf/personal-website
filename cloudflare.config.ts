import { bindings, defineConfig } from 'cf/config';

export default defineConfig((ctx) => {
    if (ctx.isPreview) {
        return {
            worker: {
                name: 'personal-website',
                compatibilityDate: '2026-10-31',
                assets: {
                    notFoundHandling: '404-page',
                },
                env: {
                    guestbook: bindings.d1({
                        name: 'guestbook',
                        id: '178162af-bde8-4dfb-9051-abe97346d437',
                    }),
                },
            },
        };
    }
    return {
        worker: {
            name: 'personal-website',
            compatibilityDate: '2026-10-31',
            assets: {
                notFoundHandling: '404-page',
            },
            env: {
                guestbook: bindings.d1({
                    name: 'guestbook',
                    id: '178162af-bde8-4dfb-9051-abe97346d437',
                }),
            },
        },
    };
});
