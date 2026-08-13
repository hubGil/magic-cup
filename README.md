# Magic Cup

Ambientação 3D (Three.js / React Three Fiber) de um jogo de copos: uma base
de papelão kraft com três copos idênticos virados para baixo, um deles
escondendo uma bolinha. Feito para ser hospedado no GitHub Pages.

## Stack

- [Vite](https://vite.dev) + React + TypeScript
- [Three.js](https://threejs.org) via [@react-three/fiber](https://r3f.docs.pmnd.rs) e [@react-three/drei](https://github.com/pmndrs/drei)
- CSS puro seguindo **BEM** (bloco\_\_elemento--modificador)
- Componentes organizados em **Atomic Design**

## Estrutura

```
src/
  components/
    atoms/        # KraftBox, Cup, Ball — peças 3D isoladas
    molecules/     # CupsRow — os 3 copos + a bolinha escondida
    organisms/      # GameScene — composição da cena, luzes e sombras
    templates/       # GameCanvasTemplate — layout full-screen com o <Canvas>
    pages/            # HomePage — página montada pelo App
  styles/
    global.css        # reset e variáveis globais
```

Cada componente que tem CSS próprio guarda o arquivo `.css` ao lado do
`.tsx`, com classes no padrão BEM (ex.: `.game-canvas-template__canvas`).

## Rodando localmente

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Variáveis de ambiente

Nenhuma variável é necessária hoje. Se o projeto precisar de alguma chave ou
configuração sensível no futuro, copie `.env.example` para `.env.local`
(ignorado pelo git) e preencha por lá — nunca comitar `.env.local`.

## Deploy (GitHub Pages)

O workflow em `.github/workflows/deploy.yml` builda o projeto e publica a
pasta `dist/` no GitHub Pages a cada push na branch `main`.

Para funcionar após criar o repositório remoto:

1. Em **Settings → Pages**, defina a fonte como **GitHub Actions**.
2. Confira se `base` em `vite.config.ts` bate com o nome do repositório
   (hoje está `/magic-cup/`, correto se o repo se chamar `magic-cup`).
3. Dê push na branch `main` — o Actions builda e publica automaticamente.
