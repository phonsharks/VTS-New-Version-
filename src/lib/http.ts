/*
  HTTP yardımcıları: retry, timeout, User-Agent havuzu ve opsiyonel proxy desteği.
  Serverless (Vercel) uyumlu olacak şekilde global state tutmaktan kaçınır.
*/

type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export type FetchRetryOptions = {
  method?: HttpMethod;
  headers?: Record<string, string>;
  body?: BodyInit | null | undefined;
  timeoutMs?: number;
  retry?: number;
  backoffMs?: number;
  backoffJitterMs?: number;
  userAgent?: string;
  proxyUrl?: string | null;
  signal?: AbortSignal;
};

const DEFAULT_TIMEOUT_MS = Number(process.env.SCRAPING_TIMEOUT_MS || 10000);
const DEFAULT_RETRY = 2; // toplam deneme: 1 + retry
const DEFAULT_BACKOFF_MS = 500;
const DEFAULT_JITTER_MS = 250;

// Basit User-Agent havuzu (masum çeşitlilik için)
const USER_AGENTS: string[] = [
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/127.0.0.0 Safari/537.36',
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 13_5) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/16.5 Safari/605.1.15',
  'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/127.0.0.0 Safari/537.36',
];

function pickUserAgent(custom?: string): string {
  if (custom) return custom;
  const idx = Math.floor(Math.random() * USER_AGENTS.length);
  return USER_AGENTS[idx];
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function withTimeout<T>(promise: Promise<T>, ms: number, controller?: AbortController): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const id = setTimeout(() => {
      if (controller) controller.abort();
      reject(new Error(`Request timed out after ${ms}ms`));
    }, ms);
    promise
      .then((res) => {
        clearTimeout(id);
        resolve(res);
      })
      .catch((err) => {
        clearTimeout(id);
        reject(err);
      });
  });
}

export async function fetchWithRetry(url: string, opts: FetchRetryOptions = {}): Promise<Response> {
  const {
    method = 'GET',
    headers = {},
    body,
    timeoutMs = DEFAULT_TIMEOUT_MS,
    retry = DEFAULT_RETRY,
    backoffMs = DEFAULT_BACKOFF_MS,
    backoffJitterMs = DEFAULT_JITTER_MS,
    userAgent,
    proxyUrl = process.env.SCRAPING_PROXY_URL || null,
    signal,
  } = opts;

  const finalHeaders: Record<string, string> = {
    'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8',
    'Accept-Language': 'en-US,en;q=0.9',
    'Cache-Control': 'no-cache',
    'Pragma': 'no-cache',
    'User-Agent': pickUserAgent(userAgent),
    ...headers,
  };

  let attempt = 0;
  let lastError: unknown;

  while (attempt <= retry) {
    const controller = new AbortController();
    const combinedSignal = signal ? AbortSignal.any([signal, controller.signal]) : controller.signal;
    try {
      const targetUrl = proxyUrl ? `${proxyUrl}${proxyUrl.endsWith('/') ? '' : '/'}?url=${encodeURIComponent(url)}` : url;
      const resPromise = fetch(targetUrl, {
        method,
        headers: finalHeaders,
        body,
        redirect: 'follow',
        signal: combinedSignal,
      });
      const res = await withTimeout(resPromise, timeoutMs, controller);

      if (res.status >= 500 || res.status === 429) {
        throw new Error(`Upstream error: ${res.status}`);
      }

      return res;
    } catch (err) {
      lastError = err;
      attempt += 1;
      if (attempt > retry) break;
      const jitter = Math.floor(Math.random() * backoffJitterMs);
      await sleep(backoffMs * attempt + jitter);
    }
  }

  throw lastError instanceof Error ? lastError : new Error('fetchWithRetry failed');
}

export async function getHtml(url: string, opts: FetchRetryOptions = {}): Promise<string> {
  const res = await fetchWithRetry(url, {
    ...opts,
    headers: {
      ...opts.headers,
      'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8',
    },
  });
  return await res.text();
}

export async function getJson<T = unknown>(url: string, opts: FetchRetryOptions = {}): Promise<T> {
  const res = await fetchWithRetry(url, {
    ...opts,
    headers: {
      ...opts.headers,
      'Accept': 'application/json, text/plain, */*',
    },
  });
  return (await res.json()) as T;
}


