import type { SourceProfile } from './scrapers/tracker';

export type NormalizedValorant = {
  profile: { displayName: string; avatar: string | null; level: number | null };
  mmr: { rankText: string | null; tier: number | null };
  meta: { sources: Array<{ name: string; ok: boolean }>; region: string | null; puuid: string | null; updatedAt: string };
};

function pickPrefer(results: SourceProfile[], prefer: string[], getter: (s: SourceProfile) => any) {
  for (const p of prefer) {
    const r = results.find((x) => x._source === (p as any));
    if (!r) continue;
    const v = getter(r);
    if (v !== undefined && v !== null && v !== '') return v;
  }
  for (const r of results) {
    const v = getter(r);
    if (v !== undefined && v !== null && v !== '') return v;
  }
  return null;
}

export function normalizeValorant(results: SourceProfile[], meta: { source: string; ok: boolean }[], region?: string, puuid?: string): NormalizedValorant {
  const prefer = ['tracker', 'dak', 'blitz'];
  const name = pickPrefer(results, prefer, (r) => r.name);
  const tag = pickPrefer(results, prefer, (r) => r.tag);
  const avatar = pickPrefer(results, prefer, (r) => r.avatarUrl);
  const level = pickPrefer(results, prefer, (r) => r.accountLevel);
  const rankText = pickPrefer(results, prefer, (r) => r.rankText);
  const tier = pickPrefer(results, prefer, (r) => r.rankTier);

  const displayName = [name, tag].filter(Boolean).join('#');

  return {
    profile: { displayName, avatar, level: level ?? null },
    mmr: { rankText: rankText ?? null, tier: tier ?? null },
    meta: {
      sources: meta.map((m) => ({ name: m.source, ok: m.ok })),
      region: region ?? null,
      puuid: puuid ?? null,
      updatedAt: new Date().toISOString(),
    },
  };
}


