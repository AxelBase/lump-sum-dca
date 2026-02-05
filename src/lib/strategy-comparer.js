// src/lib/strategy-comparer.js
import {
  addDays,
  addMonths,
  differenceInDays,
  parseISO,
  startOfDay,
  formatISO
} from 'date-fns';

/* =========================
   FETCH HISTORICAL PRICES
========================= */
export async function fetchHistoricalPrices(cryptoId, startDate, endDate) {
  const start = parseISO(startDate);
  const end = parseISO(endDate);

  if (end < start) throw new Error('End date is before start date');

  const symbolMap = {
    bitcoin: 'BTC',
    ethereum: 'ETH',
    solana: 'SOL'
  };

  const fsym = symbolMap[cryptoId] ?? cryptoId.toUpperCase();
  const toTs = Math.floor(end.getTime() / 1000);
  const days = Math.min(differenceInDays(end, start) + 1, 2000);

  const url = `https://min-api.cryptocompare.com/data/v2/histoday?fsym=${fsym}&tsym=USD&limit=${days}&toTs=${toTs}`;
  console.log('[fetchHistoricalPrices]', url);

  const res = await fetch(url);
  if (!res.ok) throw new Error('Failed to fetch price history');

  const json = await res.json();
  const rows = json?.Data?.Data ?? [];

  const priceMap = {};
  for (const r of rows) {
    if (r.close > 0) {
      const d = formatISO(new Date(r.time * 1000), { representation: 'date' });
      priceMap[d] = r.close;
    }
  }

  if (!Object.keys(priceMap).length) {
    throw new Error('No price data returned');
  }

  return priceMap;
}

/* =========================
   SAFE PRICE RESOLUTION
========================= */
function resolveNearestPrice(targetDateStr, priceMap) {
  const target = parseISO(targetDateStr);

  for (let i = 0; i <= 7; i++) {
    const forward = formatISO(addDays(target, i), { representation: 'date' });
    if (priceMap[forward] !== undefined) return priceMap[forward];

    const backward = formatISO(addDays(target, -i), { representation: 'date' });
    if (priceMap[backward] !== undefined) return priceMap[backward];
  }

  throw new Error(`No nearby price data for ${targetDateStr}`);
}

/* =========================
   LUMP SUM
========================= */
export function calculateLumpSum(amount, startDate, endDate, priceMap) {
  const startPrice = resolveNearestPrice(startDate, priceMap);

  const lastAvailableDate = Object.keys(priceMap).sort().at(-1);
  const effectiveEnd = priceMap[endDate] ? endDate : lastAvailableDate;
  const endPrice = resolveNearestPrice(effectiveEnd, priceMap);

  const coins = amount / startPrice;
  const finalValue = coins * endPrice;
  const growth = ((finalValue - amount) / amount) * 100;

  const dates = Object.keys(priceMap).sort();
  const values = dates.map(d => coins * priceMap[d]);

  return { finalValue, growth, chartData: { dates, values } };
}

/* =========================
   DCA
========================= */
export function calculateDCA(amount, startDate, endDate, interval, priceMap) {
  const start = startOfDay(parseISO(startDate));
  const end = parseISO(endDate);

  const step =
    interval === 'daily' ? 1 :
    interval === 'weekly' ? 7 : 30;

  const totalDays = differenceInDays(end, start) + 1;
  const periods = Math.max(1, Math.ceil(totalDays / step));
  const perBuy = amount / periods;

  let current = start;
  let coins = 0;
  const buys = [];

  while (current <= end) {
    const d = formatISO(current, { representation: 'date' });
    const price = resolveNearestPrice(d, priceMap);
    const bought = perBuy / price;

    coins += bought;
    buys.push({ date: d, price, bought });

    current = interval === 'monthly'
      ? addMonths(current, 1)
      : addDays(current, step);
  }

  const lastDate = Object.keys(priceMap).sort().at(-1);
  const finalPrice = resolveNearestPrice(lastDate, priceMap);
  const finalValue = coins * finalPrice;
  const growth = ((finalValue - amount) / amount) * 100;

  const dates = Object.keys(priceMap).sort();
  let accCoins = 0;
  let idx = 0;

  const values = dates.map(d => {
    while (idx < buys.length && buys[idx].date <= d) {
      accCoins += buys[idx].bought;
      idx++;
    }
    return accCoins * priceMap[d];
  });

  return { finalValue, growth, chartData: { dates, values }, buys };
}

/* =========================
   COMPARISON
========================= */
export async function compareStrategies(cryptoId, amount, startDate, endDate, interval) {
  const priceMap = await fetchHistoricalPrices(cryptoId, startDate, endDate);

  const lumpSum = calculateLumpSum(amount, startDate, endDate, priceMap);
  const dca = calculateDCA(amount, startDate, endDate, interval, priceMap);

  const diff = dca.growth - lumpSum.growth;

  return {
    cryptoId,
    amount,
    startDate,
    endDate,
    interval,
    lumpSum,
    dca,
    difference: Math.abs(diff),
    winner: diff > 0 ? 'DCA' : diff < 0 ? 'Lump Sum' : 'Tie'
  };
}
