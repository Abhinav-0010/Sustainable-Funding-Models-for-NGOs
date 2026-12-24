'use strict';
const STATUSES=['Enrolled','Certified','Placed','Retained_3_Months'];
const FEE=6000;
const rows=[
 ['VS-101','Digital Logistics','Retained_3_Months',5,0,false,true],
 ['VS-102','Web Development','Placed',12,1,true,false],
 ['VS-103','Customer Support','Certified',20,3,true,false],
 ['VS-104','Digital Marketing','Enrolled',4,2,false,false],
 ['VS-105','Data Operations','Placed',8,1,false,false],
 ['VS-106','Digital Logistics','Certified',28,4,true,false],
 ['VS-107','Customer Support','Retained_3_Months',3,0,false,true],
 ['VS-108','Web Development','Enrolled',16,2,true,false]
];
function score(distanceKm, missedSessions, requestedSupport){
 if(typeof distanceKm!=='number'||!Number.isFinite(distanceKm)||distanceKm<0||!Number.isInteger(missedSessions)||missedSessions<0||typeof requestedSupport!=='boolean') throw new TypeError('Invalid support factors');
 const reasons=[
 {label:'Travel burden',points:Math.min(Math.round(distanceKm/25*40),40),maximum:40},
 {label:'Missed sessions',points:Math.min(missedSessions*10,40),maximum:40},
 {label:'Requested support',points:requestedSupport?20:0,maximum:20}
 ];
 const points=reasons.reduce((s,r)=>s+r.points,0);
 return {points,band:points>=65?'High':points>=35?'Medium':'Low',reasons};
}
function createDemo(){
 return rows.map(([id,skillTrack,status,distanceKm,missedSessions,requestedSupport,feeSimulated],i)=>({id,name:'Demo learner '+String(i+1).padStart(2,'0'),skillTrack,status,distanceKm,missedSessions,requestedSupport,feeSimulated,support:score(distanceKm,missedSessions,requestedSupport)}));
}
const eligible=candidate=>['Placed','Retained_3_Months'].includes(candidate.status);
function summary(candidates){
 const count=s=>candidates.filter(c=>c.status===s).length;
 const eligibleCount=candidates.filter(eligible).length;
 const fees=candidates.filter(c=>eligible(c)&&c.feeSimulated).length;
 return {total:candidates.length,enrolled:count('Enrolled'),certified:count('Certified'),placed:eligibleCount,retained:count('Retained_3_Months'),highSupport:candidates.filter(c=>c.support.band==='High').length,simulatedFeeCount:fees,simulatedRevenue:fees*FEE,eligibleFeeCount:eligibleCount-fees};
}
const defaults={learners:100,placementRate:60,collectionRate:80,trainingCost:8500,fixedCost:100000,grants:500000,sponsorship:150000};
const bounds={learners:[1,100000],placementRate:[0,100],collectionRate:[0,100],trainingCost:[0,1e7],fixedCost:[0,1e10],grants:[0,1e10],sponsorship:[0,1e10]};
function scenario(i){
 if(!i||typeof i!=='object'||Array.isArray(i)) throw new TypeError('Scenario must be an object');
 for(const k of Object.keys(bounds)){
 const v=i[k]; const [min,max]=bounds[k];
 if(typeof v!=='number'||!Number.isFinite(v)||v<min||v>max||!Number.isInteger(v)) throw new TypeError('Invalid '+k);
 }
 const placed=Math.floor(i.learners*i.placementRate/100);
 const collected=Math.floor(placed*i.collectionRate/100);
 const costs=i.learners*i.trainingCost+i.fixedCost;
 const feeRevenue=collected*FEE;
 const diversifiedRevenue=i.grants+i.sponsorship;
 const revenue=feeRevenue+diversifiedRevenue;
 const balance=revenue-costs;
 const breakEvenFees=Math.max(0,Math.ceil((costs-diversifiedRevenue)/FEE));
 return {placed,collected,costs,feeRevenue,diversifiedRevenue,revenue,balance,coverage:costs?Math.round(revenue/costs*1000)/10:null,breakEvenFees,breakEvenPossible:breakEvenFees<=placed};
}
module.exports={STATUSES,FEE,score,createDemo,eligible,summary,defaults,bounds,scenario};
