const e=require('express'),c=require('cors'),a=e();a.use(c());const P=3262;
const OM_KEY=process.env.OM_KEY||require('fs').readFileSync('/opt/mwn/.om-key','utf8').trim();
let cache=null,lf=null,fc=0,ec=0;
const LEVELS=['1000','975','950','925','900','850','800','700','600','500','400','300','250','200','150','100'];
async function poll(){try{
const tempVars=LEVELS.map(l=>'temperature_'+l+'hPa').join(',');
const rhVars=LEVELS.map(l=>'relative_humidity_'+l+'hPa').join(',');
const windSpd=LEVELS.map(l=>'wind_speed_'+l+'hPa').join(',');
const windDir=LEVELS.map(l=>'wind_direction_'+l+'hPa').join(',');
const geoH=LEVELS.map(l=>'geopotential_height_'+l+'hPa').join(',');
const dewVars=LEVELS.map(l=>'dew_point_'+l+'hPa').join(',');
const url=`https://customer-api.open-meteo.com/v1/forecast?apikey=${OM_KEY}&latitude=39.29&longitude=-76.61&hourly=${tempVars},${rhVars},${windSpd},${windDir},${geoH},${dewVars}&temperature_unit=fahrenheit&wind_speed_unit=mph&timezone=America/New_York&forecast_days=3`;
const r=await fetch(url,{cache:'no-store'});if(!r.ok)throw new Error(r.status);
cache={levels:LEVELS,data:await r.json(),_mwn_label:'Sounding Profile Baltimore'};lf=new Date().toISOString();fc++;}catch(e){ec++;}}
poll();setInterval(poll,3600000);
a.get('/',(q,r)=>r.json(cache||{}));a.get('/status',(q,r)=>r.json({service:'mwn-sounding-profile',lastFetch:lf,fetchCount:fc,errorCount:ec}));
a.listen(P,()=>console.log('mwn-sounding-profile on '+P));
