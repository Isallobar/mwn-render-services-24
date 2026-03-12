const e=require('express'),c=require('cors'),a=e();a.use(c());const P=3279;
const OM_KEY=process.env.OM_KEY||require('fs').readFileSync('/opt/mwn/.om-key','utf8').trim();
a.get('/',async(q,r)=>{const lat=q.query.lat||39.29,lon=q.query.lon||-76.61,start=q.query.start||'2024-01-01',end=q.query.end||'2024-12-31';
try{const url=`https://customer-archive-api.open-meteo.com/v1/archive?apikey=${OM_KEY}&latitude=${lat}&longitude=${lon}&start_date=${start}&end_date=${end}&daily=temperature_2m_max,temperature_2m_min,precipitation_sum,rain_sum,snowfall_sum,wind_speed_10m_max,wind_gusts_10m_max,sunshine_duration,precipitation_hours,weather_code&temperature_unit=fahrenheit&wind_speed_unit=mph&precipitation_unit=inch&timezone=America/New_York`;
const f=await fetch(url);r.json(await f.json());}catch(e){r.status(500).json({error:e.message});}});
a.get('/status',(q,r)=>r.json({service:'mwn-historical-lookup',status:'ok'}));
a.listen(P,()=>console.log('mwn-historical-lookup on '+P));
