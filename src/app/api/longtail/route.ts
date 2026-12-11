import { NextResponse } from 'next/server';

export async function GET() {
  const apiKey = process.env.COINGECKO_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ error: 'COINGECKO_API_KEY nao configurada' }, { status: 500 });
  }
  const url = 'https://pro-api.coingecko.com/api/v3/onchain/networks/solana/trending_pools?page=1';
  const res = await fetch(url, {
    headers: { 'x-cg-pro-api-key': apiKey },
    next: { revalidate: 60 },
  });
  const data = await res.json();
  return NextResponse.json({
    attribution: 'Data by CoinGecko API',
    network: 'solana',
    pools: data?.data ?? [],
  });
}
