import { defineConfig } from 'vite'

export default defineConfig({
    base: '/portfolio/web3/',
    build: {
        outDir: 'dist',
        assetsDir: 'assets'
    },
    publicDir: 'public'
})