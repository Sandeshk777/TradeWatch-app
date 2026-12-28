export interface Candle {
    timestamp: number; // ms
    open: number;
    high: number;
    low: number;
    close: number;
    volume: number;
  }
  
  export async function fetchCandles(
    symbol = 'BTCUSDT',
    interval = '1m',
    limit = 500,
  ): Promise<Candle[]> {
    const res = await fetch(
      `https://api.binance.com/api/v3/klines?symbol=${symbol}&interval=${interval}&limit=${limit}`,
    );
    const rows: any[][] = await res.json();
    return rows.map((r) => ({
      timestamp: r[0],
      open: +r[1],
      high: +r[2],
      low: +r[3],
      close: +r[4],
      volume: +r[5],
    }));
  }
  
  export function subscribeCandles(
    symbol: string,
    interval: string,
    onCandle: (c: Candle) => void,
  ) {
    const ws = new WebSocket(
      `wss://stream.binance.com:9443/ws/${symbol.toLowerCase()}@kline_${interval}`,
    );
    ws.onmessage = (e) => {
      const k = JSON.parse(e.data).k;
      onCandle({
        timestamp: k.t,
        open: +k.o,
        high: +k.h,
        low: +k.l,
        close: +k.c,
        volume: +k.v,
      });
    };
    return () => ws.close();
  }