const e=require('express'),c=require('cors'),a=e();a.use(c());const P=3278;
const OM_KEY=process.env.OM_KEY||require('fs').readFileSync('/opt/mwn/.om-key','utf8').trim();
let cache=null,lf=null,fc=0,ec=0;
async function poll(){try{
const url=`https://customer-api.open-meteo.com/v1/forecast?apikey=${OM_KEY}&latitude=39.29&longitude=-76.61&hourly=temperature_2m,precipitation,wind_speed_10m,wind_gusts_10m,relative_humidity_2m,cloud_cover,cape,precipitation_probability,weather_code,snow_depth&daily=temperature_2m_max,temperature_2m_min,precipitation_sum,wind_speed_10m_max,weather_code,sunrise,sunset,uv_index_max,precipitation_probability_max&temperature_unit=fahrenheit&wind_speed_unit=mph&precipitation_unit=inch&timezone=America/New_York&forecast_days=15&models=ecmwf_ifs025`;
const r=await fetch(url,{cache:'no-store'});if(!r.ok)throw new Error(r.status);
cache=await r.json();lf=new Date().toISOString();fc++;}catch(e){ec++;}}
poll();setInterval(poll,3600000);
a.get('/',(q,r)=>r.json(cache||{}));a.get('/status',(q,r)=>r.json({service:'mwn-ecmwf-forecast',lastFetch:lf,fetchCount:fc,errorCount:ec}));
a.listen(P,()=>console.log('mwn-ecmwf-forecast on '+P));
