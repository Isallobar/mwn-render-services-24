const e=require('express'),c=require('cors'),a=e();a.use(c());const P=3260;
const OM_KEY=process.env.OM_KEY||require('fs').readFileSync('/opt/mwn/.om-key','utf8').trim();
let cache=null,lf=null,fc=0,ec=0;
const LATS='39.29,39.65,39.41,39.70,38.98,38.36,38.34,39.41,38.53,39.20,39.54';
const LONS='-76.61,-78.76,-77.41,-77.72,-76.49,-75.60,-75.08,-79.41,-76.58,-76.86,-76.35';
async function poll(){try{
const url=`https://customer-api.open-meteo.com/v1/forecast?apikey=${OM_KEY}&latitude=${LATS}&longitude=${LONS}&hourly=temperature_2m,precipitation_probability,precipitation,weather_code,wind_speed_10m,wind_gusts_10m,wind_direction_10m,relative_humidity_2m,apparent_temperature,visibility,snow_depth,freezing_level_height&daily=temperature_2m_max,temperature_2m_min,precipitation_sum,precipitation_probability_max,weather_code,sunrise,sunset,wind_speed_10m_max,wind_gusts_10m_max,uv_index_max,precipitation_hours,snowfall_sum&temperature_unit=fahrenheit&wind_speed_unit=mph&precipitation_unit=inch&timezone=America/New_York&forecast_days=8&models=nbm_conus`;
const r=await fetch(url,{cache:'no-store'});if(!r.ok)throw new Error(r.status);
const d=await r.json();const names=['Baltimore','Cumberland','Frederick','Hagerstown','Annapolis','Salisbury','Ocean City','Oakland','Prince Frederick','Columbia','Bel Air'];
const arr=Array.isArray(d)?d:[d];cache=arr.map((v,i)=>({name:names[i],...v}));
lf=new Date().toISOString();fc++;}catch(e){ec++;console.error('NBM:',e.message);}}
poll();setInterval(poll,900000);
a.get('/',(q,r)=>r.json(cache||[]));
a.get('/city/:name',(q,r)=>{const c2=(cache||[]).find(x=>x.name.toLowerCase()===q.params.name.toLowerCase());c2?r.json(c2):r.status(404).json({error:'City not found'});});
a.get('/status',(q,r)=>r.json({service:'mwn-nbm-forecast',lastFetch:lf,fetchCount:fc,errorCount:ec,cities:cache?.length||0}));
a.listen(P,()=>console.log('mwn-nbm-forecast on '+P));
