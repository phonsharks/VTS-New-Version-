import { scrapeTracker, type SourceProfile } from './tracker';
import { scrapeDak } from './dak';
import { scrapeBlitz } from './blitz';

type Opts = { region?: string; timeoutMs?: number };

export async function aggregateUser(puuidOrRiotId: string, opts: Opts = {}) {
  const settled = await Promise.allSettled<SourceProfile>([
    scrapeTracker(puuidOrRiotId, opts),
    scrapeDak(puuidOrRiotId, opts),
    scrapeBlitz(puuidOrRiotId, opts),
  ]);

  const labels = ['tracker', 'dak', 'blitz'] as const;
  const results: SourceProfile[] = [];
  const meta: Array<{ source: string; ok: boolean; reason?: string }> = [];

  for (let i = 0; i < settled.length; i++) {
    const s = settled[i];
    const name = labels[i];
    if (s.status === 'fulfilled') {
      results.push(s.value);
      meta.push({ source: name, ok: true });
    } else {
      meta.push({ source: name, ok: false, reason: s.reason instanceof Error ? s.reason.message : 'error' });
    }
  }

  return { results, meta };
}


