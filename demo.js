'use strict';
(() => {
 const el = id => document.getElementById(id);
 const job = el('issue'), crew = el('crew'), advance = el('advance'), progress = el('work-progress');
 const examples = {
  gate:['The side gate won’t stay closed. Check the latch and hinges.', 'Realigned the latch and tested the gate.'],
  sprinkler:['A broken sprinkler is flooding the walkway. Check the front yard.', 'Replaced the cracked head and tested the zone.'],
  light:['The front porch light has stopped working. Check the fixture.', 'Replaced the fixture and tested the switch.']
 };
 const stages = ['New request','Assigned','In progress','Completed'];
 const next = ['Assign job','Start repair','Complete repair','Try another job'];
 let step = 0;
 function render(){
  const [description,outcome] = examples[job.value];
  const entries = [description,crew.value+' has the work order.',crew.value+' is on site.',outcome];
  progress.querySelector('strong').textContent = stages[step];
  progress.querySelector('p').textContent = entries.slice(0,step+1).join(' ');
  job.disabled = crew.disabled = step > 0;
  advance.textContent = next[step];
 }
 job.addEventListener('change',render);
 advance.addEventListener('click',()=>{
  step = (step+1)%stages.length;
  if(!step) job.selectedIndex=(job.selectedIndex+1)%job.options.length;
  render();
  if(!step)job.focus();
 });
 el('start-over').addEventListener('click',()=>{
  step=job.selectedIndex=crew.selectedIndex=0;
  render();
  job.focus();
 });
 render();
})();
