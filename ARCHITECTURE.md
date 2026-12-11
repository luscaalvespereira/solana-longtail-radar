# Arquitetura, Pipeline, Framework e Organograma — Solana Long-Tail Survival & Narrative Radar

## Pipeline de Dados
`CoinGecko On-Chain API -> Normalizador Python/TS -> Motor de Score de Sobrevivencia -> Dashboard Web + Export JSON/CSV`

## Framework / Stack
- Next.js 16 + TypeScript + Tailwind + Route Handlers (/api/radar) + Recharts
- Seguranca: `ENV_ONLY` (chave nunca versionada no repositorio)

## Organograma do Sistema
```mermaid
flowchart TD
  U["Usuario / Juiz"] --> UI["Interface / App (solana-longtail-radar)"]
  UI --> API["Backend / Route Handler"]
  API --> CG["CoinGecko Pro API (Solana On-Chain)"]
  API --> SOL["Rede Solana (SPL / Pools / MWA)"]
  CG --> UI
```
