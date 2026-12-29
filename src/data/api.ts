export interface Candle {
  timestamp: number;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

export type MarketKind = 'CRYPTO' | 'INDEX' | 'ETF' | 'NAV';

export interface CandleMeta {
  kind: MarketKind;
  source: string;
  delayed: boolean;
  currency: string;
  note?: string;
}

export function isUsIndexSymbol(symbol: string): boolean {
  const upper = symbol.trim().toUpperCase();
  if (
    ['^GSPC', '^IXIC', '^DJI', '^RUT', 'SPX', 'IXIC', 'DJI', 'RUT', 'SPY', 'QQQ', 'DIA', 'IWM'].includes(
      upper,
    )
  ) {
    return true;
  }
  return upper.startsWith('^') && !['^NSEI', '^NSEBANK', '^BSESN'].includes(upper);
}

export function inferMarketMeta(symbol: string): CandleMeta {
  const upper = symbol.trim().toUpperCase();
  if (upper.startsWith('MF:') || upper.startsWith('MF_') || /^\d{6}$/.test(upper)) {
    return { kind: 'NAV', source: 'AMFI / MFAPI', delayed: true, currency: 'INR' };
  }
  if (upper.endsWith('.NS') || upper.endsWith('.BO')) {
    return { kind: 'ETF', source: 'NSE/BSE (Yahoo)', delayed: true, currency: 'INR' };
  }
  if (
    upper === 'NIFTY' ||
    upper === 'NIFTY50' ||
    upper === 'BANKNIFTY' ||
    upper === 'SENSEX' ||
    upper === '^NSEI' ||
    upper === '^NSEBANK' ||
    upper === '^BSESN'
  ) {
    return { kind: 'INDEX', source: 'NSE/BSE Index (Yahoo)', delayed: true, currency: 'INR' };
  }
  if (isUsIndexSymbol(upper)) {
    const isEtf = ['SPY', 'QQQ', 'DIA', 'IWM'].includes(upper);
    return {
      kind: isEtf ? 'ETF' : 'INDEX',
      source: 'US · Yahoo Finance',
      delayed: true,
      currency: 'USD',
    };
  }
  return { kind: 'CRYPTO', source: 'Binance / Coinbase', delayed: false, currency: 'USD' };
}

function normalizeCandle(raw: any): Candle {
  const ts = Number(raw.timestamp ?? raw.time ?? Date.now());
  return {
    // klinecharts v9 expects millisecond timestamps
    timestamp: ts < 1e12 ? ts * 1000 : ts,
    open: Number(raw.open),
    high: Number(raw.high),
    low: Number(raw.low),
    close: Number(raw.close),
    volume: Number(raw.volume ?? 0),
  };
}

export async function fetchCandlesWithMeta(
  symbol: string,
  interval: string,
  limit = 500,
): Promise<{ candles: Candle[]; meta: CandleMeta }> {
  const fallbackMeta = inferMarketMeta(symbol);
  try {
    const res = await fetch(
      `/api/candles?symbol=${encodeURIComponent(symbol)}&interval=${encodeURIComponent(interval)}&limit=${limit}`,
    );
    if (!res.ok) throw new Error(`HTTP ${res.status}`);

    const kindHeader = res.headers.get('X-Market-Kind') as MarketKind | null;
    const noteHeader = res.headers.get('X-Market-Note') ?? undefined;
    const meta: CandleMeta = {
      kind: kindHeader ?? fallbackMeta.kind,
      source: res.headers.get('X-Market-Source') ?? fallbackMeta.source,
      delayed:
        res.headers.get('X-Market-Delayed') != null
          ? res.headers.get('X-Market-Delayed') === 'true'
          : fallbackMeta.delayed,
      currency: res.headers.get('X-Market-Currency') ?? fallbackMeta.currency,
      note: noteHeader,
    };

    const json = await res.json();
    if (Array.isArray(json) && json.length > 0) {
      return {
        candles: json.map(normalizeCandle).filter((c) => !Number.isNaN(c.close)),
        meta,
      };
    }
    return { candles: generateFallbackCandles(symbol, interval, limit), meta };
  } catch (err) {
    console.warn('fetchCandles fallback used:', err);
    return {
      candles: generateFallbackCandles(symbol, interval, limit),
      meta: fallbackMeta,
    };
  }
}

export async function fetchCandles(
  symbol: string,
  interval: string,
  limit = 500,
): Promise<Candle[]> {
  const { candles } = await fetchCandlesWithMeta(symbol, interval, limit);
  return candles;
}

export function subscribeCandles(
  symbol: string,
  interval: string,
  onCandle: (c: Candle) => void,
) {
  const proto = location.protocol === 'https:' ? 'wss' : 'ws';
  let ws: WebSocket | null = null;
  try {
    ws = new WebSocket(`${proto}://${location.host}/ws`);
    ws.onopen = () =>
      ws?.send(JSON.stringify({ action: 'subscribe', symbol, interval }));
    ws.onmessage = (e) => {
      try {
        const msg = JSON.parse(e.data);
        if (
          msg.type === 'candle' &&
          msg.symbol === symbol.toUpperCase() &&
          msg.interval === interval
        ) {
          onCandle(normalizeCandle(msg.candle));
        }
      } catch {
        /* ignore malformed */
      }
    };
  } catch {
    /* ignore socket failure in offline/fallback mode */
  }
  return () => ws?.close();
}

/** Deterministic realistic fallback candles when backend API is unavailable */
function generateFallbackCandles(
  symbol: string,
  interval: string,
  count: number,
): Candle[] {
  const upper = symbol.toUpperCase();
  const seedBase =
    upper.split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0) % 1000;
  const basePrice = upper.includes('BTC')
    ? 65000
    : upper.includes('ETH')
      ? 3500
      : upper.includes('SOL')
        ? 160
        : upper.includes('BANKNIFTY')
          ? 51000
          : upper.includes('SENSEX')
            ? 79000
            : upper.includes('NIFTY')
              ? 24000
              : upper.endsWith('.NS') || upper.endsWith('.BO') || upper.startsWith('MF:')
                ? 250
                : upper === '^GSPC' || upper === 'SPX'
                  ? 5900
                  : upper === '^IXIC' || upper === 'IXIC'
                    ? 19500
                    : upper === '^DJI' || upper === 'DJI'
                      ? 43500
                      : upper === '^RUT' || upper === 'RUT'
                        ? 2250
                        : upper === 'SPY'
                          ? 590
                          : 1000;

  const stepMs =
    interval === '1m'
      ? 60_000
      : interval === '5m'
        ? 300_000
        : interval === '15m'
          ? 900_000
          : interval === '1h'
            ? 3_600_000
            : interval === '4h'
              ? 14_400_000
              : 86_400_000;

  const now = Date.now();
  const out: Candle[] = [];
  let price = basePrice * (0.92 + (seedBase % 15) / 100);

  for (let i = count - 1; i >= 0; i--) {
    const t = now - i * stepMs;
    const wave = Math.sin((i + seedBase) * 0.13) * 0.012;
    const wave2 = Math.cos((i + seedBase) * 0.037) * 0.018;
    const drift = (i / count - 0.4) * 0.08;
    const nextPrice = Math.max(
      basePrice * 0.55,
      price * (1 + wave + wave2 * 0.25 + drift * 0.015),
    );
    const open = price;
    const close = nextPrice;
    const high = Math.max(open, close) * (1 + 0.004 + Math.abs(wave) * 0.25);
    const low = Math.min(open, close) * (1 - 0.004 - Math.abs(wave2) * 0.2);
    const volume = Math.round((800 + Math.abs(wave) * 90000) * (1 + (i % 7) * 0.12));
    out.push({ timestamp: t, open, high, low, close, volume });
    price = close;
  }
  return out;
}
