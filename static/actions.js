import {calculators,solve} from './calculators.js'
const wrap=document.querySelector('[data-tool]')
const tool=calculators.find(t=>t.id===wrap?.dataset.tool)
if(tool){
 const result=wrap.querySelector('#result'),warn=wrap.querySelector('#warn')
 const initial=wrap.querySelector('form')
 const update=()=>{
  try{
   const data=Object.fromEntries(new FormData(initial))
   const answer=solve(tool,data)
   wrap.querySelector('.outcome').textContent=answer.value
   wrap.querySelector('.hint').textContent=answer.insight
   wrap.querySelectorAll('[data-answer]').forEach((node,i)=>node.textContent=answer.pairs[i][1])
   warn.hidden=true;result.hidden=false
  }catch(err){
   result.hidden=true;warn.hidden=false
   warn.textContent=err.message||'Check the values and try again.'
  }
 }
 initial.addEventListener('input',update)
 initial.addEventListener('submit',event=>event.preventDefault())
 wrap.querySelector('button[type=reset]').addEventListener('click',()=>requestAnimationFrame(update))
 update()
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
