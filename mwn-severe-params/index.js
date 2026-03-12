const e=require('express'),c=require('cors'),a=e();a.use(c());const P=3263;
const OM_KEY=process.env.OM_KEY||require('fs').readFileSync('/opt/mwn/.om-key','utf8').trim();
let cache=null,lf=null,fc=0,ec=0;
const LATS='39.29,39.65,39.41,38.98,38.36,39.70,38.53';
const LONS='-76.61,-78.76,-77.41,-76.49,-75.60,-77.72,-76.58';
async function poll(){try{
const url=`https://customer-api.open-meteo.com/v1/forecast?apikey=${OM_KEY}&latitude=${LATS}&longitude=${LONS}&hourly=cape,lifted_index,convective_inhibition,freezing_level_height,boundary_layer_height,wind_speed_10m,wind_gusts_10m,precipitation_probability,weather_code,temperature_2m,dew_point_2m,wind_shear_10m_to_500hPa&temperature_unit=fahrenheit&wind_speed_unit=mph&timezone=America/New_York&forecast_days=3&models=hrrr_conus`;
const r=await fetch(url,{cache:'no-store'});if(!r.ok)throw new Error(r.status);
const d=await r.json();const names=['Baltimore','Cumberland','Frederick','Annapolis','Salisbury','Hagerstown','Prince Frederick'];
const arr=Array.isArray(d)?d:[d];cache=arr.map((v,i)=>({name:names[i],...v}));
lf=new Date().toISOString();fc++;}catch(e){ec++;}}
poll();setInterval(poll,900000);
a.get('/',(q,r)=>r.json(cache||[]));a.get('/status',(q,r)=>r.json({service:'mwn-severe-params',lastFetch:lf,fetchCount:fc,errorCount:ec}));
a.listen(P,()=>console.log('mwn-severe-params on '+P));
