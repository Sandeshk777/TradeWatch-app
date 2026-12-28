import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useRef, useState, useCallback, useMemo, } from 'react';
import { init, dispose } from 'klinecharts';
import { AlarmClock, ArrowUpRight, Bell, Calendar, Camera, ChartCandlestick, ChartLine, ChartSpline, ChevronDown, Circle, Crosshair, Ellipsis, Layers, LayoutGrid, List, Lock, LockOpen, Magnet, Menu, MessageCircle, Minus, Moon, Newspaper, PanelRightClose, Pencil, Plus, RectangleHorizontal, Redo2, SeparatorVertical, SquareFunction, Sun, Tag, Trash, Type, Undo2, X, } from 'lucide-react';
import { IconCurrencyBitcoin, IconCurrencyEthereum, IconCurrencySolana, IconLayoutRows, IconLine, IconStairs, } from '@tabler/icons-react';
import { fetchCandles, subscribeCandles } from '../data/api';
import './Chart.css';
function Glyph({ icon: Icon, size = 16, }) {
    return _jsx(Icon, { size: size, strokeWidth: 1.75 });
}
function SymbolMark({ symbol, size = 12 }) {
    if (symbol.startsWith('ETH'))
        return _jsx(IconCurrencyEthereum, { size: size, stroke: 1.75 });
    if (symbol.startsWith('BTC'))
        return _jsx(IconCurrencyBitcoin, { size: size, stroke: 1.75 });
    if (symbol.startsWith('SOL'))
        return _jsx(IconCurrencySolana, { size: size, stroke: 1.75 });
    return _jsx(Circle, { size: size, strokeWidth: 1.75 });
}
const TOP_INTERVALS = ['1m', '5m', '15m', '30m', '1h', '4h', 'D', 'W'];
const BOTTOM_RANGES = ['1D', '5D', '1M', '3M', '6M', 'YTD', '1Y', '5Y', 'All'];
const LEFT_RAIL_TOOLS = [
    { id: 'crosshair', label: 'Crosshair', icon: Crosshair },
    { id: 'straightLine', label: 'Trend Line', icon: IconLine },
    { id: 'horizontalStraightLine', label: 'Horizontal Line', icon: Minus },
    { id: 'verticalStraightLine', label: 'Vertical Line', icon: SeparatorVertical },
    { id: 'fibonacciLine', label: 'Fibonacci Retracement', icon: IconStairs },
    { id: 'parallelStraightLine', label: 'Parallel Channel', icon: IconLayoutRows },
    { id: 'priceLine', label: 'Price Line', icon: ChartLine },
    { id: 'simpleAnnotation', label: 'Text Note', icon: Type },
    { id: 'simpleTag', label: 'Sticker / Tag', icon: Tag },
];
const FLOATING_TOOLS = [
    { name: 'straightLine', label: 'Trendline', icon: IconLine },
    { name: 'horizontalStraightLine', label: 'Horizontal', icon: Minus },
    { name: 'verticalStraightLine', label: 'Vertical', icon: SeparatorVertical },
    { name: 'rayLine', label: 'Ray', icon: ArrowUpRight },
    { name: 'parallelStraightLine', label: 'Channel', icon: IconLayoutRows },
    { name: 'fibonacciLine', label: 'Fib', icon: IconStairs },
    { name: 'priceChannelLine', label: 'Price Channel', icon: RectangleHorizontal },
    { name: 'priceLine', label: 'Price Line', icon: ChartLine },
    { name: 'simpleAnnotation', label: 'Text', icon: Type },
    { name: 'simpleTag', label: 'Tag', icon: Tag },
];
const INDICATORS = ['MA', 'EMA', 'BOLL', 'VOL', 'MACD', 'RSI', 'KDJ', 'CCI'];
const WATCHLIST = [
    { symbol: 'NIFTY', label: 'NIFTY', badge: '50', badgeColor: '#3b5bdb', hasD: true, last: '25,319.8', chg: '39.45', chgPct: '0.16%', up: true },
    { symbol: 'BANKNIFTY', label: 'BANKNIFTY', badge: 'BAN', badgeColor: '#1864ab', hasD: true, last: '63,259.5', chg: '282.40', chgPct: '0.45%', up: true },
    { symbol: 'SENSEX', label: 'SENSEX', badge: 'SENS', badgeColor: '#0b7285', hasD: true, last: '82,394.5', chg: '215.34', chgPct: '0.26%', up: true },
    { symbol: 'SPX', label: 'SPX', badge: '500', badgeColor: '#c92a2a', last: '7,430.93', chg: '52.49', chgPct: '0.71%', up: true },
    { symbol: 'NDX', label: 'NDX', badge: '100', badgeColor: '#1971c2', hasD: true, last: '28,003.5', chg: '138.47', chgPct: '0.50%', up: true },
    { symbol: 'ETHUSDT', label: 'ETH', badge: 'ETH', badgeColor: '#4c6ef5', last: '188.01 B', chg: '-4.99 B', chgPct: '-2.58%', up: false },
    { symbol: 'BTCUSDT', label: 'BTC', badge: 'BTC', badgeColor: '#f08c00', last: '96,420.0', chg: '812.30', chgPct: '0.85%', up: true },
    { symbol: 'SOLUSDT', label: 'SOL', badge: 'SOL', badgeColor: '#7048e8', last: '188.40', chg: '-2.15', chgPct: '-1.13%', up: false },
];
const DARK_STYLES = {
    grid: {
        horizontal: { color: '#1b1f2a', size: 1, style: 'dashed' },
        vertical: { color: '#1b1f2a', size: 1, style: 'dashed' },
    },
    candle: {
        bar: {
            upColor: '#26a69a',
            downColor: '#ef5350',
            noChangeColor: '#888888',
            upBorderColor: '#26a69a',
            downBorderColor: '#ef5350',
            upWickColor: '#26a69a',
            downWickColor: '#ef5350',
        },
        priceMark: {
            last: {
                upColor: '#26a69a',
                downColor: '#ef5350',
                noChangeColor: '#888888',
                line: { style: 'dashed', dashedValue: [3, 3], size: 1 },
                text: { color: '#ffffff', size: 12, family: 'system-ui', weight: '600' },
            },
        },
    },
    indicator: {
        tooltip: { text: { color: '#d1d4dc', size: 12 } },
        lines: [
            { color: '#00d4ff', size: 1.5 },
            { color: '#ffffff', size: 1.5 },
            { color: '#f59f00', size: 1.2 },
        ],
    },
    crosshair: {
        horizontal: {
            line: { color: '#787b86', style: 'dashed', dashedValue: [4, 4], size: 1 },
            text: { color: '#ffffff', backgroundColor: '#ef5350' },
        },
        vertical: {
            line: { color: '#787b86', style: 'dashed', dashedValue: [4, 4], size: 1 },
            text: { color: '#ffffff', backgroundColor: '#2a2e39' },
        },
    },
    separator: { size: 1, color: '#2a2e39' },
    axis: {
        tickLine: { color: '#2a2e39' },
        tickText: { color: '#9598a1', size: 11 },
    },
};
const LIGHT_STYLES = {
    grid: {
        horizontal: { color: '#f0f3fa', size: 1, style: 'dashed' },
        vertical: { color: '#f0f3fa', size: 1, style: 'dashed' },
    },
    candle: {
        bar: {
            upColor: '#26a69a',
            downColor: '#ef5350',
            upBorderColor: '#26a69a',
            downBorderColor: '#ef5350',
            upWickColor: '#26a69a',
            downWickColor: '#ef5350',
        },
    },
    indicator: {
        tooltip: { text: { color: '#131722', size: 12 } },
    },
    crosshair: {
        horizontal: { line: { color: '#9598a1' } },
        vertical: { line: { color: '#9598a1' } },
    },
    separator: { color: '#e0e3eb' },
    axis: { tickText: { color: '#787b86', size: 11 } },
};
function formatCompact(n) {
    if (!Number.isFinite(n))
        return '—';
    if (Math.abs(n) >= 1e9)
        return `${(n / 1e9).toFixed(2)} B`;
    if (Math.abs(n) >= 1e6)
        return `${(n / 1e6).toFixed(2)} M`;
    if (Math.abs(n) >= 1e3)
        return n.toLocaleString(undefined, { maximumFractionDigits: 2 });
    return n.toFixed(2);
}
export default function Chart({ symbol, interval, onSymbolChange, onIntervalChange, }) {
    const containerRef = useRef(null);
    const chartRef = useRef(null);
    const dataRef = useRef([]);
    const [theme, setTheme] = useState('dark');
    const [activeTool, setActiveTool] = useState('crosshair');
    const [magnet, setMagnet] = useState(false);
    const [locked, setLocked] = useState(false);
    const [activeIndicators, setActiveIndicators] = useState(['MA', 'VOL', 'RSI']);
    const [showIndicatorMenu, setShowIndicatorMenu] = useState(false);
    const [legendCandle, setLegendCandle] = useState(null);
    const [watchlistOpen, setWatchlistOpen] = useState(true);
    const [toolsDrawerOpen, setToolsDrawerOpen] = useState(false);
    const [activeRange, setActiveRange] = useState('1D');
    const [clock, setClock] = useState('');
    const [chartType, setChartType] = useState('candle_solid');
    const [rightTab, setRightTab] = useState('watchlist');
    /* Normalize interval for klinecharts / API */
    const normalizedInterval = useMemo(() => {
        const map = {
            '1m': '1m',
            '5m': '5m',
            '15m': '15m',
            '30m': '30m',
            '1h': '1h',
            '4h': '4h',
            D: '1d',
            W: '1w',
            '1d': '1d',
        };
        return map[interval] ?? interval;
    }, [interval]);
    /* Live clock */
    useEffect(() => {
        const update = () => {
            const now = new Date();
            const ist = new Date(now.getTime() + (now.getTimezoneOffset() + 330) * 60000);
            const hh = String(ist.getHours()).padStart(2, '0');
            const mm = String(ist.getMinutes()).padStart(2, '0');
            const ss = String(ist.getSeconds()).padStart(2, '0');
            setClock(`${hh}:${mm}:${ss} UTC+5:30`);
        };
        update();
        const id = setInterval(update, 1000);
        return () => clearInterval(id);
    }, []);
    /* Chart init & data lifecycle */
    useEffect(() => {
        const container = containerRef.current;
        if (!container)
            return;
        const chart = init(container);
        if (!chart)
            return;
        chartRef.current = chart;
        chart.setStyles(theme === 'dark' ? DARK_STYLES : LIGHT_STYLES);
        // Default indicators
        chart.createIndicator('MA', true, { id: 'candle_pane' });
        chart.createIndicator('VOL');
        chart.createIndicator('RSI');
        setActiveIndicators(['MA', 'VOL', 'RSI']);
        let unsubscribe;
        let cancelled = false;
        fetchCandles(symbol, normalizedInterval)
            .then((data) => {
            if (cancelled || !Array.isArray(data) || data.length === 0)
                return;
            dataRef.current = data;
            setLegendCandle(data[data.length - 1]);
            chart.applyNewData(data);
            unsubscribe = subscribeCandles(symbol, normalizedInterval, (c) => {
                const list = dataRef.current;
                if (list.length && list[list.length - 1].timestamp === c.timestamp) {
                    list[list.length - 1] = c;
                }
                else {
                    list.push(c);
                }
                setLegendCandle(c);
                chart.updateData(c);
            });
        })
            .catch((err) => console.error('fetchCandles failed:', err));
        const ro = new ResizeObserver(() => {
            try {
                chart.resize();
            }
            catch {
                /* ignore */
            }
        });
        ro.observe(container);
        // Try crosshair subscription if supported
        let onCrosshair;
        try {
            onCrosshair = (payload) => {
                if (payload?.kLineData) {
                    setLegendCandle(payload.kLineData);
                }
                else {
                    const list = dataRef.current;
                    if (list.length)
                        setLegendCandle(list[list.length - 1]);
                }
            };
            chart.subscribeAction?.('onCrosshairChange', onCrosshair);
        }
        catch {
            /* safe fallback */
        }
        return () => {
            cancelled = true;
            ro.disconnect();
            unsubscribe?.();
            if (onCrosshair) {
                try {
                    chart.unsubscribeAction?.('onCrosshairChange', onCrosshair);
                }
                catch {
                    /* ignore */
                }
            }
            dispose(container);
            chartRef.current = null;
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [symbol, normalizedInterval]);
    /* Theme update */
    useEffect(() => {
        chartRef.current?.setStyles(theme === 'dark' ? DARK_STYLES : LIGHT_STYLES);
    }, [theme]);
    /* Drawing tool activation */
    const selectTool = useCallback((toolName) => {
        setActiveTool(toolName);
        if (toolName === 'crosshair')
            return;
        const chart = chartRef.current;
        if (!chart)
            return;
        try {
            chart.createOverlay({
                name: toolName,
                lock: locked,
            });
        }
        catch {
            try {
                chart.createOverlay(toolName);
            }
            catch {
                /* ignore unsupported overlay */
            }
        }
        if (window.innerWidth <= 900)
            setToolsDrawerOpen(false);
    }, [locked]);
    const clearDrawings = useCallback(() => {
        chartRef.current?.removeOverlay();
        setActiveTool('crosshair');
    }, []);
    /* Indicator toggle */
    const toggleIndicator = useCallback((name) => {
        const chart = chartRef.current;
        if (!chart)
            return;
        const all = chart.getIndicators?.() ?? [];
        const existing = Array.isArray(all)
            ? all.find((i) => i.name === name)
            : undefined;
        if (existing) {
            try {
                chart.removeIndicator?.(existing.paneId, name);
            }
            catch {
                try {
                    chart.removeIndicator?.(name);
                }
                catch {
                    /* ignore */
                }
            }
            setActiveIndicators((prev) => prev.filter((i) => i !== name));
        }
        else {
            chart.createIndicator(name);
            setActiveIndicators((prev) => [...prev, name]);
        }
    }, []);
    /* Screenshot export */
    const handleScreenshot = useCallback(() => {
        const chart = chartRef.current;
        try {
            const url = chart?.getDataURL?.();
            if (!url)
                return;
            const a = document.createElement('a');
            a.href = url;
            a.download = `${symbol}-${interval}.png`;
            a.click();
        }
        catch {
            /* ignore */
        }
    }, [symbol, interval]);
    /* Legend calculations */
    const legend = legendCandle ?? dataRef.current[dataRef.current.length - 1] ?? null;
    const legendDiff = legend ? legend.close - legend.open : 0;
    const legendPct = legend && legend.open ? (legendDiff / legend.open) * 100 : 0;
    const legendUp = legendDiff >= 0;
    return (_jsxs("div", { className: `tv-shell ${theme}`, children: [_jsxs("header", { className: "tv-topbar", children: [_jsxs("div", { className: "tv-topbar-left", children: [_jsx("button", { className: "tv-mobile-btn mobile-only", onClick: () => setToolsDrawerOpen((v) => !v), title: "Drawing tools", children: _jsx(Menu, { size: 16, strokeWidth: 1.75 }) }), _jsxs("button", { className: "tv-symbol-pill", onClick: () => {
                                    const idx = ['ETHUSDT', 'BTCUSDT', 'SOLUSDT'].indexOf(symbol);
                                    const next = ['ETHUSDT', 'BTCUSDT', 'SOLUSDT'][(idx + 1) % 3];
                                    onSymbolChange?.(next);
                                }, title: "Switch symbol", children: [_jsx("span", { className: "tv-symbol-dot", children: _jsx(SymbolMark, { symbol: symbol, size: 12 }) }), _jsx("span", { children: symbol.replace('USDT', '') })] }), _jsx("button", { className: "tv-icon-btn", title: "Chart layout", children: _jsx(LayoutGrid, { size: 16, strokeWidth: 1.75 }) }), _jsx("button", { className: "tv-icon-btn hide-sm", title: "Add symbol", children: _jsx(Plus, { size: 16, strokeWidth: 1.75 }) }), _jsx("div", { className: "tv-intervals", role: "group", "aria-label": "Timeframe", children: TOP_INTERVALS.map((iv) => {
                                    const isActive = iv === interval ||
                                        (iv === 'D' && interval === '1d') ||
                                        (iv === 'W' && interval === '1w');
                                    return (_jsx("button", { className: `tv-interval-btn ${isActive ? 'active' : ''}`, onClick: () => onIntervalChange?.(iv === 'D' ? '1d' : iv === 'W' ? '1w' : iv), children: iv }, iv));
                                }) }), _jsxs("div", { className: "tv-topbar-icons hide-sm", children: [_jsx("button", { className: "tv-icon-btn", title: "Candles / Line", onClick: () => setChartType((t) => t === 'candle_solid'
                                            ? 'candle_up_stroke'
                                            : t === 'candle_up_stroke'
                                                ? 'line'
                                                : 'candle_solid'), children: chartType === 'line' ? (_jsx(ChartSpline, { size: 16, strokeWidth: 1.75 })) : (_jsx(ChartCandlestick, { size: 16, strokeWidth: 1.75 })) }), _jsx("button", { className: "tv-icon-btn", title: "Indicators", onClick: () => setShowIndicatorMenu((v) => !v), children: _jsx(SquareFunction, { size: 16, strokeWidth: 1.75 }) }), _jsx("button", { className: "tv-icon-btn", title: "Replay", children: _jsx(AlarmClock, { size: 16, strokeWidth: 1.75 }) }), _jsx("button", { className: "tv-icon-btn", title: "Undo", children: _jsx(Undo2, { size: 16, strokeWidth: 1.75 }) }), _jsx("button", { className: "tv-icon-btn", title: "Redo", children: _jsx(Redo2, { size: 16, strokeWidth: 1.75 }) })] })] }), _jsxs("div", { className: "tv-topbar-right", children: [_jsxs("button", { className: "tv-layout-btn hide-sm", title: "Layout", children: [_jsx(LayoutGrid, { size: 14, strokeWidth: 1.75 }), "Unnamed", _jsx(ChevronDown, { size: 14, strokeWidth: 1.75 })] }), _jsx("button", { className: "tv-icon-btn", title: "Screenshot", onClick: handleScreenshot, children: _jsx(Camera, { size: 16, strokeWidth: 1.75 }) }), _jsx("button", { className: "tv-icon-btn hide-sm", title: "Theme", onClick: () => setTheme((t) => (t === 'dark' ? 'light' : 'dark')), children: theme === 'dark' ? (_jsx(Sun, { size: 16, strokeWidth: 1.75 })) : (_jsx(Moon, { size: 16, strokeWidth: 1.75 })) }), _jsx("button", { className: "tv-icon-btn", title: "Alert", children: _jsx(Bell, { size: 16, strokeWidth: 1.75 }) }), _jsx("button", { className: "tv-trade-btn", children: "Trade" }), _jsx("button", { className: "tv-upgrade-btn", children: "Upgrade" })] })] }), showIndicatorMenu && (_jsxs("div", { className: "tv-indicator-popover", children: [_jsx("div", { className: "tv-popover-title", children: "Indicators" }), _jsx("div", { className: "tv-indicator-grid", children: INDICATORS.map((name) => (_jsx("button", { className: `tv-ind-chip ${activeIndicators.includes(name) ? 'active' : ''}`, onClick: () => toggleIndicator(name), children: name }, name))) }), _jsx("button", { className: "tv-popover-close", onClick: () => setShowIndicatorMenu(false), children: "Done" })] })), _jsxs("div", { className: "tv-workspace", children: [_jsxs("aside", { className: `tv-left-rail ${toolsDrawerOpen ? 'open' : ''}`, children: [LEFT_RAIL_TOOLS.map((tool) => (_jsx("button", { className: `tv-rail-btn ${activeTool === tool.id ? 'active' : ''}`, title: tool.label, onClick: () => selectTool(tool.id), children: _jsx(Glyph, { icon: tool.icon, size: 16 }) }, tool.id))), _jsx("div", { className: "tv-rail-divider" }), _jsx("button", { className: `tv-rail-btn ${magnet ? 'active' : ''}`, title: "Magnet Mode", onClick: () => setMagnet((m) => !m), children: _jsx(Magnet, { size: 16, strokeWidth: 1.75 }) }), _jsx("button", { className: `tv-rail-btn ${locked ? 'active' : ''}`, title: "Lock Drawings", onClick: () => setLocked((l) => !l), children: locked ? (_jsx(Lock, { size: 16, strokeWidth: 1.75 })) : (_jsx(LockOpen, { size: 16, strokeWidth: 1.75 })) }), _jsx("button", { className: "tv-rail-btn danger", title: "Remove Drawings", onClick: clearDrawings, children: _jsx(Trash, { size: 16, strokeWidth: 1.75 }) })] }), _jsxs("main", { className: "tv-chart-column", children: [_jsxs("div", { className: "tv-floating-bar", children: [FLOATING_TOOLS.map((t) => (_jsx("button", { className: `tv-float-btn ${activeTool === t.name ? 'active' : ''}`, title: t.label, onClick: () => selectTool(t.name), children: _jsx(Glyph, { icon: t.icon, size: 15 }) }, t.name))), _jsx("button", { className: "tv-float-btn danger", title: "Clear drawings", onClick: clearDrawings, children: _jsx(X, { size: 15, strokeWidth: 1.75 }) })] }), _jsxs("div", { className: "tv-chart-overlay-top", children: [_jsxs("div", { className: "tv-chart-title-row", children: [_jsx("span", { className: "tv-asset-icon", children: _jsx(SymbolMark, { symbol: symbol, size: 11 }) }), _jsxs("span", { className: "tv-chart-title", children: ["Market Cap ", symbol.replace('USDT', ''), ", $ \u00B7 ", interval.toUpperCase(), " \u00B7 CRYPTOCAP"] }), _jsx("span", { className: "tv-live-dot" }), _jsx("span", { className: "tv-indicative-pill", children: "Indicative data" }), _jsx("span", { className: "tv-get-real-pill", children: "Get real-time data" })] }), legend && (_jsxs("div", { className: "tv-ohlc-row", children: [_jsxs("span", { children: ["O", _jsx("span", { className: legendUp ? 'up' : 'down', children: formatCompact(legend.open) })] }), _jsxs("span", { children: ["H", _jsx("span", { className: legendUp ? 'up' : 'down', children: formatCompact(legend.high) })] }), _jsxs("span", { children: ["L", _jsx("span", { className: legendUp ? 'up' : 'down', children: formatCompact(legend.low) })] }), _jsxs("span", { children: ["C", _jsx("span", { className: legendUp ? 'up' : 'down', children: formatCompact(legend.close) })] }), _jsxs("span", { className: legendUp ? 'up' : 'down', children: [legendDiff >= 0 ? '+' : '', formatCompact(legendDiff), " (", legendPct >= 0 ? '+' : '', legendPct.toFixed(2), "%)"] })] })), legend && (_jsxs("div", { className: "tv-quote-row", children: [_jsxs("div", { className: "tv-quote-box sell", children: [_jsx("span", { children: formatCompact(legend.close * 0.999) }), _jsx("small", { children: "SELL" })] }), _jsxs("div", { className: "tv-quote-box buy", children: [_jsx("span", { children: formatCompact(legend.close * 1.001) }), _jsx("small", { children: "BUY" })] })] }))] }), _jsx("div", { ref: containerRef, className: "tv-chart-canvas" }), _jsx("div", { className: "tv-watermark", children: "TradeWatch" }), _jsxs("footer", { className: "tv-bottom-bar", children: [_jsxs("div", { className: "tv-range-pills", children: [BOTTOM_RANGES.map((r) => (_jsx("button", { className: `tv-range-btn ${activeRange === r ? 'active' : ''}`, onClick: () => setActiveRange(r), children: r }, r))), _jsx("button", { className: "tv-icon-btn", title: "Go to date", children: _jsx(Calendar, { size: 15, strokeWidth: 1.75 }) })] }), _jsx("div", { className: "tv-clock", children: clock })] })] }), _jsxs("aside", { className: `tv-right-sidebar ${watchlistOpen ? '' : 'collapsed'}`, children: [_jsxs("div", { className: "tv-watchlist-header", children: [_jsxs("span", { className: "tv-watchlist-title", children: ["Watchlist", _jsx(ChevronDown, { size: 14, strokeWidth: 1.75 })] }), _jsxs("div", { className: "tv-watchlist-actions", children: [_jsx("button", { className: "tv-icon-btn", title: "Add symbol", children: _jsx(Plus, { size: 16, strokeWidth: 1.75 }) }), _jsx("button", { className: "tv-icon-btn hide-sm", title: "Toggle sidebar", onClick: () => setWatchlistOpen((v) => !v), children: _jsx(PanelRightClose, { size: 16, strokeWidth: 1.75 }) }), _jsx("button", { className: "tv-icon-btn", title: "More", children: _jsx(Ellipsis, { size: 16, strokeWidth: 1.75 }) })] })] }), _jsxs("div", { className: "tv-watchlist-table-head", children: [_jsx("span", { children: "Symbol" }), _jsx("span", { children: "Last" }), _jsx("span", { children: "Chg" }), _jsx("span", { children: "Chg%" })] }), _jsx("div", { className: "tv-watchlist-rows", children: WATCHLIST.map((item) => {
                                    const isSelected = item.symbol === symbol;
                                    return (_jsxs("button", { className: `tv-watch-row ${isSelected ? 'active' : ''}`, onClick: () => onSymbolChange?.(item.symbol), children: [_jsxs("span", { className: "tv-watch-symbol", children: [_jsx("span", { className: "tv-badge", style: { backgroundColor: item.badgeColor }, children: item.badge }), _jsxs("span", { className: "tv-watch-name", children: [item.label, item.hasD && _jsx("sup", { className: "tv-d-badge", children: "D" })] })] }), _jsx("span", { className: "tv-num", children: item.last }), _jsx("span", { className: `tv-num ${item.up ? 'up' : 'down'}`, children: item.chg }), _jsx("span", { className: `tv-num ${item.up ? 'up' : 'down'}`, children: item.chgPct })] }, item.symbol));
                                }) }), _jsxs("div", { className: "tv-symbol-card", children: [_jsxs("div", { className: "tv-symbol-card-head", children: [_jsxs("div", { className: "tv-symbol-card-id", children: [_jsx("span", { className: "tv-eth-avatar", children: _jsx(SymbolMark, { symbol: symbol, size: 14 }) }), _jsxs("div", { children: [_jsx("div", { className: "tv-symbol-card-name", children: symbol.replace('USDT', '') }), _jsxs("div", { className: "tv-symbol-card-sub", children: ["Market Cap ", symbol.replace('USDT', ''), ", $"] })] })] }), _jsxs("div", { className: "tv-symbol-card-icons", children: [_jsx("span", { title: "Edit", children: _jsx(Pencil, { size: 14, strokeWidth: 1.75 }) }), _jsx("span", { title: "More", children: _jsx(Ellipsis, { size: 14, strokeWidth: 1.75 }) })] })] }), _jsxs("div", { className: "tv-symbol-tags", children: [_jsx("span", { className: "tv-tag", children: "CRYPTOCAP" }), _jsxs("span", { className: "tv-tag open", children: [_jsx("i", {}), " Open"] })] }), _jsxs("div", { className: "tv-symbol-big-price", children: [legend ? formatCompact(legend.close) : '188.01 B', ' ', _jsx("small", { children: "USD" })] }), _jsxs("div", { className: `tv-symbol-change ${legendUp ? 'up' : 'down'}`, children: [legendDiff >= 0 ? '+' : '', formatCompact(legendDiff), " (", legendPct.toFixed(2), "%)"] }), _jsxs("div", { className: "tv-day-range-label", children: ["As of today at ", clock ? clock.split(' ')[0] : '14:55', " GMT+5:30"] }), _jsxs("div", { className: "tv-day-range-values", children: [_jsx("span", { children: legend ? formatCompact(legend.low) : '186.2 B' }), _jsx("span", { children: "Day's range" }), _jsx("span", { children: legend ? formatCompact(legend.high) : '193.58 B' })] }), _jsx("div", { className: "tv-day-range-bar", children: _jsx("div", { className: "tv-day-range-fill", style: {
                                                width: `${legend && legend.high > legend.low
                                                    ? Math.min(100, Math.max(8, ((legend.close - legend.low) /
                                                        (legend.high - legend.low)) *
                                                        100))
                                                    : 62}%`,
                                            } }) })] })] }), _jsxs("nav", { className: "tv-utility-rail", "aria-label": "Sidebar panels", children: [_jsx("button", { className: `tv-utility-btn ${rightTab === 'watchlist' ? 'active' : ''}`, title: "Watchlist", onClick: () => {
                                    setRightTab('watchlist');
                                    setWatchlistOpen(true);
                                }, children: _jsx(List, { size: 16, strokeWidth: 1.75 }) }), _jsx("button", { className: `tv-utility-btn ${rightTab === 'alerts' ? 'active' : ''}`, title: "Alerts", onClick: () => setRightTab('alerts'), children: _jsx(AlarmClock, { size: 16, strokeWidth: 1.75 }) }), _jsx("button", { className: `tv-utility-btn ${rightTab === 'layers' ? 'active' : ''}`, title: "Data / Layers", onClick: () => setRightTab('layers'), children: _jsx(Layers, { size: 16, strokeWidth: 1.75 }) }), _jsx("button", { className: `tv-utility-btn ${rightTab === 'news' ? 'active' : ''}`, title: "Ideas / News", onClick: () => setRightTab('news'), children: _jsx(Newspaper, { size: 16, strokeWidth: 1.75 }) }), _jsx("button", { className: `tv-utility-btn ${rightTab === 'calendar' ? 'active' : ''}`, title: "Calendar", onClick: () => setRightTab('calendar'), children: _jsx(Calendar, { size: 16, strokeWidth: 1.75 }) }), _jsx("button", { className: `tv-utility-btn ${rightTab === 'chat' ? 'active' : ''}`, title: "Chat", onClick: () => setRightTab('chat'), children: _jsx(MessageCircle, { size: 16, strokeWidth: 1.75 }) }), _jsx("button", { className: "tv-utility-btn", title: "Notifications", children: _jsx(Bell, { size: 16, strokeWidth: 1.75 }) })] })] })] }));
}
