// FY 2025-26, resident under 60. Edit here when rules change. No surcharge.
export const rules={new:{std:75000,rebate:1200000,slabs:[[400000,0],[800000,.05],[1200000,.1],[1600000,.15],[2000000,.2],[2400000,.25],[Infinity,.3]]},
old:{std:50000,rebate:500000,slabs:[[250000,0],[500000,.05],[1000000,.2],[Infinity,.3]]}};
export function tax(normal:number,ltcg:number,regime:'new'|'old',deductions:number){
 const c=rules[regime],t=Math.max(0,normal-deductions);let prev=0,x=0;
 for(const[up,rate]of c.slabs){x+=Math.max(0,Math.min(t,up)-prev)*rate;prev=up}
 if(t+ltcg<=c.rebate)x=0;else if(regime==='new')x=Math.min(x,Math.max(0,t+ltcg-c.rebate));
 // unused basic exemption reduces LTCG
 const g=Math.max(0,ltcg-125000-Math.max(0,c.slabs[0][0]-t));
 return (x+g*.125)*1.04}
