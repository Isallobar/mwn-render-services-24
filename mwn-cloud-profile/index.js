const e=require('express'),c=require('cors'),a=e();a.use(c());const P=3281;
const OM_KEY=process.env.OM_KEY||require('fs').readFileSync('/opt/mwn/.om-key','utf8').trim();
let cache=null,lf=null,fc=0,ec=0;
async function poll(){try{
const url=`https://customer-api.open-meteo.com/v1/forecast?apikey=${OM_KEY}&latitude=39.29&longitude=-76.61&hourly=cloud_cover,cloud_cover_low,cloud_cover_mid,cloud_cover_high,visibility,weather_code&daily=mean_cloud_cover,max_cloud_cover,min_cloud_cover,sunshine_duration&timezone=America/New_York&forecast_days=7`;
const r=await fetch(url,{cache:'no-store'});if(!r.ok)throw new Error(r.status);
cache=await r.json();lf=new Date().toISOString();fc++;}catch(e){ec++;}}
poll();setInterval(poll,1800000);
a.get('/',(q,r)=>r.json(cache||{}));a.get('/status',(q,r)=>r.json({service:'mwn-cloud-profile',lastFetch:lf,fetchCount:fc,errorCount:ec}));
a.listen(P,()=>console.log('mwn-cloud-profile on '+P));
