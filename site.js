'use strict';
const one = (selector, parent = document) => parent.querySelector(selector);
const menu = one('#menu');
const links = one('#links');

function toggleNav(open) {
  links.classList.toggle('open', open);
  menu.setAttribute('aria-expanded',String(open));
  menu.setAttribute('aria-label',open?'Close menu':'Open menu');
}
menu.addEventListener('click', () => toggleNav(!links.classList.contains('open')));
document.addEventListener('click', e => {
  if (!menu.contains(e.target)) toggleNav(false);
});
document.addEventListener('keydown', e => {
  if (e.key==='Escape' && links.classList.contains('open')) {
    toggleNav(false);
    menu.focus();
  }
});
document.addEventListener('focusin', e => {
  if (!one('header').contains(e.target)) toggleNav(false);
});
matchMedia('(max-width:48em)').addEventListener('change',()=>toggleNav(false));

async function copyText(source,status,success){
 try {
   await navigator.clipboard.writeText(source.textContent);
   status.textContent=success;
 } catch {
   const selection=window.getSelection();
   const range=document.createRange();
   range.selectNodeContents(source);selection.removeAllRanges();selection.addRange(range);
   status.textContent='Text selected. Choose Copy.';
 }
}
one('#copy-phone').addEventListener('click',async()=>{
 const status=one('.phone small');
 await copyText(one('.phone span'),status,'Number copied');
 setTimeout(()=>{status.textContent=''},3400);
});
function showResult(el){
 el.focus({preventScroll:true});
 el.scrollIntoView({block:'nearest'});
}
const estimateKey='smallseed.result';
const cost=one('#estimate');
if(cost){
 const math=one('#math'), initial=math.textContent;
 const fmt=new Intl.NumberFormat('en-US',{style:'currency',currency:'USD'});
 const usd=cents=>fmt.format(Math.abs(cents)/100);
 const include=one('#include-estimate'), row=one('#include-row'),note=one('#estimate-note');
 let summary='',usingExample=false;
 function reset(){
  math.textContent=initial;row.hidden=true;include.checked=false;usingExample=false;note.textContent='';summary='';
 }
 one('#sample-cost').addEventListener('click',()=>{
  const amounts=[120,15,1250,10,15];
  if([...cost.querySelectorAll('input')].some(i=>i.value!=='')&&!window.confirm('Replace your entries with sample numbers?'))return;
  reset();
  cost.querySelectorAll('input').forEach((i,k)=>i.value=amounts[k]);
  usingExample=true;
  cost.requestSubmit();
 });
 one('#ask-rebuild').addEventListener('click',event=>{
  if(include.checked&&summary){
   if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
   try{
    sessionStorage.setItem(estimateKey,JSON.stringify({summary,created:Date.now()}));
   }catch{
    event.preventDefault();include.checked=false;
    note.textContent='This browser blocked the transfer. Copy your result and choose the link again to open the planner.';
   }
  }else{
   try{sessionStorage.removeItem(estimateKey)}catch{}
  }
 });
 window.addEventListener('pageshow',()=>{include.checked=false});
 cost.addEventListener('input',reset);
 cost.addEventListener('reset',reset);
 cost.addEventListener('submit',event=>{
  event.preventDefault();
  const a=Array.from(cost.querySelectorAll('input'),i=>Math.round(i.valueAsNumber*100));
  const {keep,rebuild,delta,save,months}=comparison(a);
  const title=document.createElement('strong');
  title.textContent=delta===0?'Both options cost the same over two years.':(delta>0?'Rebuilding':'Keeping your plan')+' costs '+usd(delta)+' less over two years.';
  const dl=document.createElement('dl');
  for(const [label,value] of [['Current plan, 2 years',usd(keep)],['Rebuild, 2 years',usd(rebuild)],['Recurring cost per year',save===0?'Unchanged':usd(save)+(save>0?' less':' more')]]){
    const row=document.createElement('div'),term=document.createElement('dt'),def=document.createElement('dd');
    term.textContent=label;def.textContent=value;row.append(term,def);dl.append(row);
  }
  const timing=document.createElement('p');
  timing.textContent=months===null?(save===0&&a[2]===0?'Costs stay equal at these rates.':'Recurring costs do not fall, so there is no savings payback.'):(months===0?'Savings start immediately because there is no switch cost.':'Estimated break-even point is month '+months.toLocaleString('en-US')+'.');
  summary=(usingExample?'I tried the sample numbers. Could we compare my actual costs? The sample showed that '+title.textContent.toLowerCase():'Could we review my website costs? '+title.textContent)+' '+timing.textContent;
  note.textContent=usingExample?'This example uses sample costs. Replace them with your own bill for a personal estimate.':'';
  row.hidden=false;
  math.replaceChildren(title,dl,timing);showResult(math);
 });
}
const planner=one('#planner');
if(planner){
 const draft=one('#draft'),before=draft.textContent,topic=one('#topic'),goal=one('#goal'),send=one('#send'),copied=one('#copied');
 function reset(){
   send.hidden=true;draft.textContent=before;copied.textContent='';goal.setCustomValidity('');
   one('#sms').href='sms:+18502217392';
   if(one('#mail'))one('#mail').href='mailto:'+one('#mail').dataset.to;
 }
 function fromHash(){
  const id=location.hash.slice(1);
  if([...topic.options].some(o=>o.value===id)){topic.value=id;reset()}
 }
 fromHash();window.addEventListener('hashchange',fromHash);
 try{
  const transfer=JSON.parse(sessionStorage.getItem(estimateKey));
  sessionStorage.removeItem(estimateKey);
  const age=Date.now()-transfer?.created;
  if(location.hash==='#web'&&age>=0&&age<60000&&typeof transfer.summary==='string'&&!goal.value){
    goal.value=transfer.summary.slice(0,goal.maxLength);
  }
 }catch{}
 planner.addEventListener('input',reset);
 planner.addEventListener('reset',reset);
 planner.addEventListener('submit',event=>{
   event.preventDefault();
   if(!goal.value.trim()){goal.setCustomValidity('Describe one thing you would like to change.');goal.reportValidity();return}
   const name=one('#business').value.trim(),time=one('#timing').value.trim();
   const intro='Hi Byron! '+(name?'I’m reaching out about '+name+'. ':'')+(topic.value==='general'?'Could you help me decide where to start?':'I’m interested in '+topic.selectedOptions[0].textContent.toLowerCase()+'.');
   draft.textContent=[intro,goal.value.trim(),time?'Timing or budget — '+time:''].filter(Boolean).join('\n\n');
   one('#sms').href='sms:+18502217392?body='+encodeURIComponent(draft.textContent);
   if(one('#mail'))one('#mail').href='mailto:'+one('#mail').dataset.to+'?subject=Project%20inquiry&body='+encodeURIComponent(draft.textContent);
   send.hidden=false;showResult(draft);
 });
 one('#copy-draft').addEventListener('click',()=>copyText(draft,copied,'Message copied'));
}
