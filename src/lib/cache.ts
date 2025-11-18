/*
  Basit KV cache yardımcıları. Vercel KV REST API ile uyumlu olacak şekilde tasarlandı.
  Ortam değişkenleri: KV_REST_API_URL, KV_REST_API_TOKEN
*/

type KvSetOptions = {
  ttlSeconds?: number;
};

const KV_URL = process.env.KV_REST_API_URL;
const KV_TOKEN = process.env.KV_REST_API_TOKEN;

function ensureKvEnv() {
  if (!KV_URL || !KV_TOKEN) {
    throw new Error('Vercel KV env missing: KV_REST_API_URL / KV_REST_API_TOKEN');
  }
}

async function kvFetch(path: string, init?: RequestInit): Promise<Response> {
  ensureKvEnv();
  const url = `${KV_URL}${path}`;
  const res = await fetch(url, {
    ...init,
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${KV_TOKEN}`,
      ...(init && init.headers ? init.headers : {}),
    },
  });
  return res;
}

export async function kvGet<T = unknown>(key: string): Promise<T | null> {
  const res = await kvFetch(`/get/${encodeURIComponent(key)}`);
  if (res.status === 404) return null;
  if (!res.ok) {
    throw new Error(`KV get failed: ${res.status}`);
  }
  const data = (await res.json()) as { result: T | null };
  return data?.result ?? null;
}

export async function kvSet<T = unknown>(key: string, value: T, opts: KvSetOptions = {}): Promise<void> {
  const body: Record<string, unknown> = { value };
  if (opts.ttlSeconds && opts.ttlSeconds > 0) {
    body['ex'] = opts.ttlSeconds; // expire in seconds
  }

  const res = await kvFetch(`/set/${encodeURIComponent(key)}`, {
    method: 'POST',
    body: JSON.stringify(body),
  });
  if (!res.ok) {
    throw new Error(`KV set failed: ${res.status}`);
  }
}

export async function kvDel(key: string): Promise<boolean> {
  const res = await kvFetch(`/del/${encodeURIComponent(key)}`, { method: 'POST' });
  if (!res.ok) {
    throw new Error(`KV del failed: ${res.status}`);
  }
  const data = (await res.json()) as { result: number };
  return data.result > 0;
}



