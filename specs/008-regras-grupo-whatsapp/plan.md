# Plano 008 — Regras do Grupo do WhatsApp

**Spec:** ./spec.md

## Abordagem
Página estática no padrão das demais (`PageShell`), com o texto em `src/data.js`.

## Arquitetura e arquivos afetados
| Arquivo | Mudança |
|---|---|
| `src/data.js` | `groupRules` (regras e frases finais) |
| `src/pages/RegrasGrupo.jsx` (novo) | Lista numerada de regras |
| `src/App.jsx` | Rota `/regras-grupo-whatsapp` |
| `src/components/Header.jsx` | Item "Regras"; menu horizontal a partir de `xl`, espaçamento `gap-4` |
| `src/components/Footer.jsx` | Link "Regras do grupo do WhatsApp" |

## Modelo de dados
`groupRules = { rules: [{ title, items: [string] }], closing: [string] }`.

## Riscos e dependências
- O menu já estava cheio; por isso o rótulo curto e o ponto de quebra maior.

## Verificação
`npm run build`; abrir a página em 360, 1024 e 1280 px.
