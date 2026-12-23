import { initial, summary, amounts, addOrder, updateStock } from './model.mjs';
let state = initial();
const $ = id => document.getElementById(id);
const fmt = value => (value / 100).toLocaleString('es-MX', { style: 'currency', currency: 'MXN' });
function el(tag, text) { const node = document.createElement(tag); if (text !== undefined) node.textContent = text; return node; }
function row(values) { const tr = el('tr'); for (const v of values) { const td = el('td'); if (v instanceof Node) td.append(v); else td.textContent = v; tr.append(td); } return tr; }
function render() {
  const s = summary(state);
  $('metrics').replaceChildren(...[['Ventas',fmt(s.gross)],['Contribución',fmt(s.contribution)],['Pedidos',s.orders],['Stock bajo',s.lowStock]].map(([label,value])=>{const card=el('div');card.className='metric';card.append(el('span',label),el('strong',value));return card;}));
  const current = $('product').value;
  $('product').replaceChildren(...state.products.map(p => {const option=el('option',p.name+' ('+p.stock+' disponibles)');option.value=p.id;option.disabled=p.stock===0;return option;}));
  if (state.products.some(p=>p.id===current&&p.stock>0)) $('product').value=current;
  $('inventory').replaceChildren(...state.products.map(p => {
    const input = el('input');input.type='number';input.min='0';input.max='100000';input.value=p.stock;input.setAttribute('aria-label','Existencias de '+p.name);
    input.addEventListener('change',()=>{try{state=updateStock(state,p.id,input.valueAsNumber);$('message').textContent='Inventario actualizado.';render();}catch(e){$('message').textContent=e.message;input.value=p.stock;}});
    const status=el('span',p.stock<=p.min?'Stock bajo':'Disponible');if(p.stock<=p.min)status.className='alert';return row([p.name,input,status]);
  }));
  $('orders').replaceChildren(...state.orders.map(o=>{const a=amounts(o);return row([o.name,o.qty,fmt(a.gross),fmt(a.fee),fmt(a.cost),fmt(a.contribution)]);}));
}
$('order').addEventListener('submit',event=>{
  event.preventDefault();const form=new FormData(event.currentTarget);
  try {state=addOrder(state,{product:String(form.get('product')),qty:Number(form.get('qty')),rate:Number(form.get('rate')),id:crypto.randomUUID()});$('message').textContent='Pedido registrado.';render();}
  catch(error){$('message').textContent=error.message;}
});
$('reset').addEventListener('click',()=>{state=initial();$('message').textContent='Datos ficticios restablecidos.';render();});
render();
