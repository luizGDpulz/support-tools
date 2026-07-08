# Support Tools

Extensão modular para navegadores, focada em automações e ferramentas de produtividade para aplicações web de suporte e sistemas corporativos.

## Stack

- **Framework:** [WXT](https://wxt.dev/) (Manifest V3)
- **Linguagem:** TypeScript
- **UI:** Vue 3 (popup e options)
- **Gerenciador de pacotes:** pnpm
- **Navegador principal:** Firefox (compatível com Chromium)

## Estrutura

```
entrypoints/         → Pontos de entrada da extensão (background, content scripts, popup)
components/          → Componentes Vue reutilizáveis
assets/              → Recursos estáticos (imagens, CSS)
public/              → Arquivos copiados diretamente para o build
wxt.config.ts        → Configuração central da extensão e do manifest
```

## Scripts

```bash
pnpm dev:firefox     # Desenvolvimento com hot-reload no Firefox
pnpm dev             # Desenvolvimento no Chrome
pnpm build:firefox   # Build de produção para Firefox
pnpm build           # Build de produção para Chrome
pnpm zip:firefox     # Empacota para publicação no Firefox
```

## IDE

- [VS Code](https://code.visualstudio.com/) + [Volar](https://marketplace.visualstudio.com/items?itemName=Vue.volar)

## Licença

[EUPL-1.2](LICENSE)
