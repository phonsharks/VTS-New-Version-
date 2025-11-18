import { NextRequest, NextResponse } from 'next/server';
import { kvGet, kvSet } from '../../../../lib/cache';
import { aggregateUser } from '../../../../lib/scrapers/aggregate';
import { normalizeValorant } from '../../../../lib/valorant-normalizer';

const TTL = Number(process.env.SCRAPE_CACHE_TTL_S || 14400);

export async function GET(req: NextRequest) {
  try {
    const puuid = req.nextUrl.searchParams.get('puuid');
    const region = req.nextUrl.searchParams.get('region') || undefined;
    if (!puuid) {
      return NextResponse.json({ error: 'Missing puuid' }, { status: 400 });
    }

    const cacheKey = `scraper:user:${puuid}`;
    const cached = await kvGet<any>(cacheKey);
    if (cached) {
      return NextResponse.json({ success: true, data: cached });
    }

    const agg = await aggregateUser(puuid, { region, timeoutMs: Number(process.env.SCRAPING_TIMEOUT_MS || 10000) });
    const normalized = normalizeValorant(
      agg.results,
      agg.meta.map((m) => ({ source: m.source, ok: m.ok })),
      region,
      puuid,
    );

    await kvSet(cacheKey, normalized, { ttlSeconds: TTL });
    return NextResponse.json({ success: true, data: normalized });
  } catch (e: any) {
    const msg = e?.message || 'Scraper error';
    const status = /429|rate/i.test(msg) ? 429 : 500;
    return NextResponse.json({ error: msg }, { status });
  }
}


