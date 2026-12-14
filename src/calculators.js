// Plain functions shared by the static preview, the live controls and unit tests.
// A money input has at most two fractional digits. Comparisons use integer cents.
const cents=x=>Math.round(x*100)
const money=c=>new Intl.NumberFormat('en-US',{style:'currency',currency:'USD'}).format(c/100)
const num=n=>n.toLocaleString('en-US')
const count=(n,noun,plural=noun+'s')=>num(n)+' '+(n===1?noun:plural)
const minutes=t=>[Math.floor(t/60)?Math.floor(t/60)+' hr':'',t%60?t%60+' min':''].filter(Boolean).join(' ')
const field=(id,label,start,min,max,step=1,unit='')=>({id,label,start,min,max,step,unit})
const cost=(id,label,x,max=10000)=>field(id,label,x,0,max,0.01,'$')
const positive=(id,label,x,max=10000)=>field(id,label,x,1,max)
// Same round boundaries as RallyLoom. A short booking only includes
// complete rounds so that rest counts stay within one of each other.
const mixer={
 fields:[field('n','Players',12,4,32),positive('courts','Courts',2,16),positive('play','Match (min)',12,180),field('gap','Changeover (min)',3,0,60),positive('booked','Booking (min)',90,1440)],
 solve({n,courts,play,gap,booked}){
  const matches=Math.floor(n/4)
  const limit=n%4===0?n-1:n
  const slots=Math.floor((booked+gap)/(play+gap))
  const waves=c=>Math.ceil(matches/c)
  const fit=c=>Math.min(limit,Math.floor(slots/waves(c)))
  const rounds=fit(courts)
  const courtTime=k=>k*waves(courts)*(play+gap)-gap
  if(!rounds)throw Error('One full round needs '+minutes(courtTime(1))+'. Allow more time or shorten the games.')
  const each=4*matches*rounds/n
  const low=Math.floor(each),high=Math.ceil(each)
  const extra=fit(courts+1)-rounds
  const elapsed=courtTime(rounds)
  let insight
  if(rounds===limit)insight='Full rotation complete. Everyone plays with a new partner each game.'
  else if(extra)insight='One more court gives you '+count(extra,'extra round')+'.'
  else insight='Allow '+minutes(courtTime(rounds+1)-booked)+' more for another full round.'
  return {label:'Games per player',value:low===high?String(low):low+'–'+high,
   pairs:[['Rounds',String(rounds)],['Court time',minutes(elapsed)],['Spare',minutes(booked-elapsed)||'0 min']],insight}
 },
 example:'Twelve players on two courts',
 story:'A 90-minute booking has room for six 12-minute time slots and five 3-minute changes. Each full round needs three doubles games. With two courts that takes two waves, so everyone plays three times in 87 minutes. With three courts, everyone plays six times.',
 how:'Use one court per group of four. Finish all games in the round before changing partners. If the group size leaves one to three players out, they take turns resting. A range shows the fewest and most games anyone plays.',
 caveat:'Enter available playing time after warmups and breaks. No changeover is charged after the last game. Stop after one rotation with no repeat partners. That allows one fewer round than players when everyone plays each round, or one round per player when some sit out.',
 next:'Schedule rotating doubles',cta:'In RallyLoom, add your players and enter the round count shown here. Print the schedule free. The optional $9 kit adds scorecards, court sheets and an editable backup.'
}
export const calculators=[
 {
  id:'round-robin-time',mixer,kind:'sport',theme:'aqua',audience:'Clubs & coaches',title:'Round robin time calculator',short:'Court time',
  question:'How long should we book the courts?',
  intro:'Time a full draw for singles or fixed teams. For rotating doubles, see how many games each player can fit into your booking, including changeovers.',
  fields:[field('n','Players or teams',8,3,32),positive('courts','Courts',3,16),positive('play','Match (min)',12,180),field('gap','Changeover (min)',3,0,60)],
  solve({n,courts,play,gap}){
   const rounds=n-1+n%2,concurrent=Math.floor(n/2),slots=rounds*Math.ceil(concurrent/courts)
   const t=slots*play+(slots-1)*gap
   const more=rounds*Math.ceil(concurrent/(courts+1))
   const cut=(slots-more)*(play+gap)
   return {label:'Total playing time',value:minutes(t),pairs:[['Matches',num(n*(n-1)/2)],['Rounds',String(rounds)],['Time slots',String(slots)]],
    insight:cut?'One more court saves '+minutes(cut)+' with this format.':'One more court gives the same finish time with this format.'}
  },
  example:'Eight teams on three courts',
  story:'Eight teams play 28 matches over seven rounds. Each round has four matches, so a three-court venue needs two waves per round. Fourteen waves of 12 minutes plus thirteen 3-minute changes total 207 minutes. A fourth court brings that down to 102 minutes.',
  how:'Each player faces every other player once. An odd field gives one player a bye per round. Finish each round before starting the next. Each match uses one court. The final wave has no changeover.',
  caveat:'Allow extra time for check-in, warmups, overruns and breaks. Enter pairs as one team. This format keeps partners together throughout.',
  next:'Make the draw',app:'RallyLoom',target:'rallyloom',cta:'Add player names and print the schedule free. The $9 club kit adds court sheets, scorecards and an editable backup.'
 },
 {
  id:'home-bakery-pricing',kind:'bake',theme:'peach',audience:'Home bakers',title:'Home bakery price calculator',short:'Batch pricing',
  question:'What should I charge for a full order?',
  intro:'Price a cookie, bread or cupcake order when you have to make whole batches. Include your labor in the cost and see the effect of extra portions.',
  fields:[positive('yieldSize','Items per batch',12,1000),positive('order','Items ordered',18,10000),cost('cost','Full batch cost',16),cost('box','Order packaging',4),field('margin','Target margin',25,0,90,1,'%')],
  solve({yieldSize,order,cost,box,margin}){
   const batches=Math.ceil(order/yieldSize),out=batches*cents(cost)+cents(box)
   const piece=Math.ceil(out*100/((100-margin)*order))
   const extra=batches*yieldSize-order
   return {label:'Quote for the order',value:money(order*piece),pairs:[['Per item',money(piece)],['Batches',num(batches)],['Spare items',num(extra)]],
    insight:'Total cost is '+money(out)+'. That leaves '+money(order*piece-out)+' after the costs you entered.'}
  },
  example:'An order for 18 cookies',
  story:'A dozen cookies costs $16 for ingredients, labor and overhead. An order for 18 requires two batches. Add $4 in boxes to reach $36 in costs. At a 25% target margin, the per-cookie price rounds up to $2.67. The order comes to $48.06, with six extras.',
  how:'Round the requested quantity up to a whole number of batches. Add packaging once for the full order. Divide the total cost by one minus the margin as a decimal, then by the items ordered. Round up to the next cent per item.',
  caveat:'Enter the cost of the entire batch, including your time. The calculation gives the extras no resale value. Include any other costs that matter to your quote.',
  next:'Cost a recipe',app:'CrumbTab',target:'crumbtab',cta:'Enter ingredient pack sizes and labor free. The $12 kit adds a customer quote, prep sheet, CSV and an offline copy.'
 },
 {
  id:'print-resolution',kind:'art',theme:'violet',audience:'Artists & designers',title:'Print resolution calculator',short:'Print size',
  question:'Will my image fit the frame?',
  intro:'Check the effective pixels per inch at a chosen print size. See what a full-bleed crop would remove before you send the artwork to a printer.',
  fields:[positive('px','Width in pixels',3600,500000),positive('py','Height in pixels',4800,500000),field('w','Print width (in)',12,0.1,999,0.1),field('h','Print height (in)',18,0.1,999,0.1)],
  solve({px,py,w,h}){
   const ppi=Math.min(px/w,py/h),x=Math.max(1,Math.floor(w*ppi+1e-7)),y=Math.max(1,Math.floor(h*ppi+1e-7))
   if(w*ppi<1-1e-8||h*ppi<1-1e-8)throw Error('This crop is less than one pixel across. Check the dimensions.')
   const cutX=px-x,cutY=py-y,removed=100-100*(x*y)/(px*py)
   const trim=cutX?count(cutX,'pixel')+' from the width':cutY?count(cutY,'pixel')+' from the height':''
   return {label:'Effective resolution',value:(ppi<0.1?'<0.1':num(Math.floor(ppi*10+1e-7)/10))+' PPI',pairs:[['Crop width',num(x)+' px'],['Crop height',num(y)+' px'],['Area lost',Math.max(0,removed).toFixed(1)+'%']],
     insight:trim?'To fill the frame, trim about '+trim+' in total.':'The image and print proportions match. No crop is needed.'}
  },
  example:'A 12 by 18 inch poster',
  story:'A 3,600 by 4,800 pixel illustration has a 3 to 4 ratio. Filling a 12 by 18 inch frame preserves the full height and trims 400 pixels from the width. That gives a 3,200 by 4,800 pixel crop at roughly 267 PPI.',
  how:'Divide image width and height in pixels by the matching print dimensions in inches. The smaller result determines resolution when filling the frame. The calculator rounds crop dimensions down to whole pixels.',
  caveat:'Use the orientation you intend to print. This estimates pixel density. Ask the print shop for its resolution, bleed, file format and color requirements.',
  next:'Adjust the crop',app:'RatioParcel',target:'ratioparcel',cta:'Move the crop and export a full-size JPEG for free. The $9 kit puts five editable crop settings to work in one ZIP.'
 },
 {
  id:'craft-fair-break-even',kind:'market',theme:'yellow',audience:'Market sellers',title:'Craft fair break-even calculator',short:'Market costs',
  question:'How many sales cover my booth fee?',
  intro:'Compare event fees and item prices before reserving a booth. See how many items would cover your costs or reach an earnings goal.',
  fields:[cost('fee','Booth fee',85),cost('other','Other fixed costs',35),cost('price','Selling price',24),cost('unit','Cost per item',9),cost('goal','Earnings goal',150,100000)],
  solve({fee,other,price,unit,goal}){
   const fixed=cents(fee)+cents(other),each=cents(price)-cents(unit)
   if(each<=0)throw Error('Set the selling price above the cost per item to cover your booth fee.')
   const amount=Math.ceil(fixed/each),target=Math.ceil((fixed+cents(goal))/each)
   return {label:'To break even',value:count(amount,'item'),pairs:[['Per item left',money(each)],['At the goal',count(target,'item')],['Goal sales',money(target*cents(price))]],
    insight:'For '+money(cents(goal))+' after costs you need '+count(target,'sale')+' at '+money(cents(price))+' each.'}
  },
  example:'A stall selling $24 mugs',
  story:'With an $85 booth fee and $35 in transport, the day starts at $120 in fixed costs. Each $24 mug leaves $15 after $9 of materials, time and other per-item costs. Eight sales cover the day. Eighteen bring the result to $150 after those costs.',
  how:'Add up fixed costs, then divide by what remains from each sale after per-item costs. Round the number of items up. Add your earnings goal to fixed costs to calculate your target sales.',
  caveat:'This is a single-price estimate. Include wrapping and selling fees in the unit cost, plus transport and display rentals under fixed costs. Use separate scenarios to compare product mixes.',
  next:'Prepare your booth',app:'TinyTag Press',target:'tinytagpress',cta:'Print a free test page with up to three tags. The $7 kit adds display signs, price tags, a printable tally and an inventory CSV.'
 }
]
export function solve(tool,inputs){
 const values={}
 for(const f of tool.fields){
  const v=String(inputs?.[f.id]??'').trim()
  const acceptable=f.step===1?/^[0-9]+$/:f.step===0.1?/^[0-9]+(?:\.[0-9])?$/:/^[0-9]+(?:\.[0-9]{1,2})?$/
  if(!acceptable.test(v)||Number(v)<f.min||Number(v)>f.max)throw Error(f.label+' must be '+(f.step===1?'a whole number':'a number')+' from '+f.min+' to '+f.max+(f.step===.01?' with up to two decimal places.':f.step===.1?' with one decimal place at most.':'.'))
  values[f.id]=Number(v)
 }
 return tool.solve(values)
}
export const example=t=>Object.fromEntries(t.fields.map(f=>[f.id,f.start]))
