// import {
//   useEffect,
//   useRef,
//   useState,
//   useCallback,
//   useMemo,
//   type ComponentType,
// } from 'react';
// import { init, dispose, type Chart as KChart } from 'klinecharts';
// import {
//   AlarmClock,
//   ArrowUpRight,
//   Bell,
//   Calendar,
//   Camera,
//   ChartCandlestick,
//   ChartLine,
//   ChartSpline,
//   ChevronDown,
//   Circle,
//   Crosshair,
//   Ellipsis,
//   GripVertical,
//   Layers,
//   LayoutGrid,
//   List,
//   Lock,
//   LockOpen,
//   Magnet,
//   Menu,
//   MessageCircle,
//   Minus,
//   Moon,
//   Newspaper,
//   PanelRightClose,
//   Pencil,
//   Plus,
//   RectangleHorizontal,
//   Redo2,
//   SeparatorVertical,
//   SquareFunction,
//   Sun,
//   Tag,
//   Trash,
//   Type,
//   Undo2,
//   X,
// } from 'lucide-react';
// import {
//   IconCurrencyBitcoin,
//   IconCurrencyEthereum,
//   IconCurrencySolana,
//   IconLayoutRows,
//   IconLine,
//   IconStairs,
// } from '@tabler/icons-react';
// import { fetchCandles, subscribeCandles, type Candle } from '../data/api';
// import './Chart.css';

// type GlyphIcon = ComponentType<{ size?: number; strokeWidth?: number }>;

// function Glyph({
//   icon: Icon,
//   size = 16,
// }: {
//   icon: GlyphIcon;
//   size?: number;
// }) {
//   return <Icon size={size} strokeWidth={1.75} />;
// }

// function SymbolMark({ symbol, size = 12 }: { symbol: string; size?: number }) {
//   if (symbol.startsWith('ETH')) return <IconCurrencyEthereum size={size} stroke={1.75} />;
//   if (symbol.startsWith('BTC')) return <IconCurrencyBitcoin size={size} stroke={1.75} />;
//   if (symbol.startsWith('SOL')) return <IconCurrencySolana size={size} stroke={1.75} />;
//   return <Circle size={size} strokeWidth={1.75} />;
// }

// interface Props {
//   symbol: string;
//   interval: string;
//   onSymbolChange?: (s: string) => void;
//   onIntervalChange?: (i: string) => void;
// }

// interface WatchItem {
//   symbol: string;
//   label: string;
//   badge: string;
//   badgeColor: string;
//   hasD?: boolean;
//   last: string;
//   chg: string;
//   chgPct: string;
//   up: boolean;
// }

// const TOP_INTERVALS = ['1m', '5m', '15m', '30m', '1h', '4h', 'D', 'W'];
// const BOTTOM_RANGES = ['1D', '5D', '1M', '3M', '6M', 'YTD', '1Y', '5Y', 'All'];

// const LEFT_RAIL_TOOLS: { id: string; label: string; icon: GlyphIcon }[] = [
//   { id: 'crosshair', label: 'Crosshair', icon: Crosshair },
//   { id: 'straightLine', label: 'Trend Line', icon: IconLine },
//   { id: 'horizontalStraightLine', label: 'Horizontal Line', icon: Minus },
//   { id: 'verticalStraightLine', label: 'Vertical Line', icon: SeparatorVertical },
//   { id: 'fibonacciLine', label: 'Fibonacci Retracement', icon: IconStairs },
//   { id: 'parallelStraightLine', label: 'Parallel Channel', icon: IconLayoutRows },
//   { id: 'priceLine', label: 'Price Line', icon: ChartLine },
//   { id: 'simpleAnnotation', label: 'Text Note', icon: Type },
//   { id: 'simpleTag', label: 'Sticker / Tag', icon: Tag },
// ];

// const FLOATING_TOOLS: { name: string; label: string; icon: GlyphIcon }[] = [
//   { name: 'straightLine', label: 'Trendline', icon: IconLine },
//   { name: 'horizontalStraightLine', label: 'Horizontal', icon: Minus },
//   { name: 'verticalStraightLine', label: 'Vertical', icon: SeparatorVertical },
//   { name: 'rayLine', label: 'Ray', icon: ArrowUpRight },
//   { name: 'parallelStraightLine', label: 'Channel', icon: IconLayoutRows },
//   { name: 'fibonacciLine', label: 'Fib', icon: IconStairs },
//   { name: 'priceChannelLine', label: 'Price Channel', icon: RectangleHorizontal },
//   { name: 'priceLine', label: 'Price Line', icon: ChartLine },
//   { name: 'simpleAnnotation', label: 'Text', icon: Type },
//   { name: 'simpleTag', label: 'Tag', icon: Tag },
// ];

// const INDICATORS = ['MA', 'EMA', 'BOLL', 'VOL', 'MACD', 'RSI', 'KDJ', 'CCI'];

// const WATCHLIST: WatchItem[] = [
//   { symbol: 'NIFTY', label: 'NIFTY', badge: '50', badgeColor: '#3b5bdb', hasD: true, last: '25,319.8', chg: '39.45', chgPct: '0.16%', up: true },
//   { symbol: 'BANKNIFTY', label: 'BANKNIFTY', badge: 'BAN', badgeColor: '#1864ab', hasD: true, last: '63,259.5', chg: '282.40', chgPct: '0.45%', up: true },
//   { symbol: 'SENSEX', label: 'SENSEX', badge: 'SENS', badgeColor: '#0b7285', hasD: true, last: '82,394.5', chg: '215.34', chgPct: '0.26%', up: true },
//   { symbol: 'SPX', label: 'SPX', badge: '500', badgeColor: '#c92a2a', last: '7,430.93', chg: '52.49', chgPct: '0.71%', up: true },
//   { symbol: 'NDX', label: 'NDX', badge: '100', badgeColor: '#1971c2', hasD: true, last: '28,003.5', chg: '138.47', chgPct: '0.50%', up: true },
//   { symbol: 'BTCUSDT', label: 'BTC', badge: 'BTC', badgeColor: '#f08c00', last: '96,420.0', chg: '812.30', chgPct: '0.85%', up: true },
//   { symbol: 'ETHUSDT', label: 'ETH', badge: 'ETH', badgeColor: '#4c6ef5', last: '188.01 B', chg: '-4.99 B', chgPct: '-2.58%', up: false },
//   { symbol: 'BNBUSDT', label: 'BNB', badge: 'BNB', badgeColor: '#f3c922', last: '596.80', chg: '4.85', chgPct: '0.82%', up: true },
//   { symbol: 'SOLUSDT', label: 'SOL', badge: 'SOL', badgeColor: '#7048e8', last: '188.40', chg: '-2.15', chgPct: '-1.13%', up: false },
//   { symbol: 'XRPUSDT', label: 'XRP', badge: 'XRP', badgeColor: '#23292f', last: '2.18', chg: '0.05', chgPct: '2.35%', up: true },
//   { symbol: 'ADAUSDT', label: 'ADA', badge: 'ADA', badgeColor: '#0033ad', last: '0.89', chg: '0.02', chgPct: '2.30%', up: true },
//   { symbol: 'DOGEUSDT', label: 'DOGE', badge: 'DOGE', badgeColor: '#c2a633', last: '0.32', chg: '0.01', chgPct: '3.23%', up: true },
//   { symbol: 'DOTUSDT', label: 'DOT', badge: 'DOT', badgeColor: '#e6007a', last: '6.85', chg: '0.12', chgPct: '1.78%', up: true },
//   { symbol: 'MATICUSDT', label: 'MATIC', badge: 'POL', badgeColor: '#8247e5', last: '0.52', chg: '0.01', chgPct: '1.96%', up: true },
//   { symbol: 'LINKUSDT', label: 'LINK', badge: 'LINK', badgeColor: '#2a5ada', last: '14.25', chg: '0.35', chgPct: '2.51%', up: true },
//   { symbol: 'AVAXUSDT', label: 'AVAX', badge: 'AVAX', badgeColor: '#e84142', last: '35.80', chg: '0.72', chgPct: '2.05%', up: true },
//   { symbol: 'UNIUSDT', label: 'UNI', badge: 'UNI', badgeColor: '#ff007a', last: '9.45', chg: '0.18', chgPct: '1.94%', up: true },
//   { symbol: 'LTCUSDT', label: 'LTC', badge: 'LTC', badgeColor: '#345d9d', last: '84.20', chg: '1.65', chgPct: '2.00%', up: true },
//   { symbol: 'ATOMUSDT', label: 'ATOM', badge: 'ATOM', badgeColor: '#2e3148', last: '8.95', chg: '0.15', chgPct: '1.70%', up: true },
//   { symbol: 'NEARUSDT', label: 'NEAR', badge: 'NEAR', badgeColor: '#00c08b', last: '5.12', chg: '0.08', chgPct: '1.59%', up: true },
//   { symbol: 'APTUSDT', label: 'APT', badge: 'APT', badgeColor: '#46c1f2', last: '8.75', chg: '0.14', chgPct: '1.63%', up: true },
//   { symbol: 'OPUSDT', label: 'OP', badge: 'OP', badgeColor: '#ff0420', last: '2.18', chg: '0.04', chgPct: '1.87%', up: true },
//   { symbol: 'ARBUSDT', label: 'ARB', badge: 'ARB', badgeColor: '#28a0f0', last: '0.98', chg: '0.02', chgPct: '2.08%', up: true },
//   { symbol: 'SUIUSDT', label: 'SUI', badge: 'SUI', badgeColor: '#6fbcf0', last: '3.65', chg: '0.07', chgPct: '1.96%', up: true },
//   { symbol: 'PEPEUSDT', label: 'PEPE', badge: 'PEPE', badgeColor: '#4cad45', last: '0.0000125', chg: '0.0000003', chgPct: '2.46%', up: true },
//   { symbol: 'SHIBUSDT', label: 'SHIB', badge: 'SHIB', badgeColor: '#ff0000', last: '0.0000245', chg: '0.0000006', chgPct: '2.51%', up: true },
// ];

// const DARK_STYLES = {
//   grid: {
//     horizontal: { color: '#1b1f2a', size: 1, style: 'dashed' },
//     vertical: { color: '#1b1f2a', size: 1, style: 'dashed' },
//   },
//   candle: {
//     bar: {
//       upColor: '#26a69a',
//       downColor: '#ef5350',
//       noChangeColor: '#888888',
//       upBorderColor: '#26a69a',
//       downBorderColor: '#ef5350',
//       upWickColor: '#26a69a',
//       downWickColor: '#ef5350',
//     },
//     priceMark: {
//       last: {
//         upColor: '#26a69a',
//         downColor: '#ef5350',
//         noChangeColor: '#888888',
//         line: { style: 'dashed', dashedValue: [3, 3], size: 1 },
//         text: { color: '#ffffff', size: 12, family: 'system-ui', weight: '600' },
//       },
//     },
//   },
//   indicator: {
//     tooltip: { text: { color: '#d1d4dc', size: 12 } },
//     lines: [
//       { color: '#00d4ff', size: 1.5 },
//       { color: '#ffffff', size: 1.5 },
//       { color: '#f59f00', size: 1.2 },
//     ],
//   },
//   crosshair: {
//     horizontal: {
//       line: { color: '#787b86', style: 'dashed', dashedValue: [4, 4], size: 1 },
//       text: { color: '#ffffff', backgroundColor: '#ef5350' },
//     },
//     vertical: {
//       line: { color: '#787b86', style: 'dashed', dashedValue: [4, 4], size: 1 },
//       text: { color: '#ffffff', backgroundColor: '#2a2e39' },
//     },
//   },
//   separator: { size: 1, color: '#2a2e39' },
//   axis: {
//     tickLine: { color: '#2a2e39' },
//     tickText: { color: '#9598a1', size: 11 },
//   },
// };

// const LIGHT_STYLES = {
//   grid: {
//     horizontal: { color: '#f0f3fa', size: 1, style: 'dashed' },
//     vertical: { color: '#f0f3fa', size: 1, style: 'dashed' },
//   },
//   candle: {
//     bar: {
//       upColor: '#26a69a',
//       downColor: '#ef5350',
//       upBorderColor: '#26a69a',
//       downBorderColor: '#ef5350',
//       upWickColor: '#26a69a',
//       downWickColor: '#ef5350',
//     },
//   },
//   indicator: {
//     tooltip: { text: { color: '#131722', size: 12 } },
//   },
//   crosshair: {
//     horizontal: { line: { color: '#9598a1' } },
//     vertical: { line: { color: '#9598a1' } },
//   },
//   separator: { color: '#e0e3eb' },
//   axis: { tickText: { color: '#787b86', size: 11 } },
// };

// function formatCompact(n: number): string {
//   if (!Number.isFinite(n)) return '—';
//   if (Math.abs(n) >= 1e9) return `${(n / 1e9).toFixed(2)} B`;
//   if (Math.abs(n) >= 1e6) return `${(n / 1e6).toFixed(2)} M`;
//   if (Math.abs(n) >= 1e3) return n.toLocaleString(undefined, { maximumFractionDigits: 2 });
//   return n.toFixed(2);
// }

// export default function Chart({
//   symbol,
//   interval,
//   onSymbolChange,
//   onIntervalChange,
// }: Props) {
//   const containerRef = useRef<HTMLDivElement>(null);
//   const chartRef = useRef<KChart | null>(null);
//   const dataRef = useRef<Candle[]>([]);

//   const [theme, setTheme] = useState<'dark' | 'light'>('dark');
//   const [activeTool, setActiveTool] = useState<string>('crosshair');
//   const [magnet, setMagnet] = useState(false);
//   const [locked, setLocked] = useState(false);
//   const [activeIndicators, setActiveIndicators] = useState<string[]>(['MA', 'VOL', 'RSI']);
//   const [showIndicatorMenu, setShowIndicatorMenu] = useState(false);
//   const [legendCandle, setLegendCandle] = useState<Candle | null>(null);
//   const [watchlistOpen, setWatchlistOpen] = useState(true);
//   const [toolsDrawerOpen, setToolsDrawerOpen] = useState(false);
//   const [activeRange, setActiveRange] = useState('1D');
//   const [clock, setClock] = useState('');
//   const [chartType, setChartType] = useState<'candle_solid' | 'candle_up_stroke' | 'line'>('candle_solid');
//   const [rightTab, setRightTab] = useState<'watchlist' | 'alerts' | 'layers' | 'news' | 'calendar' | 'chat'>('watchlist');
//   const [toolbarPosition, setToolbarPosition] = useState({ x: 0, y: 0 });
//   const [isDragging, setIsDragging] = useState(false);
//   const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
//   const [isChartDragging, setIsChartDragging] = useState(false);
//   const toolbarRef = useRef<HTMLDivElement>(null);
//   const indicatorPanesRef = useRef<Record<string, string>>({});

//   /* Center toolbar initially */
//   useEffect(() => {
//     const centerToolbar = () => {
//       if (toolbarRef.current) {
//         const parent = toolbarRef.current.parentElement;
//         if (parent) {
//           const toolbarWidth = toolbarRef.current.offsetWidth;
//           const parentWidth = parent.offsetWidth;
//           setToolbarPosition({
//             x: (parentWidth - toolbarWidth) / 2,
//             y: 8,
//           });
//         }
//       }
//     };
//     centerToolbar();
//     window.addEventListener('resize', centerToolbar);
//     return () => window.removeEventListener('resize', centerToolbar);
//   }, []);

//   /* Normalize interval for klinecharts / API */
//   const normalizedInterval = useMemo(() => {
//     const map: Record<string, string> = {
//       '1m': '1m',
//       '5m': '5m',
//       '15m': '15m',
//       '30m': '30m',
//       '1h': '1h',
//       '4h': '4h',
//       D: '1d',
//       W: '1w',
//       '1d': '1d',
//     };
//     return map[interval] ?? interval;
//   }, [interval]);

//   /* Live clock */
//   useEffect(() => {
//     const update = () => {
//       const now = new Date();
//       const ist = new Date(now.getTime() + (now.getTimezoneOffset() + 330) * 60000);
//       const hh = String(ist.getHours()).padStart(2, '0');
//       const mm = String(ist.getMinutes()).padStart(2, '0');
//       const ss = String(ist.getSeconds()).padStart(2, '0');
//       setClock(`${hh}:${mm}:${ss} UTC+5:30`);
//     };
//     update();
//     const id = setInterval(update, 1000);
//     return () => clearInterval(id);
//   }, []);

//   /* Chart init & data lifecycle */
//   useEffect(() => {
//     const container = containerRef.current;
//     if (!container) return;

//     const chart = init(container);
//     if (!chart) return;
//     chartRef.current = chart;

//     // Configure scroll and zoom behavior
//     try {
//       (chart as any).setOptions?.({
//         scroll: {
//           enabled: true,
//           bar: {
//             visible: true,
//           },
//         },
//         zoom: {
//           enabled: true,
//           pinching: true,
//           wheel: true,
//         },
//       });
//     } catch {
//       /* ignore if options not supported */
//     }

//     chart.setStyles(theme === 'dark' ? DARK_STYLES : LIGHT_STYLES);

//     // Default indicators - track pane IDs
//     indicatorPanesRef.current = {};
//     try {
//       chart.createIndicator('MA', true, { id: 'candle_pane' });
//       indicatorPanesRef.current['MA'] = 'candle_pane';
//     } catch {
//       /* ignore */
//     }
//     try {
//       const volPane = chart.createIndicator('VOL');
//       if (volPane) indicatorPanesRef.current['VOL'] = volPane;
//     } catch {
//       /* ignore */
//     }
//     try {
//       const rsiPane = chart.createIndicator('RSI');
//       if (rsiPane) indicatorPanesRef.current['RSI'] = rsiPane;
//     } catch {
//       /* ignore */
//     }
//     setActiveIndicators(['MA', 'VOL', 'RSI']);

//     let unsubscribe: (() => void) | undefined;
//     let cancelled = false;

//     fetchCandles(symbol, normalizedInterval)
//       .then((data) => {
//         if (cancelled || !Array.isArray(data) || data.length === 0) return;
//         dataRef.current = data;
//         setLegendCandle(data[data.length - 1]);
//         chart.applyNewData(data);

//         unsubscribe = subscribeCandles(symbol, normalizedInterval, (c) => {
//           const list = dataRef.current;
//           if (list.length && list[list.length - 1].timestamp === c.timestamp) {
//             list[list.length - 1] = c;
//           } else {
//             list.push(c);
//           }
//           setLegendCandle(c);
//           chart.updateData(c);
//         });
//       })
//       .catch((err) => console.error('fetchCandles failed:', err));

//     const ro = new ResizeObserver(() => {
//       try {
//         chart.resize();
//       } catch {
//         /* ignore */
//       }
//     });
//     ro.observe(container);

//     // Try crosshair subscription if supported
//     let onCrosshair: ((data: any) => void) | undefined;
//     try {
//       onCrosshair = (payload: any) => {
//         if (payload?.kLineData) {
//           setLegendCandle(payload.kLineData);
//         } else {
//           const list = dataRef.current;
//           if (list.length) setLegendCandle(list[list.length - 1]);
//         }
//       };
//       (chart as any).subscribeAction?.('onCrosshairChange', onCrosshair);
//     } catch {
//       /* safe fallback */
//     }

//     return () => {
//       cancelled = true;
//       ro.disconnect();
//       unsubscribe?.();
//       if (onCrosshair) {
//         try {
//           (chart as any).unsubscribeAction?.('onCrosshairChange', onCrosshair);
//         } catch {
//           /* ignore */
//         }
//       }
//       indicatorPanesRef.current = {};
//       dispose(container);
//       chartRef.current = null;
//     };
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [symbol, normalizedInterval]);

//   /* Theme update */
//   useEffect(() => {
//     chartRef.current?.setStyles(theme === 'dark' ? DARK_STYLES : LIGHT_STYLES);
//   }, [theme]);

//   /* Chart drag cursor */
//   useEffect(() => {
//     const container = containerRef.current;
//     if (!container) return;

//     const handleMouseDown = () => setIsChartDragging(true);
//     const handleMouseUp = () => setIsChartDragging(false);
//     const handleMouseLeave = () => setIsChartDragging(false);

//     container.addEventListener('mousedown', handleMouseDown);
//     container.addEventListener('mouseup', handleMouseUp);
//     container.addEventListener('mouseleave', handleMouseLeave);

//     return () => {
//       container.removeEventListener('mousedown', handleMouseDown);
//       container.removeEventListener('mouseup', handleMouseUp);
//       container.removeEventListener('mouseleave', handleMouseLeave);
//     };
//   }, []);

//   /* Drawing tool activation */
//   const selectTool = useCallback((toolName: string) => {
//     setActiveTool(toolName);
//     if (toolName === 'crosshair' || toolName === 'pan') return;
//     const chart = chartRef.current;
//     if (!chart) return;
//     try {
//       chart.createOverlay({
//         name: toolName,
//         lock: locked,
//       } as any);
//     } catch {
//       try {
//         (chart as any).createOverlay(toolName);
//       } catch {
//         /* ignore unsupported overlay */
//       }
//     }
//     if (window.innerWidth <= 900) setToolsDrawerOpen(false);
//   }, [locked]);

//   const clearDrawings = useCallback(() => {
//     chartRef.current?.removeOverlay();
//     setActiveTool('crosshair');
//   }, []);

//   /* Indicator toggle */
//   const toggleIndicator = useCallback((name: string) => {
//     const chart = chartRef.current;
//     if (!chart) return;

//     // Check if indicator is already active
//     const isActive = activeIndicators.includes(name);

//     if (isActive) {
//       // Remove the indicator using tracked pane ID
//       const paneId = indicatorPanesRef.current[name];
//       let removed = false;

//       if (paneId) {
//         try {
//           (chart as any).removeIndicator?.(paneId, name);
//           removed = true;
//         } catch {
//           /* ignore */
//         }
//       }

//       // Fallback: try to remove from all panes
//       if (!removed) {
//         try {
//           const panes = (chart as any).getPanes?.() ?? [];
//           if (Array.isArray(panes)) {
//             panes.forEach((pane: any) => {
//               try {
//                 (chart as any).removeIndicator?.(pane.id, name);
//                 removed = true;
//               } catch {
//                 /* ignore */
//               }
//             });
//           }
//         } catch {
//           /* ignore */
//         }
//       }

//       // Last fallback: try to remove by name only
//       if (!removed) {
//         try {
//           (chart as any).removeIndicator?.(name);
//           removed = true;
//         } catch {
//           /* ignore */
//         }
//       }

//       // Update state
//       delete indicatorPanesRef.current[name];
//       setActiveIndicators((prev) => prev.filter((i) => i !== name));
//     } else {
//       // Add the indicator
//       try {
//         const paneId = chart.createIndicator(name);
//         if (paneId) {
//           indicatorPanesRef.current[name] = paneId;
//         }
//         setActiveIndicators((prev) => [...prev, name]);
//       } catch (e) {
//         console.error('Failed to create indicator:', name, e);
//       }
//     }
//   }, [activeIndicators]);

//   /* Screenshot export */
//   const handleScreenshot = useCallback(() => {
//     const chart = chartRef.current as any;
//     try {
//       const url = chart?.getDataURL?.();
//       if (!url) return;
//       const a = document.createElement('a');
//       a.href = url;
//       a.download = `${symbol}-${interval}.png`;
//       a.click();
//     } catch {
//       /* ignore */
//     }
//   }, [symbol, interval]);

//   /* Toolbar drag handlers */
//   const handleToolbarMouseDown = useCallback((e: React.MouseEvent) => {
//     e.preventDefault();
//     e.stopPropagation();
//     setIsDragging(true);
//     setDragOffset({
//       x: e.clientX - toolbarPosition.x,
//       y: e.clientY - toolbarPosition.y,
//     });
//   }, [toolbarPosition]);

//   useEffect(() => {
//     const handleMouseMove = (e: MouseEvent) => {
//       if (!isDragging) return;
//       const newX = e.clientX - dragOffset.x;
//       const newY = e.clientY - dragOffset.y;
//       setToolbarPosition({ x: newX, y: newY });
//     };

//     const handleMouseUp = () => {
//       setIsDragging(false);
//     };

//     if (isDragging) {
//       window.addEventListener('mousemove', handleMouseMove);
//       window.addEventListener('mouseup', handleMouseUp);
//     }

//     return () => {
//       window.removeEventListener('mousemove', handleMouseMove);
//       window.removeEventListener('mouseup', handleMouseUp);
//     };
//   }, [isDragging, dragOffset]);

//   /* Legend calculations */
//   const legend = legendCandle ?? dataRef.current[dataRef.current.length - 1] ?? null;
//   const legendDiff = legend ? legend.close - legend.open : 0;
//   const legendPct = legend && legend.open ? (legendDiff / legend.open) * 100 : 0;
//   const legendUp = legendDiff >= 0;

//   return (
//     <div className={`tv-shell ${theme}`}>
//       {/* ================= TOP BAR ================= */}
//       <header className="tv-topbar">
//         <div className="tv-topbar-left">
//           <button
//             className="tv-mobile-btn mobile-only"
//             onClick={() => setToolsDrawerOpen((v) => !v)}
//             title="Drawing tools"
//           >
//             <Menu size={16} strokeWidth={1.75} />
//           </button>

//           <button
//             className="tv-symbol-pill"
//             onClick={() => {
//               const symbols = ['BTCUSDT', 'ETHUSDT', 'BNBUSDT', 'SOLUSDT', 'XRPUSDT', 'ADAUSDT', 'DOGEUSDT', 'DOTUSDT', 'MATICUSDT', 'LINKUSDT', 'AVAXUSDT', 'UNIUSDT', 'LTCUSDT', 'ATOMUSDT', 'NEARUSDT', 'APTUSDT', 'OPUSDT', 'ARBUSDT', 'SUIUSDT'];
//               const idx = symbols.indexOf(symbol);
//               const next = symbols[(idx + 1) % symbols.length];
//               onSymbolChange?.(next);
//             }}
//             title="Switch symbol"
//           >
//             <span className="tv-symbol-dot">
//               <SymbolMark symbol={symbol} size={12} />
//             </span>
//             <span>{symbol.replace('USDT', '')}</span>
//           </button>

//           <button className="tv-icon-btn" title="Chart layout">
//             <LayoutGrid size={16} strokeWidth={1.75} />
//           </button>
//           <button className="tv-icon-btn hide-sm" title="Add symbol">
//             <Plus size={16} strokeWidth={1.75} />
//           </button>

//           <div className="tv-intervals" role="group" aria-label="Timeframe">
//             {TOP_INTERVALS.map((iv) => {
//               const isActive =
//                 iv === interval ||
//                 (iv === 'D' && interval === '1d') ||
//                 (iv === 'W' && interval === '1w');
//               return (
//                 <button
//                   key={iv}
//                   className={`tv-interval-btn ${isActive ? 'active' : ''}`}
//                   onClick={() =>
//                     onIntervalChange?.(iv === 'D' ? '1d' : iv === 'W' ? '1w' : iv)
//                   }
//                 >
//                   {iv}
//                 </button>
//               );
//             })}
//           </div>

//           <div className="tv-topbar-icons hide-sm">
//             <button
//               className="tv-icon-btn"
//               title="Candles / Line"
//               onClick={() =>
//                 setChartType((t) =>
//                   t === 'candle_solid'
//                     ? 'candle_up_stroke'
//                     : t === 'candle_up_stroke'
//                       ? 'line'
//                       : 'candle_solid',
//                 )
//               }
//             >
//               {chartType === 'line' ? (
//                 <ChartSpline size={16} strokeWidth={1.75} />
//               ) : (
//                 <ChartCandlestick size={16} strokeWidth={1.75} />
//               )}
//             </button>

//             <button
//               className="tv-icon-btn"
//               title="Indicators"
//               onClick={() => setShowIndicatorMenu((v) => !v)}
//             >
//               <SquareFunction size={16} strokeWidth={1.75} />
//             </button>

//             <button className="tv-icon-btn" title="Replay">
//               <AlarmClock size={16} strokeWidth={1.75} />
//             </button>
//             <button className="tv-icon-btn" title="Undo">
//               <Undo2 size={16} strokeWidth={1.75} />
//             </button>
//             <button className="tv-icon-btn" title="Redo">
//               <Redo2 size={16} strokeWidth={1.75} />
//             </button>
//           </div>
//         </div>

//         <div className="tv-topbar-right">
//           <button className="tv-layout-btn hide-sm" title="Layout">
//             <LayoutGrid size={14} strokeWidth={1.75} />
//             Unnamed
//             <ChevronDown size={14} strokeWidth={1.75} />
//           </button>
//           <button className="tv-icon-btn" title="Screenshot" onClick={handleScreenshot}>
//             <Camera size={16} strokeWidth={1.75} />
//           </button>
//           <button
//             className="tv-icon-btn hide-sm"
//             title="Theme"
//             onClick={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
//           >
//             {theme === 'dark' ? (
//               <Sun size={16} strokeWidth={1.75} />
//             ) : (
//               <Moon size={16} strokeWidth={1.75} />
//             )}
//           </button>
//           <button className="tv-icon-btn" title="Alert">
//             <Bell size={16} strokeWidth={1.75} />
//           </button>
//           <button className="tv-trade-btn">Trade</button>
//           <button className="tv-upgrade-btn">Upgrade</button>
//         </div>
//       </header>

//       {/* Indicator dropdown */}
//       {showIndicatorMenu && (
//         <div className="tv-indicator-popover">
//           <div className="tv-popover-title">Indicators</div>
//           <div className="tv-indicator-grid">
//             {INDICATORS.map((name) => {
//               const isActive = activeIndicators.includes(name);
//               return (
//                 <button
//                   key={name}
//                   className={`tv-ind-chip ${isActive ? 'active' : ''}`}
//                   onClick={() => toggleIndicator(name)}
//                   title={isActive ? `Remove ${name}` : `Add ${name}`}
//                 >
//                   {isActive ? <X size={12} strokeWidth={2} /> : <Plus size={12} strokeWidth={2} />}
//                   <span>{name}</span>
//                 </button>
//               );
//             })}
//           </div>
//           <div className="tv-popover-footer">
//             <button
//               className="tv-popover-clear"
//               onClick={() => {
//                 // Create a copy of active indicators to avoid issues during iteration
//                 const indicatorsToRemove = [...activeIndicators];
//                 indicatorsToRemove.forEach((ind) => toggleIndicator(ind));
//               }}
//               disabled={activeIndicators.length === 0}
//             >
//               Clear All
//             </button>
//             <button
//               className="tv-popover-close"
//               onClick={() => setShowIndicatorMenu(false)}
//             >
//               Done
//             </button>
//           </div>
//         </div>
//       )}

//       {/* ================= MAIN WORKSPACE ================= */}
//       <div className="tv-workspace">
//         {/* ---------- LEFT DRAWING RAIL ---------- */}
//         <aside className={`tv-left-rail ${toolsDrawerOpen ? 'open' : ''}`}>
//           {LEFT_RAIL_TOOLS.map((tool) => (
//             <button
//               key={tool.id}
//               className={`tv-rail-btn ${activeTool === tool.id ? 'active' : ''}`}
//               title={tool.label}
//               onClick={() => selectTool(tool.id)}
//             >
//               <Glyph icon={tool.icon} size={16} />
//             </button>
//           ))}

//           <div className="tv-rail-divider" />

//           <button
//             className={`tv-rail-btn ${magnet ? 'active' : ''}`}
//             title="Magnet Mode"
//             onClick={() => setMagnet((m) => !m)}
//           >
//             <Magnet size={16} strokeWidth={1.75} />
//           </button>
//           <button
//             className={`tv-rail-btn ${locked ? 'active' : ''}`}
//             title="Lock Drawings"
//             onClick={() => setLocked((l) => !l)}
//           >
//             {locked ? (
//               <Lock size={16} strokeWidth={1.75} />
//             ) : (
//               <LockOpen size={16} strokeWidth={1.75} />
//             )}
//           </button>
//           <button
//             className="tv-rail-btn danger"
//             title="Remove Drawings"
//             onClick={clearDrawings}
//           >
//             <Trash size={16} strokeWidth={1.75} />
//           </button>
//         </aside>

//         {/* ---------- CENTER CHART AREA ---------- */}
//         <main className="tv-chart-column">
//           {/* Floating top-center drawing toolbar */}
//           <div
//             ref={toolbarRef}
//             className="tv-floating-bar"
//             style={{
//               transform: `translate(${toolbarPosition.x}px, ${toolbarPosition.y}px)`,
//             }}
//           >
//             <div
//               className="tv-drag-handle"
//               style={{ cursor: isDragging ? 'grabbing' : 'grab' }}
//               onMouseDown={handleToolbarMouseDown}
//               title="Drag toolbar to move"
//             >
//               <GripVertical size={16} strokeWidth={1.5} />
//             </div>
//             {FLOATING_TOOLS.map((t) => (
//               <button
//                 key={t.name}
//                 className={`tv-float-btn ${activeTool === t.name ? 'active' : ''}`}
//                 title={t.label}
//                 onClick={(e) => {
//                   e.stopPropagation();
//                   selectTool(t.name);
//                 }}
//               >
//                 <Glyph icon={t.icon} size={15} />
//               </button>
//             ))}
//             <button
//               className="tv-float-btn danger"
//               title="Clear drawings"
//               onClick={(e) => {
//                 e.stopPropagation();
//                 clearDrawings();
//               }}
//             >
//               <X size={15} strokeWidth={1.75} />
//             </button>
//           </div>

//           {/* Chart header / OHLC legend overlay */}
//           <div className="tv-chart-overlay-top">
//             <div className="tv-chart-title-row">
//               <span className="tv-asset-icon">
//                 <SymbolMark symbol={symbol} size={11} />
//               </span>
//               <span className="tv-chart-title">
//                 Market Cap {symbol.replace('USDT', '')}, $ · {interval.toUpperCase()} · CRYPTOCAP
//               </span>
//               <span className="tv-live-dot" />
//               <span className="tv-indicative-pill">Indicative data</span>
//               {/* <span className="tv-get-real-pill">Get real-time data</span> */}
//             </div>

//             {legend && (
//               <div className="tv-ohlc-row">
//                 <span>O<span className={legendUp ? 'up' : 'down'}>{formatCompact(legend.open)}</span></span>
//                 <span>H<span className={legendUp ? 'up' : 'down'}>{formatCompact(legend.high)}</span></span>
//                 <span>L<span className={legendUp ? 'up' : 'down'}>{formatCompact(legend.low)}</span></span>
//                 <span>C<span className={legendUp ? 'up' : 'down'}>{formatCompact(legend.close)}</span></span>
//                 <span className={legendUp ? 'up' : 'down'}>
//                   {legendDiff >= 0 ? '+' : ''}
//                   {formatCompact(legendDiff)} ({legendPct >= 0 ? '+' : ''}
//                   {legendPct.toFixed(2)}%)
//                 </span>
//               </div>
//             )}

//             {legend && (
//               <div className="tv-quote-row">
//                 <div className="tv-quote-box sell">
//                   <span>{formatCompact(legend.close * 0.999)}</span>
//                   <small>SELL</small>
//                 </div>
//                 <div className="tv-quote-box buy">
//                   <span>{formatCompact(legend.close * 1.001)}</span>
//                   <small>BUY</small>
//                 </div>
//               </div>
//             )}
//           </div>

//           {/* klinecharts mount */}
//           <div
//             ref={containerRef}
//             className="tv-chart-canvas"
//             style={{
//               cursor: isChartDragging ? 'grabbing' : 'grab',
//             }}
//           />

//           {/* Watermark */}
//           <div className="tv-watermark">TradeWatch</div>

//           {/* Bottom range + clock bar */}
//           <footer className="tv-bottom-bar">
//             <div className="tv-range-pills">
//               {BOTTOM_RANGES.map((r) => (
//                 <button
//                   key={r}
//                   className={`tv-range-btn ${activeRange === r ? 'active' : ''}`}
//                   onClick={() => setActiveRange(r)}
//                 >
//                   {r}
//                 </button>
//               ))}
//               <button className="tv-icon-btn" title="Go to date">
//                 <Calendar size={15} strokeWidth={1.75} />
//               </button>
//             </div>
//             <div className="tv-clock">{clock}</div>
//           </footer>
//         </main>

//         {/* ---------- RIGHT WATCHLIST + DETAILS ---------- */}
//         <aside className={`tv-right-sidebar ${watchlistOpen ? '' : 'collapsed'}`}>
//           <div className="tv-watchlist-header">
//             <span className="tv-watchlist-title">
//               Watchlist
//               <ChevronDown size={14} strokeWidth={1.75} />
//             </span>
//             <div className="tv-watchlist-actions">
//               <button className="tv-icon-btn" title="Add symbol">
//                 <Plus size={16} strokeWidth={1.75} />
//               </button>
//               <button
//                 className="tv-icon-btn hide-sm"
//                 title="Toggle sidebar"
//                 onClick={() => setWatchlistOpen((v) => !v)}
//               >
//                 <PanelRightClose size={16} strokeWidth={1.75} />
//               </button>
//               <button className="tv-icon-btn" title="More">
//                 <Ellipsis size={16} strokeWidth={1.75} />
//               </button>
//             </div>
//           </div>

//           <div className="tv-watchlist-table-head">
//             <span>Symbol</span>
//             <span>Last</span>
//             <span>Chg</span>
//             <span>Chg%</span>
//           </div>

//           <div className="tv-watchlist-rows">
//             {WATCHLIST.map((item) => {
//               const isSelected = item.symbol === symbol;
//               return (
//                 <button
//                   key={item.symbol}
//                   className={`tv-watch-row ${isSelected ? 'active' : ''}`}
//                   onClick={() => onSymbolChange?.(item.symbol)}
//                 >
//                   <span className="tv-watch-symbol">
//                     <span
//                       className="tv-badge"
//                       style={{ backgroundColor: item.badgeColor }}
//                     >
//                       {item.badge}
//                     </span>
//                     <span className="tv-watch-name">
//                       {item.label}
//                       {item.hasD && <sup className="tv-d-badge">D</sup>}
//                     </span>
//                   </span>
//                   <span className="tv-num">{item.last}</span>
//                   <span className={`tv-num ${item.up ? 'up' : 'down'}`}>
//                     {item.chg}
//                   </span>
//                   <span className={`tv-num ${item.up ? 'up' : 'down'}`}>
//                     {item.chgPct}
//                   </span>
//                 </button>
//               );
//             })}
//           </div>

//           {/* Bottom Symbol Detail Card */}
//           <div className="tv-symbol-card">
//             <div className="tv-symbol-card-head">
//               <div className="tv-symbol-card-id">
//                 <span className="tv-eth-avatar">
//                   <SymbolMark symbol={symbol} size={14} />
//                 </span>
//                 <div>
//                   <div className="tv-symbol-card-name">
//                     {symbol.replace('USDT', '')}
//                   </div>
//                   <div className="tv-symbol-card-sub">
//                     Market Cap {symbol.replace('USDT', '')}, $
//                   </div>
//                 </div>
//               </div>
//               <div className="tv-symbol-card-icons">
//                 <span title="Edit">
//                   <Pencil size={14} strokeWidth={1.75} />
//                 </span>
//                 <span title="More">
//                   <Ellipsis size={14} strokeWidth={1.75} />
//                 </span>
//               </div>
//             </div>

//             <div className="tv-symbol-tags">
//               <span className="tv-tag">CRYPTOCAP</span>
//               <span className="tv-tag open">
//                 <i /> Open
//               </span>
//             </div>

//             <div className="tv-symbol-big-price">
//               {legend ? formatCompact(legend.close) : '188.01 B'}{' '}
//               <small>USD</small>
//             </div>

//             <div className={`tv-symbol-change ${legendUp ? 'up' : 'down'}`}>
//               {legendDiff >= 0 ? '+' : ''}
//               {formatCompact(legendDiff)} ({legendPct.toFixed(2)}%)
//             </div>

//             <div className="tv-day-range-label">
//               As of today at {clock ? clock.split(' ')[0] : '14:55'} GMT+5:30
//             </div>

//             <div className="tv-day-range-values">
//               <span>{legend ? formatCompact(legend.low) : '186.2 B'}</span>
//               <span>Day&apos;s range</span>
//               <span>{legend ? formatCompact(legend.high) : '193.58 B'}</span>
//             </div>

//             <div className="tv-day-range-bar">
//               <div
//                 className="tv-day-range-fill"
//                 style={{
//                   width: `${
//                     legend && legend.high > legend.low
//                       ? Math.min(
//                           100,
//                           Math.max(
//                             8,
//                             ((legend.close - legend.low) /
//                               (legend.high - legend.low)) *
//                               100,
//                           ),
//                         )
//                       : 62
//                   }%`,
//                 }}
//               />
//             </div>
//           </div>
//         </aside>

//         {/* ---------- FAR-RIGHT UTILITY RAIL ---------- */}
//         <nav className="tv-utility-rail" aria-label="Sidebar panels">
//           <button
//             className={`tv-utility-btn ${rightTab === 'watchlist' ? 'active' : ''}`}
//             title="Watchlist"
//             onClick={() => {
//               setRightTab('watchlist');
//               setWatchlistOpen(true);
//             }}
//           >
//             <List size={16} strokeWidth={1.75} />
//           </button>
//           <button
//             className={`tv-utility-btn ${rightTab === 'alerts' ? 'active' : ''}`}
//             title="Alerts"
//             onClick={() => setRightTab('alerts')}
//           >
//             <AlarmClock size={16} strokeWidth={1.75} />
//           </button>
//           <button
//             className={`tv-utility-btn ${rightTab === 'layers' ? 'active' : ''}`}
//             title="Data / Layers"
//             onClick={() => setRightTab('layers')}
//           >
//             <Layers size={16} strokeWidth={1.75} />
//           </button>
//           <button
//             className={`tv-utility-btn ${rightTab === 'news' ? 'active' : ''}`}
//             title="Ideas / News"
//             onClick={() => setRightTab('news')}
//           >
//             <Newspaper size={16} strokeWidth={1.75} />
//           </button>
//           <button
//             className={`tv-utility-btn ${rightTab === 'calendar' ? 'active' : ''}`}
//             title="Calendar"
//             onClick={() => setRightTab('calendar')}
//           >
//             <Calendar size={16} strokeWidth={1.75} />
//           </button>
//           <button
//             className={`tv-utility-btn ${rightTab === 'chat' ? 'active' : ''}`}
//             title="Chat"
//             onClick={() => setRightTab('chat')}
//           >
//             <MessageCircle size={16} strokeWidth={1.75} />
//           </button>
//           <button className="tv-utility-btn" title="Notifications">
//             <Bell size={16} strokeWidth={1.75} />
//           </button>
//         </nav>
//       </div>
//     </div>
//   );
// }




// ....................

import {
  useEffect,
  useRef,
  useState,
  useCallback,
  useMemo,
  type ComponentType,
} from 'react';
import { init, dispose, type Chart as KChart } from 'klinecharts';
import {
  AlarmClock,
  ArrowUpRight,
  Bell,
  Calendar,
  Camera,
  ChartCandlestick,
  ChartLine,
  ChartSpline,
  ChevronDown,
  Circle,
  Crosshair,
  GripVertical,
  Layers,
  LayoutGrid,
  List,
  Lock,
  LockOpen,
  Magnet,
  Menu,
  MessageCircle,
  Minus,
  Moon,
  Newspaper,
  PanelRightClose,
  Plus,
  RectangleHorizontal,
  Redo2,
  SeparatorVertical,
  SquareFunction,
  Sun,
  Tag,
  Trash,
  Type,
  Undo2,
  X,
} from 'lucide-react';
import {
  IconCurrencyBitcoin,
  IconCurrencyEthereum,
  IconCurrencySolana,
  IconLayoutRows,
  IconLine,
  IconStairs,
} from '@tabler/icons-react';
import {
  fetchCandlesWithMeta,
  inferMarketMeta,
  isUsIndexSymbol,
  subscribeCandles,
  type Candle,
  type CandleMeta,
  type MarketKind,
} from '../data/api';
import './Chart.css';

type GlyphIcon = ComponentType<{ size?: number; strokeWidth?: number }>;

function Glyph({
  icon: Icon,
  size = 16,
}: {
  icon: GlyphIcon;
  size?: number;
}) {
  return <Icon size={size} strokeWidth={1.75} />;
}

function SymbolMark({ symbol, size = 12 }: { symbol: string; size?: number }) {
  if (symbol.startsWith('ETH')) return <IconCurrencyEthereum size={size} stroke={1.75} />;
  if (symbol.startsWith('BTC')) return <IconCurrencyBitcoin size={size} stroke={1.75} />;
  if (symbol.startsWith('SOL')) return <IconCurrencySolana size={size} stroke={1.75} />;
  return <Circle size={size} strokeWidth={1.75} />;
}

interface Props {
  symbol: string;
  interval: string;
  onSymbolChange?: (s: string) => void;
  onIntervalChange?: (i: string) => void;
}

interface WatchItem {
  symbol: string;
  label: string;
  badge: string;
  badgeColor: string;
  category: MarketKind;
  region?: 'INDIA' | 'US' | 'CRYPTO';
  currency: 'USD' | 'INR';
  hasD?: boolean;
  last: string;
  chg: string;
  chgPct: string;
  up: boolean;
}

type WatchFilter = 'ALL' | 'INDIA' | 'US' | 'CRYPTO';

const INTRADAY_INTERVALS = new Set(['1m', '5m', '15m', '30m', '1h', '4h']);

function formatSourceTag(kind: MarketKind): string {
  switch (kind) {
    case 'ETF':
      return 'NSE/ETF';
    case 'INDEX':
      return 'INDEX';
    case 'NAV':
      return 'NAV';
    default:
      return 'CRYPTO';
  }
}

const TOP_INTERVALS = ['1m', '5m', '15m', '30m', '1h', '4h', 'D', 'W'];
const BOTTOM_RANGES = ['1D', '5D', '1M', '3M', '6M', 'YTD', '1Y', '5Y', 'All'];

const LEFT_RAIL_TOOLS: { id: string; label: string; icon: GlyphIcon }[] = [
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

const FLOATING_TOOLS: { name: string; label: string; icon: GlyphIcon }[] = [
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

const WATCHLIST: WatchItem[] = [
  { symbol: 'NIFTY', label: 'NIFTY 50', badge: 'N50', badgeColor: '#3b5bdb', category: 'INDEX', currency: 'INR', hasD: true, last: '25,319.8', chg: '39.45', chgPct: '0.16%', up: true },
  { symbol: 'BANKNIFTY', label: 'BANK NIFTY', badge: 'BNK', badgeColor: '#1864ab', category: 'INDEX', currency: 'INR', hasD: true, last: '63,259.5', chg: '282.40', chgPct: '0.45%', up: true },
  { symbol: 'SENSEX', label: 'SENSEX', badge: 'SEN', badgeColor: '#0b7285', category: 'INDEX', currency: 'INR', hasD: true, last: '82,394.5', chg: '215.34', chgPct: '0.26%', up: true },
  { symbol: 'NIFTYBEES.NS', label: 'NIFTYBEES', badge: 'ETF', badgeColor: '#2b8a3e', category: 'ETF', currency: 'INR', hasD: true, last: '268.40', chg: '1.15', chgPct: '0.43%', up: true },
  { symbol: 'BANKBEES.NS', label: 'BANKBEES', badge: 'ETF', badgeColor: '#087f5b', category: 'ETF', currency: 'INR', hasD: true, last: '524.80', chg: '2.30', chgPct: '0.44%', up: true },
  { symbol: 'JUNIORBEES.NS', label: 'JUNIORBEES', badge: 'ETF', badgeColor: '#5c940d', category: 'ETF', currency: 'INR', hasD: true, last: '712.50', chg: '-1.90', chgPct: '-0.27%', up: false },
  { symbol: 'MID150BEES.NS', label: 'MID150BEES', badge: 'ETF', badgeColor: '#d9480f', category: 'ETF', currency: 'INR', hasD: true, last: '214.60', chg: '0.85', chgPct: '0.40%', up: true },
  { symbol: 'GOLDBEES.NS', label: 'GOLDBEES', badge: 'GLD', badgeColor: '#e67700', category: 'ETF', currency: 'INR', hasD: true, last: '64.25', chg: '0.32', chgPct: '0.50%', up: true },
  { symbol: 'MF:120716', label: 'UTI Nifty 50', badge: 'NAV', badgeColor: '#6741d9', category: 'NAV', currency: 'INR', hasD: true, last: '178.08', chg: '0.42', chgPct: '0.24%', up: true },
  { symbol: 'MF:120684', label: 'HDFC Nifty 50', badge: 'NAV', badgeColor: '#862e9c', category: 'NAV', currency: 'INR', hasD: true, last: '234.15', chg: '0.55', chgPct: '0.24%', up: true },
  { symbol: 'MF:119063', label: 'HDFC Sensex', badge: 'NAV', badgeColor: '#a61e4d', category: 'NAV', currency: 'INR', hasD: true, last: '752.40', chg: '1.80', chgPct: '0.24%', up: true },
  { symbol: '^GSPC', label: 'S&P 500', badge: 'SPX', badgeColor: '#c92a2a', category: 'INDEX', region: 'US', currency: 'USD', hasD: true, last: '5,942.5', chg: '31.20', chgPct: '0.53%', up: true },
  { symbol: '^IXIC', label: 'NASDAQ', badge: 'NDQ', badgeColor: '#1971c2', category: 'INDEX', region: 'US', currency: 'USD', hasD: true, last: '19,480.2', chg: '142.60', chgPct: '0.74%', up: true },
  { symbol: '^DJI', label: 'Dow Jones', badge: 'DJI', badgeColor: '#1864ab', category: 'INDEX', region: 'US', currency: 'USD', hasD: true, last: '43,620.8', chg: '-84.10', chgPct: '-0.19%', up: false },
  { symbol: '^RUT', label: 'Russell 2000', badge: 'RUT', badgeColor: '#5f3dc4', category: 'INDEX', region: 'US', currency: 'USD', hasD: true, last: '2,265.4', chg: '14.80', chgPct: '0.66%', up: true },
  { symbol: 'SPY', label: 'S&P 500 ETF', badge: 'SPY', badgeColor: '#e03131', category: 'ETF', region: 'US', currency: 'USD', hasD: true, last: '592.40', chg: '3.15', chgPct: '0.53%', up: true },
  { symbol: 'BTCUSDT', label: 'BTC', badge: 'BTC', badgeColor: '#f08c00', category: 'CRYPTO', currency: 'USD', last: '96,420.0', chg: '812.30', chgPct: '0.85%', up: true },
  { symbol: 'ETHUSDT', label: 'ETH', badge: 'ETH', badgeColor: '#4c6ef5', category: 'CRYPTO', currency: 'USD', last: '3,480.00', chg: '42.10', chgPct: '1.22%', up: true },
  { symbol: 'BNBUSDT', label: 'BNB', badge: 'BNB', badgeColor: '#f3c922', category: 'CRYPTO', currency: 'USD', last: '596.80', chg: '4.85', chgPct: '0.82%', up: true },
  { symbol: 'SOLUSDT', label: 'SOL', badge: 'SOL', badgeColor: '#7048e8', category: 'CRYPTO', currency: 'USD', last: '188.40', chg: '-2.15', chgPct: '-1.13%', up: false },
  { symbol: 'XRPUSDT', label: 'XRP', badge: 'XRP', badgeColor: '#23292f', category: 'CRYPTO', currency: 'USD', last: '2.18', chg: '0.05', chgPct: '2.35%', up: true },
  { symbol: 'ADAUSDT', label: 'ADA', badge: 'ADA', badgeColor: '#0033ad', category: 'CRYPTO', currency: 'USD', last: '0.89', chg: '0.02', chgPct: '2.30%', up: true },
  { symbol: 'DOGEUSDT', label: 'DOGE', badge: 'DOGE', badgeColor: '#c2a633', category: 'CRYPTO', currency: 'USD', last: '0.32', chg: '0.01', chgPct: '3.23%', up: true },
  { symbol: 'DOTUSDT', label: 'DOT', badge: 'DOT', badgeColor: '#e6007a', category: 'CRYPTO', currency: 'USD', last: '6.85', chg: '0.12', chgPct: '1.78%', up: true },
  { symbol: 'MATICUSDT', label: 'MATIC', badge: 'POL', badgeColor: '#8247e5', category: 'CRYPTO', currency: 'USD', last: '0.52', chg: '0.01', chgPct: '1.96%', up: true },
  { symbol: 'LINKUSDT', label: 'LINK', badge: 'LINK', badgeColor: '#2a5ada', category: 'CRYPTO', currency: 'USD', last: '14.25', chg: '0.35', chgPct: '2.51%', up: true },
  { symbol: 'AVAXUSDT', label: 'AVAX', badge: 'AVAX', badgeColor: '#e84142', category: 'CRYPTO', currency: 'USD', last: '35.80', chg: '0.72', chgPct: '2.05%', up: true },
  { symbol: 'UNIUSDT', label: 'UNI', badge: 'UNI', badgeColor: '#ff007a', category: 'CRYPTO', currency: 'USD', last: '9.45', chg: '0.18', chgPct: '1.94%', up: true },
  { symbol: 'LTCUSDT', label: 'LTC', badge: 'LTC', badgeColor: '#345d9d', category: 'CRYPTO', currency: 'USD', last: '84.20', chg: '1.65', chgPct: '2.00%', up: true },
  { symbol: 'ATOMUSDT', label: 'ATOM', badge: 'ATOM', badgeColor: '#2e3148', category: 'CRYPTO', currency: 'USD', last: '8.95', chg: '0.15', chgPct: '1.70%', up: true },
  { symbol: 'NEARUSDT', label: 'NEAR', badge: 'NEAR', badgeColor: '#00c08b', category: 'CRYPTO', currency: 'USD', last: '5.12', chg: '0.08', chgPct: '1.59%', up: true },
  { symbol: 'APTUSDT', label: 'APT', badge: 'APT', badgeColor: '#46c1f2', category: 'CRYPTO', currency: 'USD', last: '8.75', chg: '0.14', chgPct: '1.63%', up: true },
  { symbol: 'OPUSDT', label: 'OP', badge: 'OP', badgeColor: '#ff0420', category: 'CRYPTO', currency: 'USD', last: '2.18', chg: '0.04', chgPct: '1.87%', up: true },
  { symbol: 'ARBUSDT', label: 'ARB', badge: 'ARB', badgeColor: '#28a0f0', category: 'CRYPTO', currency: 'USD', last: '0.98', chg: '0.02', chgPct: '2.08%', up: true },
  { symbol: 'SUIUSDT', label: 'SUI', badge: 'SUI', badgeColor: '#6fbcf0', category: 'CRYPTO', currency: 'USD', last: '3.65', chg: '0.07', chgPct: '1.96%', up: true },
  { symbol: 'PEPEUSDT', label: 'PEPE', badge: 'PEPE', badgeColor: '#4cad45', category: 'CRYPTO', currency: 'USD', last: '0.0000125', chg: '0.0000003', chgPct: '2.46%', up: true },
  { symbol: 'SHIBUSDT', label: 'SHIB', badge: 'SHIB', badgeColor: '#ff0000', category: 'CRYPTO', currency: 'USD', last: '0.0000245', chg: '0.0000006', chgPct: '2.51%', up: true },
];

const DARK_STYLES: Record<string, any> = {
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

const LIGHT_STYLES: Record<string, any> = {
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

function formatCompact(n: number): string {
  if (!Number.isFinite(n)) return '—';
  if (Math.abs(n) >= 1e9) return `${(n / 1e9).toFixed(2)} B`;
  if (Math.abs(n) >= 1e6) return `${(n / 1e6).toFixed(2)} M`;
  if (Math.abs(n) >= 1e3) return n.toLocaleString(undefined, { maximumFractionDigits: 2 });
  return n.toFixed(2);
}

export default function Chart({
  symbol,
  interval,
  onSymbolChange,
  onIntervalChange,
}: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const chartRef = useRef<KChart | null>(null);
  const dataRef = useRef<Candle[]>([]);

  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [activeTool, setActiveTool] = useState<string>('crosshair');
  const [magnet, setMagnet] = useState(false);
  const [locked, setLocked] = useState(false);
  const [activeIndicators, setActiveIndicators] = useState<string[]>(['MA', 'VOL', 'RSI']);
  const [showIndicatorMenu, setShowIndicatorMenu] = useState(false);
  const [legendCandle, setLegendCandle] = useState<Candle | null>(null);
  const [watchlistOpen, setWatchlistOpen] = useState(true);
  const [toolsDrawerOpen, setToolsDrawerOpen] = useState(false);
  const [activeRange, setActiveRange] = useState('1D');
  const [clock, setClock] = useState('');
  const [chartType, setChartType] = useState<'candle_solid' | 'candle_up_stroke' | 'line'>('candle_solid');
  const [rightTab, setRightTab] = useState<'watchlist' | 'alerts' | 'layers' | 'news' | 'calendar' | 'chat'>('watchlist');
  const [toolbarPosition, setToolbarPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [isChartDragging, setIsChartDragging] = useState(false);
  const [watchFilter, setWatchFilter] = useState<WatchFilter>('ALL');
  const [marketMeta, setMarketMeta] = useState<CandleMeta>(() => inferMarketMeta(symbol));
  const toolbarRef = useRef<HTMLDivElement>(null);
  const indicatorPanesRef = useRef<Record<string, string>>({});

  /* Center toolbar initially */
  useEffect(() => {
    const centerToolbar = () => {
      if (toolbarRef.current) {
        const parent = toolbarRef.current.parentElement;
        if (parent) {
          const toolbarWidth = toolbarRef.current.offsetWidth;
          const parentWidth = parent.offsetWidth;
          setToolbarPosition({
            x: (parentWidth - toolbarWidth) / 2,
            y: 8,
          });
        }
      }
    };
    centerToolbar();
    window.addEventListener('resize', centerToolbar);
    return () => window.removeEventListener('resize', centerToolbar);
  }, []);

  /* Normalize interval for klinecharts / API */
  const isNavSymbol = useMemo(
    () => inferMarketMeta(symbol).kind === 'NAV',
    [symbol],
  );
  const isUsSymbol = useMemo(() => isUsIndexSymbol(symbol), [symbol]);

  const normalizedInterval = useMemo(() => {
    const map: Record<string, string> = {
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
    const mapped = map[interval] ?? interval;
    if (isNavSymbol && INTRADAY_INTERVALS.has(mapped)) {
      return '1d';
    }
    return mapped;
  }, [interval, isNavSymbol]);

  useEffect(() => {
    if (isNavSymbol && INTRADAY_INTERVALS.has(interval)) {
      onIntervalChange?.('1d');
    }
  }, [isNavSymbol, interval, onIntervalChange]);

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
    if (!container) return;

    const chart = init(container);
    if (!chart) return;
    chartRef.current = chart;

    try {
      (chart as any).setOptions?.({
        scroll: {
          enabled: true,
          bar: { visible: true },
        },
        zoom: {
          enabled: true,
          pinching: true,
          wheel: true,
        },
      });
    } catch {
      /* ignore if options not supported */
    }

    const baseStyles = theme === 'dark' ? DARK_STYLES : LIGHT_STYLES;
    chart.setStyles({
      ...baseStyles,
      candle: {
        ...baseStyles.candle,
        type: chartType,
      },
    });

    indicatorPanesRef.current = {};
    try {
      chart.createIndicator('MA', true, { id: 'candle_pane' });
      indicatorPanesRef.current['MA'] = 'candle_pane';
    } catch {
      /* ignore */
    }
    try {
      const volPane = chart.createIndicator('VOL');
      if (volPane) indicatorPanesRef.current['VOL'] = volPane;
    } catch {
      /* ignore */
    }
    try {
      const rsiPane = chart.createIndicator('RSI');
      if (rsiPane) indicatorPanesRef.current['RSI'] = rsiPane;
    } catch {
      /* ignore */
    }
    setActiveIndicators(['MA', 'VOL', 'RSI']);

    let unsubscribe: (() => void) | undefined;
    let cancelled = false;

    fetchCandlesWithMeta(symbol, normalizedInterval)
      .then(({ candles: data, meta }) => {
        if (cancelled) return;
        setMarketMeta(meta);
        if (!Array.isArray(data) || data.length === 0) return;
        dataRef.current = data;
        setLegendCandle(data[data.length - 1]);
        chart.applyNewData(data);

        unsubscribe = subscribeCandles(symbol, normalizedInterval, (c) => {
          const list = dataRef.current;
          if (list.length && list[list.length - 1].timestamp === c.timestamp) {
            list[list.length - 1] = c;
          } else {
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
      } catch {
        /* ignore */
      }
    });
    ro.observe(container);

    let onCrosshair: ((data: any) => void) | undefined;
    try {
      onCrosshair = (payload: any) => {
        if (payload?.kLineData) {
          setLegendCandle(payload.kLineData);
        } else {
          const list = dataRef.current;
          if (list.length) setLegendCandle(list[list.length - 1]);
        }
      };
      (chart as any).subscribeAction?.('onCrosshairChange', onCrosshair);
    } catch {
      /* safe fallback */
    }

    return () => {
      cancelled = true;
      ro.disconnect();
      unsubscribe?.();
      if (onCrosshair) {
        try {
          (chart as any).unsubscribeAction?.('onCrosshairChange', onCrosshair);
        } catch {
          /* ignore */
        }
      }
      indicatorPanesRef.current = {};
      dispose(container);
      chartRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [symbol, normalizedInterval]);

  /* Theme & chart type update */
  useEffect(() => {
    const baseStyles = theme === 'dark' ? DARK_STYLES : LIGHT_STYLES;
    chartRef.current?.setStyles({
      ...baseStyles,
      candle: {
        ...baseStyles.candle,
        type: chartType,
      },
    });
  }, [theme, chartType]);

  /* Chart drag cursor */
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleMouseDown = () => setIsChartDragging(true);
    const handleMouseUp = () => setIsChartDragging(false);
    const handleMouseLeave = () => setIsChartDragging(false);

    container.addEventListener('mousedown', handleMouseDown);
    container.addEventListener('mouseup', handleMouseUp);
    container.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      container.removeEventListener('mousedown', handleMouseDown);
      container.removeEventListener('mouseup', handleMouseUp);
      container.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  /* Drawing tool activation */
  const selectTool = useCallback(
    (toolName: string) => {
      setActiveTool(toolName);
      if (toolName === 'crosshair' || toolName === 'pan') return;
      const chart = chartRef.current;
      if (!chart) return;
      try {
        chart.createOverlay({
          name: toolName,
          lock: locked,
        } as any);
      } catch {
        try {
          (chart as any).createOverlay(toolName);
        } catch {
          /* ignore unsupported overlay */
        }
      }
      if (window.innerWidth <= 900) setToolsDrawerOpen(false);
    },
    [locked],
  );

  const clearDrawings = useCallback(() => {
    chartRef.current?.removeOverlay();
    setActiveTool('crosshair');
  }, []);

  /* Indicator toggle */
  const toggleIndicator = useCallback(
    (name: string) => {
      const chart = chartRef.current;
      if (!chart) return;

      const isActive = activeIndicators.includes(name);

      if (isActive) {
        const paneId = indicatorPanesRef.current[name];
        let removed = false;

        if (paneId) {
          try {
            (chart as any).removeIndicator?.(paneId, name);
            removed = true;
          } catch {
            /* ignore */
          }
        }

        if (!removed) {
          try {
            const panes = (chart as any).getPanes?.() ?? [];
            if (Array.isArray(panes)) {
              panes.forEach((pane: any) => {
                try {
                  (chart as any).removeIndicator?.(pane.id, name);
                  removed = true;
                } catch {
                  /* ignore */
                }
              });
            }
          } catch {
            /* ignore */
          }
        }

        if (!removed) {
          try {
            (chart as any).removeIndicator?.(name);
            removed = true;
          } catch {
            /* ignore */
          }
        }

        delete indicatorPanesRef.current[name];
        setActiveIndicators((prev) => prev.filter((i) => i !== name));
      } else {
        try {
          const paneId = chart.createIndicator(name);
          if (paneId) {
            indicatorPanesRef.current[name] = paneId;
          }
          setActiveIndicators((prev) => [...prev, name]);
        } catch (e) {
          console.error('Failed to create indicator:', name, e);
        }
      }
    },
    [activeIndicators],
  );

  /* Screenshot export */
  const handleScreenshot = useCallback(() => {
    const chart = chartRef.current as any;
    try {
      const url = chart?.getDataURL?.();
      if (!url) return;
      const a = document.createElement('a');
      a.href = url;
      a.download = `${symbol}-${interval}.png`;
      a.click();
    } catch {
      /* ignore */
    }
  }, [symbol, interval]);

  /* Toolbar drag handlers */
  const handleToolbarMouseDown = useCallback(
    (e: React.MouseEvent) => {
      e.preventDefault();
      e.stopPropagation();
      setIsDragging(true);
      setDragOffset({
        x: e.clientX - toolbarPosition.x,
        y: e.clientY - toolbarPosition.y,
      });
    },
    [toolbarPosition],
  );

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging) return;
      setToolbarPosition({
        x: e.clientX - dragOffset.x,
        y: e.clientY - dragOffset.y,
      });
    };

    const handleMouseUp = () => {
      setIsDragging(false);
    };

    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, dragOffset]);

  /* Legend calculations */
  const legend = legendCandle ?? dataRef.current[dataRef.current.length - 1] ?? null;
  const legendDiff = legend ? legend.close - legend.open : 0;
  const legendPct = legend && legend.open ? (legendDiff / legend.open) * 100 : 0;
  const legendUp = legendDiff >= 0;

  const activeWatch = useMemo(
    () => WATCHLIST.find((w) => w.symbol === symbol) ?? WATCHLIST[0],
    [symbol],
  );

  const filteredWatchlist = useMemo(() => {
    if (watchFilter === 'INDIA') {
      return WATCHLIST.filter((w) => w.category !== 'CRYPTO' && w.region !== 'US');
    }
    if (watchFilter === 'US') {
      return WATCHLIST.filter((w) => w.region === 'US');
    }
    if (watchFilter === 'CRYPTO') {
      return WATCHLIST.filter((w) => w.category === 'CRYPTO');
    }
    return WATCHLIST;
  }, [watchFilter]);

  const activeKind = marketMeta.kind ?? activeWatch.category;
  const activeCurrency = marketMeta.currency ?? activeWatch.currency;
  const activeSourceTag = isUsSymbol
    ? activeKind === 'ETF'
      ? 'US · ETF'
      : 'US · INDEX'
    : formatSourceTag(activeKind);

  return (
    <div className={`tv-shell ${theme}`}>
      <header className="tv-topbar">
        <div className="tv-topbar-left">
          <button
            className="tv-mobile-btn mobile-only"
            onClick={() => setToolsDrawerOpen((v) => !v)}
            title="Drawing tools"
          >
            <Menu size={16} strokeWidth={1.75} />
          </button>

          <button
            className="tv-symbol-pill"
            onClick={() => {
              const list = filteredWatchlist.length > 0 ? filteredWatchlist : WATCHLIST;
              const idx = list.findIndex((w) => w.symbol === symbol);
              const next = list[(idx + 1) % list.length];
              onSymbolChange?.(next.symbol);
            }}
            title="Switch symbol"
          >
            <span className="tv-symbol-dot">
              <SymbolMark symbol={symbol} size={12} />
            </span>
            <span>{activeWatch.label}</span>
          </button>

          <button className="tv-icon-btn" title="Chart layout">
            <LayoutGrid size={16} strokeWidth={1.75} />
          </button>
          <button className="tv-icon-btn hide-sm" title="Add symbol">
            <Plus size={16} strokeWidth={1.75} />
          </button>

          <div className="tv-intervals" role="group" aria-label="Timeframe">
            {TOP_INTERVALS.map((iv) => {
              const mappedIv = iv === 'D' ? '1d' : iv === 'W' ? '1w' : iv;
              const isDisabled = isNavSymbol && INTRADAY_INTERVALS.has(mappedIv);
              const isActive =
                iv === normalizedInterval ||
                (iv === 'D' && normalizedInterval === '1d') ||
                (iv === 'W' && normalizedInterval === '1w');
              return (
                <button
                  key={iv}
                  disabled={isDisabled}
                  title={isDisabled ? 'Daily/Weekly only for NAV funds' : iv}
                  className={`tv-interval-btn ${isActive ? 'active' : ''} ${isDisabled ? 'disabled' : ''}`}
                  onClick={() => {
                    if (!isDisabled) onIntervalChange?.(mappedIv);
                  }}
                >
                  {iv}
                </button>
              );
            })}
          </div>

          <div className="tv-topbar-icons hide-sm">
            <button
              className="tv-icon-btn"
              title="Candles / Line"
              onClick={() =>
                setChartType((t) =>
                  t === 'candle_solid'
                    ? 'candle_up_stroke'
                    : t === 'candle_up_stroke'
                      ? 'line'
                      : 'candle_solid',
                )
              }
            >
              {chartType === 'line' ? (
                <ChartSpline size={16} strokeWidth={1.75} />
              ) : (
                <ChartCandlestick size={16} strokeWidth={1.75} />
              )}
            </button>

            <button
              className="tv-icon-btn"
              title="Indicators"
              onClick={() => setShowIndicatorMenu((v) => !v)}
            >
              <SquareFunction size={16} strokeWidth={1.75} />
            </button>

            <button className="tv-icon-btn" title="Replay">
              <AlarmClock size={16} strokeWidth={1.75} />
            </button>
            <button className="tv-icon-btn" title="Undo">
              <Undo2 size={16} strokeWidth={1.75} />
            </button>
            <button className="tv-icon-btn" title="Redo">
              <Redo2 size={16} strokeWidth={1.75} />
            </button>
          </div>
        </div>

        <div className="tv-topbar-right">
          <button className="tv-layout-btn hide-sm" title="Layout">
            <LayoutGrid size={14} strokeWidth={1.75} />
            Unnamed
            <ChevronDown size={14} strokeWidth={1.75} />
          </button>
          <button className="tv-icon-btn" title="Screenshot" onClick={handleScreenshot}>
            <Camera size={16} strokeWidth={1.75} />
          </button>
          <button
            className="tv-icon-btn hide-sm"
            title="Theme"
            onClick={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
          >
            {theme === 'dark' ? (
              <Sun size={16} strokeWidth={1.75} />
            ) : (
              <Moon size={16} strokeWidth={1.75} />
            )}
          </button>
          <button className="tv-icon-btn" title="Alert">
            <Bell size={16} strokeWidth={1.75} />
          </button>
          <button className="tv-trade-btn">Trade</button>
          <button className="tv-upgrade-btn">Upgrade</button>
        </div>
      </header>

      {showIndicatorMenu && (
        <div className="tv-indicator-popover">
          <div className="tv-popover-title">Indicators</div>
          <div className="tv-indicator-grid">
            {INDICATORS.map((name) => {
              const isActive = activeIndicators.includes(name);
              return (
                <button
                  key={name}
                  className={`tv-ind-chip ${isActive ? 'active' : ''}`}
                  onClick={() => toggleIndicator(name)}
                  title={isActive ? `Remove ${name}` : `Add ${name}`}
                >
                  {isActive ? <X size={12} strokeWidth={2} /> : <Plus size={12} strokeWidth={2} />}
                  <span>{name}</span>
                </button>
              );
            })}
          </div>
          <div className="tv-popover-footer">
            <button
              className="tv-popover-clear"
              onClick={() => {
                const indicatorsToRemove = [...activeIndicators];
                indicatorsToRemove.forEach((ind) => toggleIndicator(ind));
              }}
              disabled={activeIndicators.length === 0}
            >
              Clear All
            </button>
            <button
              className="tv-popover-close"
              onClick={() => setShowIndicatorMenu(false)}
            >
              Done
            </button>
          </div>
        </div>
      )}

      <div className="tv-workspace">
        <aside className={`tv-left-rail ${toolsDrawerOpen ? 'open' : ''}`}>
          {LEFT_RAIL_TOOLS.map((tool) => (
            <button
              key={tool.id}
              className={`tv-rail-btn ${activeTool === tool.id ? 'active' : ''}`}
              title={tool.label}
              onClick={() => selectTool(tool.id)}
            >
              <Glyph icon={tool.icon} size={16} />
            </button>
          ))}

          <div className="tv-rail-divider" />

          <button
            className={`tv-rail-btn ${magnet ? 'active' : ''}`}
            title="Magnet Mode"
            onClick={() => setMagnet((m) => !m)}
          >
            <Magnet size={16} strokeWidth={1.75} />
          </button>
          <button
            className={`tv-rail-btn ${locked ? 'active' : ''}`}
            title="Lock Drawings"
            onClick={() => setLocked((l) => !l)}
          >
            {locked ? (
              <Lock size={16} strokeWidth={1.75} />
            ) : (
              <LockOpen size={16} strokeWidth={1.75} />
            )}
          </button>
          <button
            className="tv-rail-btn danger"
            title="Remove Drawings"
            onClick={clearDrawings}
          >
            <Trash size={16} strokeWidth={1.75} />
          </button>
        </aside>

        <main className="tv-chart-column">
          <div
            ref={toolbarRef}
            className="tv-floating-bar"
            style={{
              transform: `translate(${toolbarPosition.x}px, ${toolbarPosition.y}px)`,
            }}
          >
            <div
              className="tv-drag-handle"
              style={{ cursor: isDragging ? 'grabbing' : 'grab' }}
              onMouseDown={handleToolbarMouseDown}
              title="Drag toolbar to move"
            >
              <GripVertical size={16} strokeWidth={1.5} />
            </div>
            {FLOATING_TOOLS.map((t) => (
              <button
                key={t.name}
                className={`tv-float-btn ${activeTool === t.name ? 'active' : ''}`}
                title={t.label}
                onClick={(e) => {
                  e.stopPropagation();
                  selectTool(t.name);
                }}
              >
                <Glyph icon={t.icon} size={15} />
              </button>
            ))}
            <button
              className="tv-float-btn danger"
              title="Clear drawings"
              onClick={(e) => {
                e.stopPropagation();
                clearDrawings();
              }}
            >
              <X size={15} strokeWidth={1.75} />
            </button>
          </div>

          <div className="tv-chart-overlay-top">
            <div className="tv-chart-title-row">
              <span className="tv-asset-icon">
                <SymbolMark symbol={symbol} size={11} />
              </span>
              <span className="tv-chart-title">
                {activeWatch.label} ({symbol}) · {normalizedInterval.toUpperCase()} · {activeCurrency}
              </span>
              <span className="tv-market-tag">{activeSourceTag}</span>
              <span className={`tv-live-dot ${marketMeta.delayed ? 'delayed' : ''}`} />
              <span className="tv-indicative-pill">
                {activeKind === 'NAV'
                  ? 'EOD · NAV (Daily/Weekly)'
                  : isUsSymbol
                    ? 'Delayed · US'
                    : marketMeta.delayed
                      ? 'Delayed · IST'
                      : 'Live'}
              </span>
            </div>

            {legend && (
              <div className="tv-ohlc-row">
                <span>O<span className={legendUp ? 'up' : 'down'}>{formatCompact(legend.open)}</span></span>
                <span>H<span className={legendUp ? 'up' : 'down'}>{formatCompact(legend.high)}</span></span>
                <span>L<span className={legendUp ? 'up' : 'down'}>{formatCompact(legend.low)}</span></span>
                <span>C<span className={legendUp ? 'up' : 'down'}>{formatCompact(legend.close)}</span></span>
                <span className={legendUp ? 'up' : 'down'}>
                  {legendDiff >= 0 ? '+' : ''}
                  {formatCompact(legendDiff)} ({legendPct >= 0 ? '+' : ''}
                  {legendPct.toFixed(2)}%)
                </span>
              </div>
            )}

            {legend && (
              <div className="tv-quote-row">
                <div className="tv-quote-box sell">
                  <span>{formatCompact(legend.close * 0.999)}</span>
                  <small>SELL</small>
                </div>
                <div className="tv-quote-box buy">
                  <span>{formatCompact(legend.close * 1.001)}</span>
                  <small>BUY</small>
                </div>
              </div>
            )}
          </div>

          <div
            ref={containerRef}
            className="tv-chart-canvas"
            style={{
              cursor: isChartDragging ? 'grabbing' : 'grab',
            }}
          />

          <div className="tv-watermark">
            TradeWatch<span>{symbol}</span>
          </div>

          <div className="tv-bottom-bar">
            <div className="tv-range-pills">
              {BOTTOM_RANGES.map((r) => (
                <button
                  key={r}
                  className={`tv-range-btn ${activeRange === r ? 'active' : ''}`}
                  onClick={() => setActiveRange(r)}
                >
                  {r}
                </button>
              ))}
            </div>
            <div className="tv-clock">{clock}</div>
          </div>
        </main>

        <aside className={`tv-right-sidebar ${watchlistOpen ? '' : 'collapsed'}`}>
          <div className="tv-watchlist-header">
            <div className="tv-watchlist-title">
              Watchlist
              <ChevronDown size={14} strokeWidth={1.75} />
            </div>
            <div className="tv-watchlist-actions">
              <button className="tv-icon-btn" title="Add symbol">
                <Plus size={14} strokeWidth={1.75} />
              </button>
              <button
                className="tv-icon-btn"
                title="Collapse sidebar"
                onClick={() => setWatchlistOpen(false)}
              >
                <PanelRightClose size={14} strokeWidth={1.75} />
              </button>
            </div>
          </div>

          <div className="tv-watchlist-filters" role="tablist" aria-label="Market filter">
            {(
              [
                { id: 'ALL', label: 'All' },
                { id: 'INDIA', label: 'India' },
                { id: 'US', label: 'US Indices' },
                { id: 'CRYPTO', label: 'Crypto' },
              ] as const
            ).map((f) => (
              <button
                key={f.id}
                role="tab"
                aria-selected={watchFilter === f.id}
                className={`tv-watch-filter-btn ${watchFilter === f.id ? 'active' : ''}`}
                onClick={() => setWatchFilter(f.id)}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="tv-watchlist-table-head">
            <span>Symbol</span>
            <span>Last</span>
            <span>Chg</span>
            <span>Chg%</span>
          </div>

          <div className="tv-watchlist-rows">
            {filteredWatchlist.map((item) => (
              <button
                key={item.symbol}
                className={`tv-watch-row ${item.symbol === symbol ? 'active' : ''}`}
                onClick={() => onSymbolChange?.(item.symbol)}
              >
                <span className="tv-watch-symbol">
                  <span
                    className="tv-badge"
                    style={{ background: item.badgeColor }}
                  >
                    {item.badge.slice(0, 3)}
                  </span>
                  <span className="tv-watch-name">
                    {item.label}
                    <span className="tv-watch-kind">{formatSourceTag(item.category)}</span>
                  </span>
                </span>
                <span className="tv-num">{item.last}</span>
                <span className={`tv-num ${item.up ? 'up' : 'down'}`}>{item.chg}</span>
                <span className={`tv-num ${item.up ? 'up' : 'down'}`}>{item.chgPct}</span>
              </button>
            ))}
          </div>

          <div className="tv-symbol-card">
            <div className="tv-symbol-card-head">
              <div className="tv-symbol-card-id">
                <div
                  className="tv-eth-avatar"
                  style={{ background: activeWatch.badgeColor }}
                >
                  <SymbolMark symbol={activeWatch.symbol} size={14} />
                </div>
                <div>
                  <div className="tv-symbol-card-name">{activeWatch.label}</div>
                  <div className="tv-symbol-card-sub">
                    {activeWatch.symbol} · {marketMeta.source}
                  </div>
                </div>
              </div>
              <div className="tv-symbol-card-icons">
                <span title="Alerts">
                  <Bell size={14} strokeWidth={1.75} />
                </span>
                <span title="News">
                  <Newspaper size={14} strokeWidth={1.75} />
                </span>
              </div>
            </div>

            <div className="tv-symbol-tags">
              <span className={`tv-tag ${marketMeta.delayed ? 'delayed' : 'open'}`}>
                <i />
                {activeKind === 'NAV'
                  ? 'EOD NAV'
                  : isUsSymbol
                    ? 'Delayed / US'
                    : marketMeta.delayed
                      ? 'Delayed / IST'
                      : 'Market open'}
              </span>
              <span className="tv-tag">{activeSourceTag}</span>
            </div>

            <div className="tv-symbol-big-price">
              {legend ? formatCompact(legend.close) : activeWatch.last}{' '}
              <small>{activeCurrency}</small>
            </div>
            <div className={`tv-symbol-change ${legendUp ? 'up' : 'down'}`}>
              {legend
                ? `${legendDiff >= 0 ? '+' : ''}${formatCompact(legendDiff)} (${legendPct >= 0 ? '+' : ''}${legendPct.toFixed(2)}%)`
                : `${activeWatch.chg} (${activeWatch.chgPct})`}
            </div>

            <div className="tv-day-range-label">Day&apos;s Range</div>
            <div className="tv-day-range-values">
              <span>{legend ? formatCompact(legend.low) : '—'}</span>
              <span>{legend ? formatCompact(legend.high) : '—'}</span>
            </div>
            <div className="tv-day-range-bar">
              <div
                className="tv-day-range-fill"
                style={{
                  width:
                    legend && legend.high > legend.low
                      ? `${Math.min(100, Math.max(0, ((legend.close - legend.low) / (legend.high - legend.low)) * 100))}%`
                      : '50%',
                }}
              />
            </div>
          </div>
        </aside>

        <aside className="tv-utility-rail">
          {[
            { id: 'watchlist' as const, label: 'Watchlist', icon: List },
            { id: 'alerts' as const, label: 'Alerts', icon: Bell },
            { id: 'layers' as const, label: 'Object Tree', icon: Layers },
            { id: 'news' as const, label: 'News', icon: Newspaper },
            { id: 'calendar' as const, label: 'Calendar', icon: Calendar },
            { id: 'chat' as const, label: 'Chat', icon: MessageCircle },
          ].map((tab) => (
            <button
              key={tab.id}
              className={`tv-utility-btn ${rightTab === tab.id && watchlistOpen ? 'active' : ''}`}
              title={tab.label}
              onClick={() => {
                if (rightTab === tab.id) {
                  setWatchlistOpen((v) => !v);
                } else {
                  setRightTab(tab.id);
                  setWatchlistOpen(true);
                }
              }}
            >
              <Glyph icon={tab.icon} size={16} />
            </button>
          ))}
        </aside>
      </div>
    </div>
  );
}