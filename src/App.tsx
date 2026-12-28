// import { useState } from 'react';
// import Chart from './components/Chart';

// export default function App() {
//   const [symbol, setSymbol] = useState('BTCUSDT');
//   const [interval, setInterval] = useState('1m');

//   return (
//     <Chart
//       symbol={symbol}
//       interval={interval}
//       onSymbolChange={setSymbol}
//       onIntervalChange={setInterval}
//     />
//   );
// }


import { useState } from 'react';
import Chart from './components/Chart';

export default function App() {
  const [symbol, setSymbol] = useState('ETHUSDT');
  const [interval, setInterval] = useState('1d');

  return (
    <Chart
      symbol={symbol}
      interval={interval}
      onSymbolChange={setSymbol}
      onIntervalChange={setInterval}
    />
  );
}