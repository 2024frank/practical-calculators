import fs from 'node:fs'
import {createHash} from 'node:crypto'
import {calculators,solve,example} from './src/calculators.js'
import {illus,mark,arrow} from './src/illustrations.js'
const host='https://counterkits-free.vercel.app'
const repo='https://github.com/2024frank/practical-calculators'
const home='https://counterkits.vercel.app/'
const verify='<meta name="google-site-verification" content="Jnw2KPDm8pDqPYv6D-Uz-sNMT64UbOwG83PwF2BfZSE">'
const escape=t=>String(t).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const put=(path,text)=>fs.writeFileSync('dist/'+path,text)
const top=`<header><a class="brand" href="/"><img alt="" src="/mark.svg" width="36" height="36">Counterkits</a><nav><a href="/#calculators">Calculators</a><a href="/#for-publishers">For publishers</a></nav></header>`
const foot=`<footer><span>Counterkits by AnanseNet, Inc.</span><a href="/#privacy">Privacy</a><a href="${repo}" rel="noreferrer">Source code ↗</a><a href="${home}?utm_source=resource" rel="noreferrer">All tools ↗</a></footer>`
const doc=({title,description,content,path='/',embed=false,theme=''})=>`<!doctype html>
<html lang="en"><head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escape(title)} · Counterkits</title>
<meta name="description" content="${escape(description)}">
${embed?'<meta name="robots" content="noindex, follow">':verify}
<link rel="canonical" href="${host+path}">
<link rel="icon" href="/mark.svg">
<meta property="og:title" content="${escape(title)}"><meta property="og:description" content="${escape(description)}">
<meta property="og:url" content="${host+path}"><meta property="og:type" content="website">
<meta property="og:image" content="${host+'/preview.jpg'}">
<link rel="stylesheet" href="/site.css"><script type="module" src="/actions.js"></script>
</head><body class="${theme} ${embed?'framed':'standalone'}">${embed?'':top}${content}${embed?'':foot}</body></html>`
const cards=items=>`<div class="grid">${items.map(t=>`<a class="card ${t.theme}" href="/${t.id}"><div><span>${escape(t.audience)}</span><h2>${t.question}</h2><p>${t.title} ${arrow}</p></div>${illus(t.kind)}</a>`).join('')}</div>`
const publisherInfo=`<section id="for-publishers" class="publish"><div><span class="kicker">For publishers</span><h2>Give your readers a calculator.</h2></div><div><p>Choose a calculator and copy the embed code into a custom HTML block on your site. It works with a narrow sidebar or a full article. No account, API key or subscription needed.</p><p>There’s a small link to a related Counterkits tool. The calculator itself is free, and each tool explains its optional one-time upgrade.</p><a href="#calculators">Choose a calculator ${arrow}</a></div></section>
<section id="privacy" class="privacy"><h2>What stays private?</h2><p>The numbers you enter stay in your browser. We don’t set tracking cookies, store your inputs or include them in shared links. Vercel handles normal web requests. A publisher’s own privacy policy applies to the surrounding page.</p></section>`
const homeContent=`<main><section class="hero"><div><span class="kicker">Free calculators</span><h1>Work it <em>out.</em></h1></div><p>Plan a tournament, quote a batch of cookies or size a print. Get an answer you can check and share.</p></section>
<section id="calculators" aria-label="Calculators">${cards(calculators)}</section>
${publisherInfo}</main>`
function fields(settings,other=false){
 return `<fieldset class="fields"${other?' data-mixer hidden disabled':''}>${settings.fields.map(f=>`<label${f.id==='booked'?' class="booking"':''}>${escape(f.label)}<span class="input">${f.unit==='$'?'<span>$</span>':''}<input name="${f.id}" type="number" inputmode="${f.step===1?'numeric':'decimal'}" min="${f.min}" max="${f.max}" step="${f.step}" required value="${f.start}">${f.unit==='%'?'<span>%</span>':''}</span></label>`).join('')}</fieldset>`
}
function widget(t,embed){
 const initial=solve(t,example(t))
 return `<article class="widget" data-tool="${t.id}">
 <div class="widget-head">${illus(t.kind)}<${embed?'h1':'h2'}>${t.title}</${embed?'h1':'h2'}></div>
 <form autocomplete="off">${t.mixer?`<div class="formats" role="group" aria-label="Court format" hidden><button type="button" data-format="fixed" aria-pressed="true">Fixed draw</button><button type="button" data-format="mixer" aria-pressed="false">Rotating doubles</button></div>`:''}
 ${fields(t)}${t.mixer?fields(t.mixer,true):''}
 <div class="reset"><small>${t.kind==='bake'||t.kind==='market'?'USD · ':''}Updates as you type</small><button type="reset">Reset example</button></div></form>
 <noscript>These are example results. Enable JavaScript to calculate with your own numbers.</noscript>
 <div class="result" aria-live="polite">
  <div id="result"><div class="total"><span>${initial.label}</span><strong class="outcome">${initial.value}</strong></div>
  <dl>${initial.pairs.map(([label,value])=>`<div><dt>${label}</dt><dd data-answer>${value}</dd></div>`).join('')}</dl>
  <p class="hint">${initial.insight}</p></div><p class="warn" id="warn" hidden></p>
 </div>
 ${embed?`<div class="attribution"><a target="_blank" rel="noopener noreferrer" href="${host}/${t.id}">By Counterkits</a><a data-tool-link target="_blank" rel="noopener noreferrer" href="https://${t.target}.vercel.app/?utm_source=embed">${t.next} ↗</a></div>`:''}
 </article>`
}
function code(t){
 const src=host+'/embed/'+t.id
 return `<iframe src="${src}" title="${t.title}" width="100%" height="650" loading="lazy" referrerpolicy="no-referrer" style="border:0;max-width:560px"></iframe>`
}
function expanded(t){
 return `<main><div class="detail">
  <section class="lead"><a class="back" href="/">← All calculators</a>
  <h1>${t.question}</h1><p>${t.intro}</p>
  <div class="jump"><a href="#math">See the math</a><a href="#embed">Embed this calculator</a></div></section>
  ${widget(t,false)}
  <section class="next"><h2>${t.next} with ${t.app}</h2><p>${t.cta}</p>
    <a data-tool-link class="pill" href="https://${t.target}.vercel.app/?utm_source=resource" rel="noreferrer">Try ${t.app} ${arrow}</a></section></div>
  <div class="info-grid"><section class="example" id="math"><h2>${t.example}</h2><p>${t.story}</p><h3>How it works</h3><p>${t.how}</p><p>${t.caveat}</p>${t.mixer?`<noscript><h3>Rotating doubles</h3><p>${t.mixer.story}</p><p>${t.mixer.how}</p></noscript>`:''}</section>
  <section class="embed" id="embed"><h2>Add it to your website</h2><p>Paste this into a custom HTML block that supports iframes. The example is always the starting point. Your numbers stay private.</p>
    <label for="snippet">Embed code</label><textarea rows="5" id="snippet" readonly>${escape(code(t))}</textarea><div class="copyrow"><button type="button" class="pill" data-copy="snippet">Copy code</button><span id="snippet-note" role="status"></span></div>
    <label for="link">Share this calculator</label><input id="link" value="${host}/${t.id}" readonly><div class="copyrow"><button type="button" data-copy="link">Copy link</button><span id="link-note" role="status"></span></div>
  </section></div>
  <section class="others"><h2>More calculators</h2>${cards(calculators.filter(x=>x!==t))}</section>
  </main>`
}
fs.rmSync('dist',{recursive:true,force:true})
fs.cpSync('static','dist',{recursive:true})
fs.cpSync('fonts','dist/fonts',{recursive:true})
fs.copyFileSync('src/calculators.js','dist/calculators.js')
fs.mkdirSync('dist/embed',{recursive:true})
put('mark.svg',mark)
put('index.html',doc({title:'Free calculators for small businesses, events and print',description:'Check court time, home bakery prices, print resolution or craft fair costs. Use the calculators free and embed them in your own site.',content:homeContent}))
for(const t of calculators){
 const options={title:t.title,description:t.intro,path:'/'+t.id,theme:t.theme}
 put(t.id+'.html',doc({...options,content:expanded(t)}))
 put('embed/'+t.id+'.html',doc({...options,embed:true,content:`<main>${widget(t,true)}</main>`}))
}
const submissionKey=createHash('sha256').update('counterkits-indexnow-v1-'+host+'/').digest('hex').slice(0,32)
put(submissionKey+'.txt',submissionKey+'\n')
put('robots.txt','User-agent: *\nAllow: /\nSitemap: '+host+'/sitemap.xml\n')
put('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+['/',...calculators.map(t=>'/'+t.id)].map(s=>'<url><loc>'+host+s+'</loc></url>').join('\n')+'\n</urlset>\n')
console.log('Prepared four standalone calculators and embed pages.')
