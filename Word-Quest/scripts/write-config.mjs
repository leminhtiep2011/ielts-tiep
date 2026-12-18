import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
const root = process.cwd();
const envFile = resolve(root, '.env');
try {
  for (const line of readFileSync(envFile, 'utf8').split(/\r?\n/)) {
    const match = line.match(/^\s*(?:export\s+)?([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (!match || process.env[match[1]]) continue;
    process.env[match[1]] = match[2].replace(/^['"]|['"]$/g, '');
  }
} catch {}
const config = {
  url: process.env.VITE_SUPABASE_URL || '',
  anonKey: process.env.VITE_SUPABASE_ANON_KEY || ''
};
writeFileSync(resolve(root, 'supabase-config.js'),
  '/* Generated from environment variables at build time. */\nwindow.WORD_QUEST_CONFIG = ' + JSON.stringify(config) + ';\n');
if (!config.url || !config.anonKey) console.warn('Supabase secrets not configured: build will run in demo mode.');
