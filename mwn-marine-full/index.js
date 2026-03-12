const e=require('express'),c=require('cors'),a=e();a.use(c());const P=3277;
const OM_KEY=process.env.OM_KEY||require('fs').readFileSync('/opt/mwn/.om-key','utf8').trim();
let cache=null,lf=null,fc=0,ec=0;
const PTS=[{n:'Ocean City',lat:38.33,lon:-74.5},{n:'Virginia Beach',lat:36.85,lon:-75.5},{n:'Delaware Bay',lat:38.8,lon:-75.0},{n:'Chesapeake Mouth',lat:37.0,lon:-75.8},{n:'Atlantic City',lat:39.35,lon:-74.0},{n:'Cape Henlopen',lat:38.78,lon:-74.8}];
async function poll(){try{
const lats=PTS.map(p=>p.lat).join(',');const lons=PTS.map(p=>p.lon).join(',');
const url=`https://customer-marine-api.open-meteo.com/v1/marine?apikey=${OM_KEY}&latitude=${lats}&longitude=${lons}&hourly=wave_height,wave_direction,wave_period,wind_wave_height,wind_wave_direction,wind_wave_period,swell_wave_height,swell_wave_direction,swell_wave_period,ocean_current_velocity,ocean_current_direction&daily=wave_height_max,wave_direction_dominant,wave_period_max,wind_wave_height_max,swell_wave_height_max&timezone=America/New_York&forecast_days=7`;
const r=await fetch(url,{cache:'no-store'});if(!r.ok)throw new Error(r.status);
const d=await r.json();const arr=Array.isArray(d)?d:[d];cache=arr.map((v,i)=>({name:PTS[i].n,...v}));
lf=new Date().toISOString();fc++;}catch(e){ec++;}}
poll();setInterval(poll,3600000);
a.get('/',(q,r)=>r.json(cache||[]));a.get('/status',(q,r)=>r.json({service:'mwn-marine-full',lastFetch:lf,fetchCount:fc,errorCount:ec}));
a.listen(P,()=>console.log('mwn-marine-full on '+P));
