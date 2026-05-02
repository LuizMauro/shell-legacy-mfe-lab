# shell-legacy-mfe-lab

Laboratório de estudo sobre migração gradual de um **dashboard monolítico legado** para uma arquitetura de **Micro Frontends** usando Module Federation.

## O problema

Um dashboard legado (jQuery + React class components + Redux) que carrega módulos dinamicamente via `window.Core.module[family][module].load()`. A ideia é migrar gradualmente para micro frontends modernos sem reescrever tudo de uma vez.

## A solução

Um **shell** que funciona como orquestrador e consegue carregar dois tipos de módulo:

| Tipo | Como carrega | Exemplo |
|------|-------------|---------|
| **MFE novo** | Module Federation (Vite) | `modulo1` |
| **Legado** | Script injection (`<script>` + `window.Core.module`) | `modulo2` |

As rotas são geradas **dinamicamente** a partir de um JSON de profiles (simulando uma API), igual o dashboard legado faz — sem `<Route>` hardcoded por módulo.

## Estrutura

```
shell-legacy-mfe-lab/
├── apps/
│   ├── shell/          # Orquestrador — carrega MFEs e módulos legados
│   │   └── src/
│   │       ├── App.tsx           # Rotas dinâmicas a partir do profiles.json
│   │       ├── LegacyModule.tsx  # Componente que carrega módulos legados
│   │       └── profiles.json     # Simula API de profiles (quais módulos existir)
│   └── modulo1/        # MFE novo — React + Vite + Module Federation
├── packages/
│   ├── design-system/  # Tokens e componentes compartilhados (Tamagui)
│   └── store/          # Estado global compartilhado (Zustand)
├── turbo.json          # Turborepo config
└── package.json        # Workspaces
```

## Como funciona

### profiles.json (simula a API)

```json
[
  {
    "name": "modulo1",
    "family": "merchant",
    "type": "mfe",
    "remoteName": "mfe_modulo1",
    "exposedModule": "./App"
  },
  {
    "name": "modulo2",
    "family": "merchant",
    "type": "legacy",
    "moduleBaseUrl": "http://localhost:4000"
  }
]
```

- `type: "mfe"` → carrega via Module Federation (lazy import)
- `type: "legacy"` → carrega via `LegacyModule` (script injection + `window.Core.module`)

### Fluxo de carregamento do módulo legado

1. Shell lê o `profiles.json`
2. Gera `<Route>` dinâmica para cada módulo legado
3. `LegacyModule` busca a versão em `/.currentVersion` (com fallback para `1.0.0`)
4. Injeta `<script>` e `<link>` no DOM
5. Chama `window.Core.module[family][module].load(data, {})`
6. No unmount, chama `.unload()` e limpa o container

Esse é o mesmo padrão que o dashboard legado usa internamente.

## Tech Stack

- **Monorepo**: npm workspaces + Turborepo
- **Build**: Vite
- **Module Federation**: @originjs/vite-plugin-federation
- **UI**: React 19 + TypeScript
- **Design System**: Tamagui (tokens compartilhados)
- **Estado**: Zustand
- **Roteamento**: React Router v6

## Rodando

```bash
# Instalar dependências
npm install

# Rodar tudo (shell + modulo1)
npm run dev
```

| App | Porta |
|-----|-------|
| Shell | http://localhost:3000 |
| Módulo 1 (MFE) | http://localhost:3001 |
| Módulo 2 (Legado) | http://localhost:4000 |

> O módulo 2 legado precisa estar rodando separadamente na porta 4000.

## Conceitos estudados

- Migração gradual de monolito para micro frontends
- Module Federation com Vite
- Carregamento dinâmico de módulos legados via script injection
- Coexistência de MFEs modernos e módulos legados no mesmo shell
- Monorepo com pacotes compartilhados (design system, store)
- Rotas dinâmicas baseadas em configuração (sem hardcode)
