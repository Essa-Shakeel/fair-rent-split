// UI wiring for Fair Rent Split.
import { $, money, num, pct, readForm, onInput, rowEditor, kpis, table, ready } from './ui.js';
import { donutChart } from './chart.js';
import { split } from './calc.js';

const DEFAULTS = [
  { name: 'Priya', income: 68400, sqft: 150, bathBonus: 0 },
  { name: 'Owen', income: 47250, sqft: 120, bathBonus: 10 },
  { name: 'Dani', income: 39000, sqft: 105, bathBonus: 0 },
];

const editor = rowEditor($('#people'), {
  columns: [
    { key: 'name', label: 'Name', type: 'text', placeholder: 'e.g. Priya' },
    { key: 'income', label: 'Income per year', type: 'number', min: 0 },
    { key: 'sqft', label: 'Room sq ft', type: 'number', min: 0 },
    { key: 'bathBonus', label: 'Private bath bonus %', type: 'number', min: 0 },
  ],
  rows: DEFAULTS,
  blank: { name: '', income: 0, sqft: 0, bathBonus: 0 },
  addLabel: '+ Add person',
  onChange: () => render(),
});

function render() {
  const r = split({ ...readForm($('#inputs')), people: editor.get() });
  const n = r.shares.length;
  const amounts = r.shares.map((s) => s.amount);

  kpis($('#kpis'), [
    { label: 'Monthly bill', value: money(r.total), tone: 'main' },
    { label: 'People', value: num(n) },
    { label: 'Largest share', value: n ? money(Math.max(...amounts)) : 'n/a' },
    { label: 'Smallest share', value: n ? money(Math.min(...amounts)) : 'n/a' },
  ]);

  $('#verdict').textContent = n
    ? `The ${n} shares add up to ${money(r.sum)}, the same as the bill, to the cent.`
    : 'Add at least one person to split the bill.';

  if (n) {
    donutChart($('#chart'), { labels: r.shares.map((s) => s.name), data: amounts, y: (v) => money(v) });
  }
  table($('#table'), ['Person', 'Share', 'Per month'],
    r.shares.map((s) => [s.name, pct(s.fraction, 1), money(s.amount)]),
    { num: [1, 2] });
}

onInput($('#inputs'), render);
render(); ready();
