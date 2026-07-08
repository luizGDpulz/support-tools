import { defineConfig } from 'wxt';

// See https://wxt.dev/api/config.html
export default defineConfig({
  modules: ['@wxt-dev/module-vue'],
  manifest: {
    name: 'Support Tools',
    description: 'Ferramentas de suporte e automação.',
    browser_specific_settings: {
      gecko: {
        id: 'support-tools@dev.local',
      },
    },
  },
  runner: {
    // Firefox como navegador padrão para desenvolvimento
    binaries: {
      firefox: 'firefox',
    },
  },
});
