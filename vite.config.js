import { defineConfig } from 'vite';

export default defineConfig({
    base: './',
    define: {
        'process.env.NODE_ENV': JSON.stringify('production')
    },
    build: {
        outDir: 'react-build',
        emptyOutDir: true,
        minify: true,
        lib: {
            entry: 'src/main.jsx',
            formats: ['es'],
            fileName: () => 'app.js',
            cssFileName: 'app'
        },
        rollupOptions: {
            output: {
                entryFileNames: 'assets/app.js',
                assetFileNames: 'assets/[name][extname]'
            }
        }
    }
});
