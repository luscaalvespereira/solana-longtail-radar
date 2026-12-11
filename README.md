# GeckoPulse — Solana Long-Tail Survival & Narrative Radar

> **Data by CoinGecko API** | Hackathon Long Tail (CoinGecko API x Superteam Solana)

## Descricao
Radar analitico de sobrevivencia de tokens (7/30 dias) e rotacao de narrativas (AI, DePIN, RWA, Payments) na rede Solana usando dados on-chain da CoinGecko API.

## O que e novo desde 01/12/2026
- Projeto criado integralmente para o Hackathon Long Tail (janela 01/12/2026 a 15/12/2026).

## How CoinGecko API is used
Consome /onchain/networks/solana/trending_pools, /onchain/networks/solana/new_pools e /onchain/simple/networks/solana/token_price/{addrs} via plano Analyst.

## How Solana is used
Consulta pools e tokens nativos da rede Solana (/onchain/networks/solana/...) e exibe metricas de liquidez, volume e sobrevivencia por endereco SPL.

## Setup local
1. Copie `.env.example` para `.env.local` e preencha `COINGECKO_API_KEY`.
2. Instale dependencias: `npm install`
3. Rode localmente: `npm run dev`
