import { defineConfig } from 'vite';

export default defineConfig({
    base: '/EduES/',

    build: {
        rollupOptions: {
            input: {
                main: 'index.html',
                orientacoes: 'orientacoes.html',
                videoaulas: 'videoaulas.html',
                bibliografia: 'bibliografia.html',
                planejamento: 'planejamento.html',
            },
        },
    },
});