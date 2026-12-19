'use strict';
function comparison([monthly,annual,setup,newMonthly,newAnnual]){
 const current=monthly*12+annual, next=newMonthly*12+newAnnual;
 const save=current-next;
 return {keep:current*2,rebuild:next*2+setup,save,delta:save*2-setup,months:save>0?Math.ceil(setup*12/save):null};
}
if(typeof module!=='undefined')module.exports=comparison;
