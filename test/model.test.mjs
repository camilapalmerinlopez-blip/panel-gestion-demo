import {test} from 'node:test';
import assert from 'node:assert/strict';
import {initial, amounts, summary, addOrder, updateStock} from '../src/model.mjs';
test('calcula importes en centavos sin descontar dos veces',()=>assert.deepEqual(amounts({qty:2,price:6500,cost:2100,rate:15}),{gross:13000,fee:1950,cost:4200,contribution:6850}));
test('registra pedido y actualiza stock sin mutar el estado anterior',()=>{const s=initial();const n=addOrder(s,{product:'p1',qty:2,rate:15,id:'x'});assert.equal(s.products[0].stock,18);assert.equal(n.products[0].stock,16);assert.equal(n.orders.length,3);assert.equal(summary(n).orders,3);});
test('rechaza pedidos sin stock o identificadores duplicados',()=>{const s=initial();for(const changes of [{qty:100},{qty:-1},{rate:101},{id:'d1'},{product:'no'}])assert.throws(()=>addOrder(s,{product:'p1',qty:1,rate:15,id:'x',...changes}));});
test('alertas de inventario y validación',()=>{const s=initial();assert.equal(summary(s).lowStock,1);assert.equal(summary(updateStock(s,'p2',12)).lowStock,0);assert.throws(()=>updateStock(s,'p2',-1));});
