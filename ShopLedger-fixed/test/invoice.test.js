const test = require('node:test');
const assert = require('node:assert/strict');
const invoice = require('../lib/invoice');
const pricing = require('../lib/pricing');

const orders = [
  {
    id: 1001,
    coupon: '',
    items: [
      { name: 'Tea', price: 140, qty: 2, hsn: '0902', gstRate: 18 },
      { name: 'Dal', price: 165, qty: 2, hsn: '0713', gstRate: 5 }
    ],
    expected: { subtotal: 610, discount: 0, tax: 66.9, cgst: 33.45, sgst: 33.45, total: 676.9,
      rows: [{ hsn: '0902', gstPercent: 18, lineTax: 50.4 }, { hsn: '0713', gstPercent: 5, lineTax: 16.5 }] }
  },
  {
    id: 1002,
    coupon: 'SAVE10',
    items: [
      { name: 'Rice', price: 640, qty: 1, hsn: '1006', gstRate: 5 },
      { name: 'Oil', price: 190, qty: 2, hsn: '1512', gstRate: 5 }
    ],
    expected: { subtotal: 1020, discount: 102, tax: 45.9, cgst: 22.95, sgst: 22.95, total: 963.9,
      rows: [{ hsn: '1006', gstPercent: 5, lineTax: 28.8 }, { hsn: '1512', gstPercent: 5, lineTax: 17.1 }] }
  },
  {
    id: 1004,
    coupon: 'SAVE10',
    items: [
      { name: 'Groundnut Oil', price: 1120, qty: 2, hsn: '1508', gstRate: 5 }
    ],
    expected: { subtotal: 2240, discount: 150, tax: 104.5, cgst: 52.25, sgst: 52.25, total: 2194.5,
      rows: [{ hsn: '1508', gstPercent: 5, lineTax: 104.5 }] }
  },
  {
    id: 1008,
    coupon: '',
    items: [
      { name: 'Tea', price: 140, qty: 1, hsn: '0902', gstRate: 18 },
      { name: 'Sherbet', price: 180, qty: 2, hsn: '2106', gstRate: 18 }
    ],
    expected: { subtotal: 500, discount: 0, tax: 90, cgst: 45, sgst: 45, total: 590,
      rows: [{ hsn: '0902', gstPercent: 18, lineTax: 25.2 }, { hsn: '2106', gstPercent: 18, lineTax: 64.8 }] }
  }
];

for (const order of orders) {
  test(`CURRENT BEHAVIOUR: invoice figures for #${order.id}`, () => {
    const actual = invoice.computeInvoiceFigures(order);
    const checkout = pricing.computeTotals(order.items, order.coupon);

    assert.deepEqual({
      subtotal: actual.subtotal,
      discount: actual.discount,
      tax: actual.tax,
      cgst: actual.cgst,
      sgst: actual.sgst,
      total: actual.total,
      rows: actual.rows.map(({ hsn, gstPercent, lineTax }) => ({ hsn, gstPercent, lineTax }))
    }, order.expected);
    assert.equal(checkout.subtotal, order.expected.subtotal);
  });
}

test('invoice figures match checkout totals and per-line GST', () => {
  for (const order of orders) {
    const actual = invoice.computeInvoiceFigures(order);
    const checkout = pricing.computeTotals(order.items, order.coupon);

    assert.deepEqual({
      subtotal: actual.subtotal,
      discount: actual.discount,
      tax: actual.tax,
      cgst: actual.cgst,
      sgst: actual.sgst,
      total: actual.total,
      rows: actual.rows.map(({ hsn, gstPercent, lineTax }) => ({ hsn, gstPercent, lineTax }))
    }, {
      subtotal: checkout.subtotal,
      discount: checkout.discount,
      tax: checkout.tax,
      cgst: checkout.cgst,
      sgst: checkout.sgst,
      total: checkout.total,
      rows: checkout.lines.map(({ hsn, gstPercent, tax }) => ({ hsn, gstPercent, lineTax: tax }))
    }, `order #${order.id}`);
  }
});
