import {build} from 'vite'
import {pathToFileURL} from 'node:url'
import {resolve} from 'node:path'
await build({build:{ssr:'scripts/prerender.tsx',outDir:'dist-ssr',copyPublicDir:false,rollupOptions:{output:{entryFileNames:'render.mjs'}}}})
await import(pathToFileURL(resolve('dist-ssr/render.mjs')))
