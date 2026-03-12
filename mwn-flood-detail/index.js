const e=require('express'),c=require('cors'),a=e();a.use(c());const P=3280;
const OM_KEY=process.env.OM_KEY||require('fs').readFileSync('/opt/mwn/.om-key','utf8').trim();
let cache=null,lf=null,fc=0,ec=0;
const RIVERS=[{n:'Potomac',lat:39.27,lon:-77.54},{n:'Patapsco',lat:39.24,lon:-76.79},{n:'Susquehanna',lat:39.66,lon:-76.17},{n:'Patuxent',lat:38.95,lon:-76.73},{n:'Monocacy',lat:39.39,lon:-77.40},{n:'Choptank',lat:38.97,lon:-75.80},{n:'Gunpowder',lat:39.41,lon:-76.38},{n:'Pocomoke',lat:38.07,lon:-75.57}];
async function poll(){try{
const lats=RIVERS.map(r=>r.lat).join(',');const lons=RIVERS.map(r=>r.lon).join(',');
const url=`https://customer-flood-api.open-meteo.com/v1/flood?apikey=${OM_KEY}&latitude=${lats}&longitude=${lons}&daily=river_discharge,river_discharge_mean,river_discharge_max,river_discharge_min,river_discharge_median,river_discharge_p25,river_discharge_p75&forecast_days=30`;
const r=await fetch(url,{cache:'no-store'});if(!r.ok)throw new Error(r.status);
const d=await r.json();const arr=Array.isArray(d)?d:[d];cache=arr.map((v,i)=>({name:RIVERS[i].n,...v}));
lf=new Date().toISOString();fc++;}catch(e){ec++;}}
poll();setInterval(poll,3600000);
a.get('/',(q,r)=>r.json(cache||[]));a.get('/status',(q,r)=>r.json({service:'mwn-flood-detail',lastFetch:lf,fetchCount:fc,errorCount:ec}));
a.listen(P,()=>console.log('mwn-flood-detail on '+P));
