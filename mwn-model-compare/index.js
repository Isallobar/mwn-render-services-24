const e=require('express'),c=require('cors'),a=e();a.use(c());const P=3266;
const OM_KEY=process.env.OM_KEY||require('fs').readFileSync('/opt/mwn/.om-key','utf8').trim();
let cache={},lf=null,fc=0,ec=0;
const MODELS=['gfs_seamless','nbm_conus','hrrr_conus','nam_conus','gfs_global','ecmwf_ifs025','gfs_graphcast','ecmwf_aifs025'];
async function poll(){try{for(const m of MODELS){try{
const url=`https://customer-api.open-meteo.com/v1/forecast?apikey=${OM_KEY}&latitude=39.29&longitude=-76.61&daily=temperature_2m_max,temperature_2m_min,precipitation_sum,wind_speed_10m_max&hourly=temperature_2m,precipitation&temperature_unit=fahrenheit&wind_speed_unit=mph&precipitation_unit=inch&timezone=America/New_York&forecast_days=7&models=${m}`;
const r=await fetch(url,{cache:'no-store'});if(r.ok)cache[m]=await r.json();}catch(e){}}
lf=new Date().toISOString();fc++;}catch(e){ec++;}}
poll();setInterval(poll,3600000);
a.get('/',(q,r)=>r.json(cache));a.get('/:model',(q,r)=>{const m=q.params.model;cache[m]?r.json(cache[m]):r.status(404).json({available:Object.keys(cache)});});
a.get('/status',(q,r)=>r.json({service:'mwn-model-compare',lastFetch:lf,fetchCount:fc,errorCount:ec,models:Object.keys(cache)}));
a.listen(P,()=>console.log('mwn-model-compare on '+P));
