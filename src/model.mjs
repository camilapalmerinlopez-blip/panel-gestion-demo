// Demo de gestión comercial; valores ficticios, importes en centavos.
export const initial = () => ({
  products: [
    { id: 'p1', name: 'Producto A', price: 6500, cost: 2100, stock: 18, min: 5 },
    { id: 'p2', name: 'Producto B', price: 8200, cost: 3400, stock: 4, min: 5 },
    { id: 'p3', name: 'Producto C', price: 4900, cost: 1900, stock: 12, min: 4 }
  ],
  orders: [
    { id: 'd1', product: 'p1', name: 'Producto A', qty: 2, price: 6500, cost: 2100, rate: 15 },
    { id: 'd2', product: 'p3', name: 'Producto C', qty: 1, price: 4900, cost: 1900, rate: 0 }
  ]
});
const integer = (v, min, max) => Number.isSafeInteger(v) && v >= min && v <= max;
export function amounts(order) {
  const gross = order.qty * order.price;
  const fee = Math.round(gross * order.rate / 100);
  return { gross, fee, cost: order.qty * order.cost, contribution: gross - fee - order.qty * order.cost };
}
export function summary(state) {
  const totals = state.orders.reduce((s, o) => {
    const a = amounts(o);
    return { gross: s.gross + a.gross, fee: s.fee + a.fee,
      cost: s.cost + a.cost, contribution: s.contribution + a.contribution };
  }, { gross: 0, fee: 0, cost: 0, contribution: 0 });
  return { ...totals, orders: state.orders.length, lowStock: state.products.filter(p => p.stock <= p.min).length };
}
export function addOrder(state, { product, qty, rate, id }) {
  const p = state.products.find(row => row.id === product);
  if (!p || !integer(qty, 1, p.stock) || !integer(rate, 0, 100) || typeof id !== 'string' || !id || state.orders.some(o => o.id === id))
    throw new Error('Revisa producto, existencias, cantidad y comisión.');
  return {
    products: state.products.map(row => row.id === p.id ? { ...row, stock: row.stock - qty } : row),
    orders: [...state.orders, { id, product, qty, rate, name: p.name, price: p.price, cost: p.cost }]
  };
}
export function updateStock(state, id, stock) {
  if (!state.products.some(p => p.id === id) || !integer(stock, 0, 100000)) throw new Error('Inventario inválido.');
  return { ...state, products: state.products.map(p => p.id === id ? { ...p, stock } : p) };
}
