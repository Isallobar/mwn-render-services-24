const e=require('express'),c=require('cors'),a=e();a.use(c());const P=3283;
const OM_KEY=process.env.OM_KEY||require('fs').readFileSync('/opt/mwn/.om-key','utf8').trim();
let cache=null,lf=null,fc=0,ec=0;
const PTS=[
{n:'Baltimore',lat:39.29,lon:-76.61},{n:'Cumberland',lat:39.65,lon:-78.76},{n:'Frederick',lat:39.41,lon:-77.41},
{n:'Hagerstown',lat:39.70,lon:-77.72},{n:'Annapolis',lat:38.98,lon:-76.49},{n:'Salisbury',lat:38.36,lon:-75.60},
{n:'Ocean City',lat:38.34,lon:-75.08},{n:'Oakland',lat:39.41,lon:-79.41},{n:'Prince Frederick',lat:38.53,lon:-76.58},
{n:'Columbia',lat:39.20,lon:-76.86},{n:'Bel Air',lat:39.54,lon:-76.35},{n:'Elkton',lat:39.61,lon:-75.83},
{n:'Westminster',lat:39.58,lon:-77.00},{n:'Gaithersburg',lat:39.14,lon:-77.20},{n:'College Park',lat:38.99,lon:-76.94},
{n:'Easton',lat:38.77,lon:-76.08},{n:'Cambridge',lat:38.56,lon:-76.08},{n:'Denton',lat:38.88,lon:-75.83},
{n:'La Plata',lat:38.53,lon:-76.98},{n:'Lexington Park',lat:38.27,lon:-76.45},{n:'Chestertown',lat:39.21,lon:-76.07},
{n:'Pocomoke City',lat:38.08,lon:-75.57},{n:'Waldorf',lat:38.63,lon:-76.94},{n:'Thurmont',lat:39.62,lon:-77.34},
{n:'Hereford',lat:39.49,lon:-76.66},{n:'Frostburg',lat:39.66,lon:-78.93},{n:'Emmitsburg',lat:39.70,lon:-77.33},
{n:'Crisfield',lat:38.00,lon:-75.85},{n:'Rock Hall',lat:39.14,lon:-76.23},{n:'Hancock',lat:39.70,lon:-78.18}
];
async function poll(){try{
const lats=PTS.map(p=>p.lat).join(',');const lons=PTS.map(p=>p.lon).join(',');
const url=`https://customer-api.open-meteo.com/v1/forecast?apikey=${OM_KEY}&latitude=${lats}&longitude=${lons}&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,cloud_cover,wind_speed_10m,wind_direction_10m,wind_gusts_10m&daily=temperature_2m_max,temperature_2m_min,precipitation_sum,wind_speed_10m_max,weather_code,uv_index_max&temperature_unit=fahrenheit&wind_speed_unit=mph&precipitation_unit=inch&timezone=America/New_York&forecast_days=3&models=nbm_conus`;
const r=await fetch(url,{cache:'no-store'});if(!r.ok)throw new Error(r.status);
const d=await r.json();const arr=Array.isArray(d)?d:[d];cache=arr.map((v,i)=>({name:PTS[i].n,lat:PTS[i].lat,lon:PTS[i].lon,...v}));
lf=new Date().toISOString();fc++;}catch(e){ec++;}}
poll();setInterval(poll,600000);
a.get('/',(q,r)=>r.json(cache||[]));
a.get('/city/:name',(q,r)=>{const c2=(cache||[]).find(x=>x.name.toLowerCase()===q.params.name.toLowerCase());c2?r.json(c2):r.status(404).json({error:'not found'});});
a.get('/status',(q,r)=>r.json({service:'mwn-md-multipoint',lastFetch:lf,fetchCount:fc,errorCount:ec,cities:cache?.length||0}));
a.listen(P,()=>console.log('mwn-md-multipoint on '+P));
