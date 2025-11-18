## VTS Dashboard – Riot (API) + Scraper Alternatifli Mimari

### Genel Bakış
- Amaç: Valorant oyuncu verilerini göstermek (profil, seviye, rank/MMR).
- Modlar:
  - Riot API modu: Resmi API ile veri çekme.
  - Scraper modu: tracker.gg / dak.gg / blitz.gg gibi 3. parti sitelerden scraping ile veri toplama.
- Seçim (Feature Flag): `USE_SCRAPER=true|false` ile çalışma modu belirlenir.

### Proje Yapısı (özet)
- `src/app/api/riot/userinfo/route.ts`: Ana API rotası (flag ile akış seçimi).
- `src/lib/http.ts`: Retry/timeout/UA rotasyonu/proxy destekli HTTP wrapper.
- `src/lib/cache.ts`: Vercel KV üzerinden cache yardımcıları.
- `src/lib/scrapers/`: Her kaynak için adaptörler ve `aggregate` toplayıcı.
- `src/lib/valorant-normalizer.ts`: Farklı kaynak verilerini tek modele çevirir.

---

## Kurulum

### Gereksinimler
- Node.js 18+
- Yarn veya npm
- (Scraper modu) Vercel KV hesabı ve `KV_REST_API_URL`, `KV_REST_API_TOKEN`

### Bağımlılıklar
```bash
yarn
# veya
npm install
```

Scraper adaptörleri için:
```bash
yarn add cheerio
# veya
npm i cheerio
```

---

## Çalıştırma

### Geliştirme
```bash
yarn dev
# veya
npm run dev
```

### Build + Start
```bash
yarn build && yarn start
# veya
npm run build && npm run start
```

---

## Ortam Değişkenleri

### Zorunlu (moda göre)
- Riot API modu:
  - Mevcut `.env` değerlerin (NextAuth, MongoDB vs.) aynen kullanılmalı
- Scraper modu:
  - `USE_SCRAPER=true`
  - `KV_REST_API_URL` (Vercel KV REST)
  - `KV_REST_API_TOKEN` (Vercel KV Token)

### Ortak/İsteğe Bağlı
- `SCRAPE_CACHE_TTL_S` (örn. 14400 = 4 saat)
- `SCRAPING_TIMEOUT_MS` (örn. 10000–12000)
- `SCRAPING_PROXY_URL` (opsiyonel, anti-bot/JS-render için)
- `NEXTAUTH_URL`, `NEXTAUTH_SECRET`, DB bilgileri vb. mevcut değişkenler

Örnek `.env.local`:
```bash
# Mod seçimi
USE_SCRAPER=false

# KV (Scraper modu için zorunlu)
KV_REST_API_URL=https://api.kv.vercel-storage.com
KV_REST_API_TOKEN=xxxxx

# Scraper ayarları
SCRAPE_CACHE_TTL_S=14400
SCRAPING_TIMEOUT_MS=10000
# SCRAPING_PROXY_URL=https://proxy.example.com
```

---

## Çalışma Modları ve Akış

### Riot API modu (USE_SCRAPER=false)
- `src/app/api/riot/userinfo/route.ts` mevcut resmi API akışını kullanır.
- Avantaj: Stabil, resmi.
- Dezavantaj: İş birliği/API erişimi kısıtlıysa yetersiz olabilir.

### Scraper modu (USE_SCRAPER=true)
- Akış:
  1. Session/kimlik kontrolü
  2. KV Cache `riot:user:{puuid}` kontrolü
  3. Cache miss → `aggregate` çok-kaynaklı scraping
  4. `normalize` ile tek şemaya çevirme
  5. KV’ye TTL ile yazma ve cevap
- Avantaj: Resmi API olmadan veri.
- Dezavantaj: DOM değişimi/anti-bot, JS-render gereksinimi riski.

### API Çağrısı
- GET `/api/riot/userinfo`
- Başarılı yanıt örneği:
```json
{
  "success": true,
  "data": {
    "profile": { "displayName": "Name#TAG", "avatar": "https://...", "level": 150 },
    "mmr": { "rankText": "Gold 2", "tier": 12 },
    "meta": {
      "sources": [{ "name": "tracker", "ok": true }],
      "region": "eu",
      "puuid": "xxxxxxxx",
      "updatedAt": "2025-10-14T10:00:00.000Z"
    }
  }
}
```

---

## Scraper Mimarisinin Detayları

### HTTP Wrapper
- Neden: 429/5xx hataları, yavaş yanıtlar, basit anti-bot tedbirleri.
- Özellikler:
  - Retry (exponential backoff + jitter)
  - `User-Agent` rotasyonu
  - Kısa `timeout`
  - Opsiyonel `SCRAPING_PROXY_URL`

### Kaynak Adaptörleri
- Klasör: `src/lib/scrapers/`
- Örnekler: `tracker.ts`, `dak.ts`, `blitz.ts`
- Cheerio ile HTML parse; JS-render mecburi sayfalar varsa kaynak adaptörünü opsiyonel bırak veya proxy destekle.

### Aggregate
- Paralelde `Promise.allSettled` ile tüm kaynaklara istek atar.
- Kısmi başarısızlıklara toleranslıdır; başarılı olanlardan birleşik veri oluşturulur.

### Normalizer
- Farklı kaynak alanlarını tek modele map eder.
- Öncelik: tracker > dak > blitz (konfigüre edilebilir).

### KV Cache
- Key: `riot:user:{puuid}`
- TTL: `SCRAPE_CACHE_TTL_S`
- Amaç: Trafik ve gecikmeyi düşürmek, ban riskini azaltmak.

---

## Deploy ve Ortamlar

### Vercel Preview (önerilir)
- Scraper dalında (örn. `feat/scraper-mvp`) PR oluştur.
- Preview ortamında `USE_SCRAPER=true` ile test et.

### Production
- İlk deploy’da `USE_SCRAPER=false` (varsayılan).
- Kademeli geçiş: `USE_SCRAPER=true` değerini küçük yüzdede veya belirli projelerde etkinleştir.
- Geri dönüş: `USE_SCRAPER=false` ile anında Riot API akışına dön.

### Cron / Revalidate (opsiyonel)
- Hedef: Popüler kullanıcıların cache’ini sıcak tutmak.
- Vercel Cron ile `/api/riot/revalidate?puuid=...` çağrılabilir.

---

## Geliştirme Dal Stratejisi (Branch Planı)

### Amaç
- Mevcut Riot API entegrasyonu `main` üzerinde korunacak.
- Scraper tabanlı alternatif, ayrı bir dalda geliştirilip test edilecek ve feature flag ile seçilebilir olacak.

### Git Dalları
- Kalıcı ana dal: `main` (Riot API sürümü, değişmeden kalır)
- Geliştirme dalı: `feat/scraper-mvp`
- Yayın adayı dalı (opsiyonel): `release/scraper-v1`

### Branch Akışı
1) Dal oluşturma ve hazırlık
```bash
git checkout -b feat/scraper-mvp
```
2) Scraper mimarisi ekleme (HTTP+KV, adaptörler, aggregate, normalizer, flag)
3) API rotasını flag ile orkestre etme (cache→scrape→normalize)
4) Lokal testler, edge durumları, linter/CI
5) Staging/Preview deploy (Vercel Preview) ve gerçek sahada ölçüm
6) Onay sonrası PR açma → `main` ile merge etme (flag default: kapalı)

### Feature Flag (Seçici)
- ENV: `USE_SCRAPER=true|false`
- Yürütme:
  - `src/app/api/riot/userinfo/route.ts` içerisinde: flag `true` ise scraper akışı; `false` ise mevcut Riot API akışı.
  - Ek ENV’ler: `SCRAPE_CACHE_TTL_S`, `SCRAPING_TIMEOUT_MS`, `KV_REST_API_URL`, `KV_REST_API_TOKEN`, opsiyonel `SCRAPING_PROXY_URL`.

### Dosya/Dizin Etkileri (yalnız scraper dalında)
- `src/lib/http.ts` (retry/timeout/UA/proxy)
- `src/lib/cache.ts` (Vercel KV get/set/del)
- `src/lib/scrapers/tracker.ts`, `dak.ts`, `blitz.ts` (Cheerio ile)
- `src/lib/scrapers/aggregate.ts` (Promise.allSettled, merge)
- `src/lib/valorant-normalizer.ts` (tek tip model)
- `src/app/api/riot/userinfo/route.ts` (flag kontrollü akış)
- `src/app/api/riot/revalidate/route.ts` (opsiyonel cron)
- `README_scraping.md` (kurulum, env, yasal notlar)

### Test ve Doğrulama
- Unit: normalizer, merge kuralları, cache yardımcıları
- Entegrasyon: her adaptör için example HTML fixture ile parse testi
- E2E (opsiyonel): Preview URL üzerinde gerçek kullanıcı PUUID ile çağrı
- Hedef metrikler: başarı oranı, medyan yanıt süresi, 429 oranı

### Yayına Alma
- PR → `main` (flag varsayılan `false`)
- Production’da kademeli aktivasyon: env üzerinden küçük yüzde ile aç–kapat
- Geri dönüş planı: flag ile anında Riot API akışına geri dönüş

### Riskler ve Önlemler
- DOM değişimleri: adaptör izolasyonu + hızlı hotfix
- Rate limit/ban: KV cache + UA rotasyonu + jitter + kısa timeout
- Serverless limitleri: paralel istek sayısını düşük tut, hızlı fail

### Operasyon
- Vercel KV ve Cron kurulumu (opsiyonel 2–6 saatte revalidate)
- Env yönetimi: Preview/Production farklı değerler
- Loglama: kaynak bazlı hata/süre metrikleri (basit console + Vercel Logs)

### To-dos
- [ ] feat/scraper-mvp dalını oluştur ve konfigüre et
- [ ] USE_SCRAPER flag’ını ekle ve rotada kullan
- [ ] Vercel Preview dağıtımını aç ve test et
- [ ] Production’da flag ile kademeli açılış planını uygula

---

## Güvenlik/Hukuki Notlar
- Kaynak sitelerin `robots.txt` ve kullanım şartlarına saygılı olun.
- Çok sık istek atmayın: KV cache + backoff ile azaltın.
- Sadece gerekli alanları toplayın; kişisel verilerde minimumu hedefleyin.

## Sorun Giderme
- 429/Too Many Requests:
  - `SCRAPE_CACHE_TTL_S` artır, UA rotasyonu etkin, proxy kullan.
- Timeout:
  - `SCRAPING_TIMEOUT_MS` artır, paralel kaynak sayısını düşür.
- DOM değişti:
  - İlgili adaptörün seçicilerini güncelle, merge kurallarını bozma.
- KV hatası:
  - `KV_REST_API_URL` ve `KV_REST_API_TOKEN` değerlerini kontrol et.

## Yol Haritası (Öneri)
- v1: tracker.gg adaptörü + cache + normalize (MVP)
- v1.1: dak.gg, blitz.gg adaptörleri
- v1.2: Revalidate cron + metrikler
- v1.3: Proxy opsiyonları ve daha gelişmiş anti-bot
