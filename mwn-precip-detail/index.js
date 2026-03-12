const e=require('express'),c=require('cors'),a=e();a.use(c());const P=3273;
const OM_KEY=process.env.OM_KEY||require('fs').readFileSync('/opt/mwn/.om-key','utf8').trim();
let cache=null,lf=null,fc=0,ec=0;
const LATS='39.29,39.65,39.41,38.98,38.36,39.70,38.34,38.53,39.20';
const LONS='-76.61,-78.76,-77.41,-76.49,-75.60,-77.72,-75.08,-76.58,-76.86';
async function poll(){try{
const url=`https://customer-api.open-meteo.com/v1/forecast?apikey=${OM_KEY}&latitude=${LATS}&longitude=${LONS}&hourly=precipitation_probability,precipitation,rain,showers,snowfall,snow_depth,freezing_level_height,weather_code&daily=precipitation_sum,rain_sum,snowfall_sum,precipitation_hours,precipitation_probability_max,weather_code,snowfall_water_equivalent_sum&temperature_unit=fahrenheit&wind_speed_unit=mph&precipitation_unit=inch&timezone=America/New_York&forecast_days=7`;
const r=await fetch(url,{cache:'no-store'});if(!r.ok)throw new Error(r.status);
const d=await r.json();const names=['Baltimore','Cumberland','Frederick','Annapolis','Salisbury','Hagerstown','Ocean City','Prince Frederick','Columbia'];
const arr=Array.isArray(d)?d:[d];cache=arr.map((v,i)=>({name:names[i],...v}));
lf=new Date().toISOString();fc++;}catch(e){ec++;}}
poll();setInterval(poll,900000);
a.get('/',(q,r)=>r.json(cache||[]));a.get('/status',(q,r)=>r.json({service:'mwn-precip-detail',lastFetch:lf,fetchCount:fc,errorCount:ec}));
a.listen(P,()=>console.log('mwn-precip-detail on '+P));
