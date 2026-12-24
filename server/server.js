'use strict';
const express=require('express');
const path=require('node:path');
const fs=require('node:fs');
const {FEE,createDemo,eligible,summary,defaults,scenario}=require('./domain');
function createApp(){
 const app=express(), candidates=createDemo();
 app.disable('x-powered-by');
 app.use((req,res,next)=>{const host=req.get('host')||'';if(!/^(?:127\.0\.0\.1|localhost)(?::[0-9]+)?$/i.test(host))return res.status(403).json({error:'Local demo only'});next()});
 app.use((req,res,next)=>{res.set('X-Content-Type-Options','nosniff');res.set('Referrer-Policy','no-referrer');if(req.path.startsWith('/api'))res.set('Cache-Control','no-store');next()});
 app.use(express.json({limit:'12kb'}));
 app.get('/api/health',(_req,res)=>res.json({status:'ok',version:'2.0.0',mode:'synthetic-demo',fee:FEE}));
 app.get('/api/candidates',(req,res)=>{
 const allowed=['Enrolled','Certified','Placed','Retained_3_Months'];
 const filter=req.query.status,band=req.query.support;
 if((filter&&!allowed.includes(filter))||(band&&!['Low','Medium','High'].includes(band))) return res.status(400).json({error:'Unknown filter'});
 res.json({candidates:candidates.filter(c=>(!filter||c.status===filter)&&(!band||c.support.band===band)),summary:summary(candidates),mode:'synthetic-demo'});
 });
 app.get('/api/scenario',(_req,res)=>res.json({inputs:defaults,result:scenario(defaults)}));
 app.post('/api/scenario',(req,res)=>{
 try{return res.json({inputs:req.body,result:scenario(req.body)});}catch(err){return res.status(400).json({error:err.message});}
 });
 app.post('/api/simulate-fee/:id',(req,res)=>{
 if(req.body?.confirmSimulation!==true) return res.status(400).json({error:'Explicit simulation confirmation required'});
 const c=candidates.find(x=>x.id===req.params.id);
 if(!c) return res.status(404).json({error:'Demo learner not found'});
 if(!eligible(c)) return res.status(409).json({error:'Only placement or retention is eligible for simulation'});
 const already=c.feeSimulated;c.feeSimulated=true;
 return res.json({mode:'synthetic-demo',realPayment:false,alreadySimulated:already,amount:FEE,candidate:c,summary:summary(candidates)});
 });
 app.post('/api/demo-reset',(req,res)=>{
 if(req.body?.confirmReset!==true) return res.status(400).json({error:'Explicit demo reset confirmation required'});
 candidates.splice(0,candidates.length,...createDemo());return res.json({summary:summary(candidates),mode:'synthetic-demo'});
 });
 app.use('/api',(_req,res)=>res.status(404).json({error:'API route not available'}));
 const dist=path.resolve(__dirname,'../client/dist');
 if(fs.existsSync(path.join(dist,'index.html'))){app.use(express.static(dist));app.get('/',(_req,res)=>res.sendFile(path.join(dist,'index.html')));}
 app.use((err,_req,res,_next)=>{
 res.status(err.status===413?413:400).json({error:'Invalid or oversized request'});
 });
 return app;
}
if(require.main===module){
 const port=Number(process.env.PORT||5000);
 if(!Number.isInteger(port)||port<1||port>65535)throw new Error('PORT must be 1–65535');
 createApp().listen(port,'127.0.0.1',()=>console.log('Vikas synthetic demo at http://127.0.0.1:'+port));
}
module.exports={createApp};
