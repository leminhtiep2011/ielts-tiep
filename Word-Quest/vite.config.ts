import { defineConfig } from 'vite';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = dirname(fileURLToPath(import.meta.url));
export default defineConfig({root,base:'./',publicDir:resolve(root,'public'),server:{host:'0.0.0.0',port:5178,strictPort:true},build:{outDir:resolve(root,'dist'),emptyOutDir:true,sourcemap:false,assetsDir:'assets'}});
