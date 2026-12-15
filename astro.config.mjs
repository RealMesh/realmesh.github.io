// @ts-check
import { defineConfig } from 'astro/config';

// Organization site: served from the root of https://realmesh.github.io/
export default defineConfig({
  site: 'https://realmesh.github.io',
  trailingSlash: 'ignore',
});
