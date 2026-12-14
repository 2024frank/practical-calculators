import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {calculators,example,solve} from '../src/calculators.js'
const [round,bake,print,craft]=calculators
const run=(tool,patch={})=>solve(tool,{...example(tool),...patch})
test('the links, worked examples and calculators agree',()=>{
 const targets=['3 hr 27 min','$48.06','266.6 PPI','8 items']
 assert.deepEqual(calculators.map(t=>run(t).value),targets)
 assert.match(run(round).insight,/1 hr 45 min/)
 assert.deepEqual(run(print).pairs.map(v=>v[1]),['3,200 px','4,800 px','11.1%'])
 assert.match(run(print).insight,/400 pixels/)
 assert.deepEqual(run(bake).pairs.map(v=>v[1]),['$2.67','2','6'])
 assert.deepEqual(run(craft).pairs.map(v=>v[1]),['$15.00','18 items','$432.00'])
 assert.equal(new Set(calculators.map(t=>t.id)).size,calculators.length)
})
test('the round robin never shortens a round by starting future matches',()=>{
 for(let n=3;n<=32;n++){
  let last=Infinity
  for(let courts=1;courts<=16;courts++){
   const out=run(round,{n,courts,play:1,gap:0})
   const [matches,rounds,slots]=out.pairs.map(p=>Number(p[1]))
   assert.equal(matches,n*(n-1)/2)
   assert.equal(rounds,n%2?n:n-1)
   assert.ok(slots*courts>=matches)
   assert.ok(slots<=last)
   assert.equal(slots%rounds,0)
   if(courts>=Math.floor(n/2))assert.equal(slots,rounds)
   last=slots
  }
 }
 assert.equal(run(round,{n:3,courts:1,play:20,gap:0}).value,'1 hr')
})
test('whole batch prices round up once per item, even near a cent boundary',()=>{
 assert.equal(run(bake,{cost:0,box:0}).value,'$0.00')
 assert.equal(run(bake,{cost:'0.30',margin:0,order:3,box:0}).value,'$0.30')
 assert.equal(run(bake,{cost:'0.01',margin:1,order:1,box:0}).value,'$0.02')
 assert.equal(run(bake,{cost:12,box:0,margin:0,order:13}).value,'$24.05')
 assert.equal(run(bake,{cost:10000,box:10000,margin:90,order:10000,yieldSize:1}).value,'$1,000,100,000.00')
})
test('portrait, landscape and tiny print calculations use integer crops',()=>{
 assert.equal(run(print,{w:12,h:16}).value,'300 PPI')
 assert.match(run(print,{w:12,h:16}).insight,/No crop/)
 assert.match(run(print,{w:20,h:10}).insight,/3,000 pixels from the height/)
 assert.throws(()=>run(print,{px:1,w:999,h:0.1}),/less than one pixel/)
 assert.equal(run(print,{px:1,py:1,w:999,h:999}).value,'<0.1 PPI')
 assert.equal(run(print,{px:640,py:480,w:6.4,h:4.8}).pairs[2][1],'0.0%')
})
test('break-even comparisons use cents and protect against impossible targets',()=>{
 assert.equal(run(craft,{fee:0,other:0}).value,'0 items')
 assert.equal(run(craft,{fee:0.01,other:0,price:0.10,unit:0.09}).value,'1 item')
 assert.equal(run(craft,{fee:0.15,other:0.32,price:0.19,unit:0.18}).value,'47 items')
 assert.throws(()=>run(craft,{unit:24}),/above/)
 assert.throws(()=>run(craft,{unit:25}),/above/)
})
test('empty, non-finite, negative, excessive precision and excessive magnitude are blocked',()=>{
 for(const t of calculators)for(const f of t.fields){
  for(const v of ['',null,undefined,NaN,Infinity,'1.',-1,'1e3',0.001,f.max+1]){
   assert.throws(()=>run(t,{[f.id]:v}),new RegExp(f.label.slice(0,3)))
  }
 }
})
test('public standalone and frame share the same logic and never transmit entries',()=>{
 const source=readFileSync(new URL('../static/actions.js',import.meta.url),'utf8')
 assert.doesNotMatch(source,/fetch\(|XMLHttpRequest|document\.cookie|sendBeacon|postMessage|localStorage|sessionStorage/)
 const {headers}=JSON.parse(readFileSync(new URL('../vercel.json',import.meta.url)))
 assert.ok(headers.find(r=>r.source.startsWith('/embed')).headers.some(h=>h.value.includes('noindex')))
 for(const header of headers.flatMap(r=>r.headers).filter(h=>h.key==='Content-Security-Policy')){
  assert.ok(header.value.includes("connect-src 'none'"))
  assert.ok(header.value.includes("form-action 'none'"))
 }
})

test('rotating partners use full rounds, including waves on fewer courts',()=>{
 const t=round.mixer
 assert.equal(run(t).value,'3')
 assert.deepEqual(run(t).pairs.map(p=>p[1]),['3','1 hr 27 min','3 min'])
 assert.match(run(t).insight,/3 extra rounds/)
 assert.equal(run(t,{courts:3}).value,'6')
 assert.equal(run(t,{booked:86}).value,'2')
 assert.equal(run(t,{booked:87}).value,'3')
 assert.equal(run(t,{booked:30,gap:0,play:5}).value,'3')
 assert.equal(run(t,{n:9}).value,'5–6')
 assert.equal(run(t,{n:8,booked:12}).pairs[2][1],'0 min')
 assert.throws(()=>run(t,{booked:26}),/needs 27 min/)
 assert.match(run(t,{booked:87,n:4}).insight,/Full rotation/)
 assert.throws(()=>run(t,{n:3}),/Players/)
 assert.throws(()=>run(t,{booked:'1e3'}),/Booking/)
 assert.throws(()=>run(t,{booked:0}),/Booking/)
 assert.throws(()=>run(t,{booked:1441}),/Booking/)
})
test('every full rotating schedule has an equal number of games per person',()=>{
 for(let n=4;n<=32;n++)for(let courts=1;courts<=16;courts++){
  const complete=run(round.mixer,{n,courts,play:1,gap:0,booked:1440})
  const full=n%4?n:n-1
  assert.equal(complete.pairs[0][1],String(full))
  assert.equal(complete.value,String(full*(n-n%4)/n))
 }
})
