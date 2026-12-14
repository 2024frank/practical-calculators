import {calculators,solve} from './calculators.js'
const wrap=document.querySelector('[data-tool]')
const tool=calculators.find(t=>t.id===wrap?.dataset.tool)
if(tool){
 const result=wrap.querySelector('#result'),warn=wrap.querySelector('#warn')
 const initial=wrap.querySelector('form')
 let settings=tool
 const update=()=>{
  try{
   const answer=solve(settings,Object.fromEntries(new FormData(initial)))
   wrap.querySelector('.total span').textContent=answer.label
   wrap.querySelector('.outcome').textContent=answer.value
   wrap.querySelector('.hint').textContent=answer.insight
   wrap.querySelectorAll('[data-answer]').forEach((node,i)=>{
    node.previousElementSibling.textContent=answer.pairs[i][0]
    node.textContent=answer.pairs[i][1]
   })
   warn.hidden=true;result.hidden=false
  }catch(err){
   result.hidden=true;warn.hidden=false
   warn.textContent=err.message||'Check the values and try again.'
  }
 }
 initial.addEventListener('input',update)
 initial.addEventListener('submit',event=>event.preventDefault())
 initial.addEventListener('reset',event=>{
  event.preventDefault()
  for(const input of initial.querySelectorAll('input:enabled'))input.value=input.defaultValue
  update()
 })
 const formats=initial.querySelector('.formats')
 if(formats&&tool.mixer){
  const next=document.querySelector('[data-tool-link]')
  const direct=next.href
  const share=document.querySelector('#link'),snippet=document.querySelector('#snippet')
  const code=snippet?.value,link=share?.value
  const switchFormat=mixer=>{
   settings=mixer?tool.mixer:tool
   for(const panel of initial.querySelectorAll('.fields')){
    panel.hidden=panel.disabled=panel.hasAttribute('data-mixer')!==mixer
   }
   for(const item of formats.querySelectorAll('button')){
    item.setAttribute('aria-pressed',String((item.dataset.format==='mixer')===mixer))
   }
   // Only the format travels. The numbers never leave this document.
   next.href=direct+(mixer?'&format=mixer':'')
   if(share){
    share.value=link+(mixer?'#mixer':'')
    snippet.value=mixer?code.replace(tool.id+'"',tool.id+'#mixer"'):code
    document.querySelector('.next h2').textContent=settings.next+' with '+tool.app
    document.querySelector('.next p').textContent=settings.cta
    document.querySelector('.example h2').textContent=settings.example
    document.querySelectorAll('.example p').forEach((p,i)=>p.textContent=[settings.story,settings.how,settings.caveat][i])
    for(const target of ['link-note','snippet-note'])document.getElementById(target).textContent=''
   }
   update()
  }
  for(const btn of formats.querySelectorAll('button')){
   btn.addEventListener('click',()=>switchFormat(btn.dataset.format==='mixer'))
  }
  formats.hidden=false
  switchFormat(location.hash==='#mixer')
  window.addEventListener('hashchange',()=>{
   if(['#mixer','#fixed'].includes(location.hash))switchFormat(location.hash==='#mixer')
  })
 }else update()
}
for(const button of document.querySelectorAll('[data-copy]')){
 let timer
 button.addEventListener('click',async()=>{
  const src=document.getElementById(button.dataset.copy)
  const status=document.getElementById(button.dataset.copy+'-note')
  clearTimeout(timer)
  try{
   await navigator.clipboard.writeText(src.value)
   status.textContent='Copied'
  }catch{
   src.focus();src.select()
   status.textContent='Select Copy'
  }
  timer=setTimeout(()=>{status.textContent=''},3800)
 })
}
