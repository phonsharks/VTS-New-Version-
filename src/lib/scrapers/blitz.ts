import { load } from 'cheerio';
import { getHtml } from '../http';
import type { SourceProfile } from './tracker';

type ScrapeOptions = { region?: string; timeoutMs?: number };

export async function scrapeBlitz(puuidOrRiotId: string, opts: ScrapeOptions = {}): Promise<SourceProfile> {
  const url = `https://blitz.gg/valorant/profile/${encodeURIComponent(puuidOrRiotId)}`;
  const html = await getHtml(url, { timeoutMs: opts.timeoutMs });
  const $ = load(html);

  // TODO: Gerçek DOM seçicileriyle doldurulmalı
  const name = $('selector-name').text().trim() || undefined;
  const tag = $('selector-tag').text().trim() || undefined;
  const avatarUrl = $('selector-avatar').attr('src') || undefined;
  const accountLevel = Number($('selector-level').text().trim()) || undefined;
  const rankText = $('selector-rank-text').text().trim() || undefined;
  const rankTier = Number($('selector-rank-tier').text().trim()) || undefined;

  return {
    name,
    tag,
    avatarUrl,
    accountLevel,
    rankText,
    rankTier,
    region: opts.region,
    puuid: puuidOrRiotId,
    lastUpdatedAt: new Date().toISOString(),
    _source: 'blitz',
  };
}


