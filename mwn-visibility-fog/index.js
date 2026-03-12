const e=require('express'),c=require('cors'),a=e();a.use(c());const P=3268;
const OM_KEY=process.env.OM_KEY||require('fs').readFileSync('/opt/mwn/.om-key','utf8').trim();
let cache=null,lf=null,fc=0,ec=0;
const LATS='39.29,39.41,38.98,38.36,38.34,39.70,39.65,39.20,38.53';
const LONS='-76.61,-77.41,-76.49,-75.60,-75.08,-77.72,-78.76,-76.86,-76.58';
async function poll(){try{
const url=`https://customer-api.open-meteo.com/v1/forecast?apikey=${OM_KEY}&latitude=${LATS}&longitude=${LONS}&hourly=visibility,relative_humidity_2m,dew_point_2m,temperature_2m,wind_speed_10m,cloud_cover_low&temperature_unit=fahrenheit&wind_speed_unit=mph&timezone=America/New_York&forecast_days=3&models=hrrr_conus`;
const r=await fetch(url,{cache:'no-store'});if(!r.ok)throw new Error(r.status);
const d=await r.json();const names=['Baltimore','Frederick','Annapolis','Salisbury','Ocean City','Hagerstown','Cumberland','Columbia','Prince Frederick'];
const arr=Array.isArray(d)?d:[d];cache=arr.map((v,i)=>({name:names[i],...v}));
lf=new Date().toISOString();fc++;}catch(e){ec++;}}
poll();setInterval(poll,900000);
a.get('/',(q,r)=>r.json(cache||[]));a.get('/status',(q,r)=>r.json({service:'mwn-visibility-fog',lastFetch:lf,fetchCount:fc,errorCount:ec}));
a.listen(P,()=>console.log('mwn-visibility-fog on '+P));
