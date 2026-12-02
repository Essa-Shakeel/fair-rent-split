// Fair rent split between roommates. No DOM: unit-tested in Node.
import { splitCents, sum, round2 } from './fin.js';

const pos = (x) => Math.max(0, Number(x) || 0);
const unit = (x) => Math.min(1, pos(x));

/** Each person's share as fractions that sum to 1, for one method. */
function fractions(people, method, common, blend) {
  const n = people.length;
  const equal = people.map(() => 1 / n);

  const income = people.map((p) => pos(p.income));
  const incomeTotal = sum(income);
  const byIncome = incomeTotal > 0 ? income.map((x) => x / incomeTotal) : equal;

  // Private bath bonus adds a percentage to the room's weight. Common area is shared equally.
  const rooms = people.map((p) => pos(p.sqft) * (1 + pos(p.bathBonus) / 100));
  const roomTotal = sum(rooms);
  const byRoom = roomTotal > 0
    ? rooms.map((x) => (1 - common) * (x / roomTotal) + common / n)
    : equal;

  if (method === 'income') return byIncome;
  if (method === 'room') return byRoom;
  if (method === 'blend') return byIncome.map((x, i) => blend * x + (1 - blend) * byRoom[i]);
  return equal;
}

/**
 * Split rent and utilities between people.
 * Keys: rent, utilities (monthly), method ('equal' | 'income' | 'room' | 'blend'), commonPct (share of the bill
 * for common areas, split equally), blend (0 to 100: weight on income in the blend), people [{name, income,
 * sqft, bathBonus %}]. Shares are rounded to cents by largest remainder, so they always add up to the bill.
 */
export function split(d = {}) {
  const people = Array.isArray(d.people) ? d.people : [];
  const total = round2(pos(d.rent) + pos(d.utilities));
  const w = fractions(people, d.method, unit(pos(d.commonPct) / 100), unit(pos(d.blend) / 100));
  const cents = splitCents(total, w);
  return {
    total,
    sum: round2(sum(cents)),
    shares: people.map((p, i) => ({ name: (p.name || '').trim() || 'Unnamed', amount: cents[i], fraction: w[i] })),
  };
}
