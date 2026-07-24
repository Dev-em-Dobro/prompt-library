# Prompt Library

Biblioteca de prompts para IA (ChatGPT, Claude e outras), com busca, filtros e personalização de prompts.

## Stack

- **Frontend:** React + Vite + TypeScript + Tailwind + shadcn/ui
- **Backend:** Express (API REST)
- **Deploy:** Vercel (static + serverless function em `/api`)

## Desenvolvimento local

```bash
npm install
npm run dev
```

A aplicação sobe em `http://localhost:5800` (ou na porta definida em `PORT`).

## Build e produção local

```bash
npm run build
npm start
```

## Deploy na Vercel

1. Importe o repositório no [Vercel](https://vercel.com)
2. Use as configs padrão (`build`: `npm run build`, output: `dist`)
3. O `vercel.json` já roteia `/api/*` para a function Express e o restante para o SPA

## Scripts

| Comando | Descrição |
|---------|-----------|
| `npm run dev` | Dev server (Express + Vite HMR) |
| `npm run build` | Build do frontend |
| `npm start` | Serve build de produção |
| `npm run check` | Typecheck |
