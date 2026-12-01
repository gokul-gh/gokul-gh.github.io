import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import icon from 'astro-icon';

export default defineConfig({
  site: 'https://gokul-gh.github.io/',
  integrations: [tailwind(), icon()],
});