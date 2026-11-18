/* =========================================================
   EXAMPLE DIRECTORY (used when Supabase isn't connected, and by
   scripts/make-seed.mjs to create supabase/seed.sql).
   Town and community centres are approximate real locations.
   Landmarks (except Adelaide city centre) and all services are
   generated examples placed around those centres.
   ========================================================= */
export const GEO = [
 ["Adelaide & suburbs", [
   ["Adelaide","city",[
     ["City centre",-34.9240,138.6000,null,false,[["Adelaide Railway Station",-34.9210,138.5960],["Rundle Mall",-34.9225,138.6035],["Hindley St (west end)",-34.9233,138.5960],["Victoria Square",-34.9285,138.6000],["Central Market",-34.9298,138.5965]]],
     ["Elizabeth",-34.7130,138.6690],
     ["Salisbury",-34.7590,138.6430],
     ["Port Adelaide",-34.8450,138.5040],
     ["Christies Beach",-35.1380,138.4720,null,true],
   ]],
 ]],
 ["Spencer Gulf & Yorke Peninsula", [
   ["Port Augusta","town",[
     ["Town centre",-32.4925,137.7650],
     ["Davenport community",-32.4740,137.8040,"remote"],
     ["Stirling North",-32.4810,137.8390,null,true],
     ["Port Augusta West",-32.4880,137.7470,null,true],
   ]],
   ["Whyalla","town",[["Whyalla centre",-33.0330,137.5830],["Whyalla Stuart",-33.0260,137.5320,null,true]]],
   ["Port Pirie","town",[["Port Pirie centre",-33.1858,138.0169]]],
   ["Point Pearce","remote",[["Point Pearce",-34.4180,137.4980]]],
 ]],
 ["Eyre Peninsula & Far West Coast", [
   ["Port Lincoln","town",[["Port Lincoln centre",-34.7230,135.8580]]],
   ["Ceduna","town",[["Ceduna centre",-32.1265,133.6745],["Koonibba",-31.8920,133.4250,"remote"]]],
   ["Yalata","remote",[["Yalata",-31.4800,131.8380]]],
   ["Oak Valley","remote",[["Oak Valley",-29.3960,130.7440]]],
 ]],
 ["Far North & APY Lands", [
   ["Coober Pedy","town",[["Coober Pedy centre",-29.0130,134.7545]]],
   ["Roxby Downs","town",[["Roxby Downs centre",-30.5600,136.8950],["Andamooka",-30.4480,137.1660,"remote"]]],
   ["Oodnadatta","remote",[["Oodnadatta",-27.5480,135.4470]]],
   ["APY Lands","remote",[
     ["Pukatja (Ernabella)",-26.2650,132.1320],["Umuwa",-26.2900,132.0300],["Amata",-26.1500,131.1600],
     ["Mimili",-27.0080,132.7020],["Indulkana",-26.9700,133.3050],
   ]],
 ]],
 ["Murray, Riverland & South East", [
   ["Murray Bridge","town",[["Murray Bridge centre",-35.1197,139.2734]]],
   ["Raukkan","remote",[["Raukkan",-35.5070,139.1430]]],
   ["Berri","town",[["Berri centre",-34.2820,140.6000],["Gerard community",-34.3520,140.4510,"remote"]]],
   ["Mount Gambier","town",[["Mount Gambier centre",-37.8290,140.7800]]],
 ]],
];

// Landmark templates: name, [east metres, north metres]
export const LM_T = {
  city:[["Train station",[-620,340]],["Shopping centre",[0,0]],["Library",[320,-240]],["Footy oval",[-380,-520]],["Primary school",[560,420]]],
  town:[["Main shops",[0,0]],["Post office",[190,80]],["Footy oval",[-460,390]],["Primary school",[530,-310]],["Visitor centre",[-320,-270]]],
  remote:[["Community store",[0,0]],["Community office",[130,60]],["School",[-190,170]],["Football oval",[240,-190]],["Church",[-150,-160]]],
};
// Service templates: cat, name pattern ({p}=place), org, offset, hours, building, tags
export const WD=[1,2,3,4,5];
export const SV_T = {
  city:[
    ["health","{p} Aboriginal Health Service","Aboriginal Community Controlled Health Service",[420,180],[WD,"08:30","17:00"],"low cream building with the red, black and yellow flag",["Aboriginal community controlled","Aboriginal Health Workers","Female staff available"]],
    ["money","{p} Services Australia","Centrelink & Medicare",[60,-140],[WD,"08:30","16:30"],"glass doors with the green sign",["Indigenous Call Centre phone on site"]],
    ["legal","{p} Aboriginal Legal Office","Free legal service",[-260,210],[WD,"09:00","17:00"],"upstairs office – ring the bell at the side door",["Aboriginal community controlled","Free"]],
    ["family","{p} Family & Housing Hub","Community service",[-520,-120],[[1,2,3,4],"09:00","16:00"],"brick building with the big mural",["Aboriginal staff","Yarning circles"]],
    ["jobs","{p} Job & Training Hub","Employment & TAFE help",[380,-420],[[1,2,3,4],"09:00","15:00"],"two-storey building with the car park out front",["Free","Help with licences"]],
    ["food","{p} Community Pantry","Free & low-cost food",[-120,460],[[2,4],"10:00","14:00"],"church hall with the blue roller door",["Free","No ID needed"]],
  ],
  town:[
    ["health","{p} Hospital","SA Health",[640,240],"24","building with the red EMERGENCY sign",["Aboriginal Liaison Officer","Interpreter on request"]],
    ["health","{p} Community Health Clinic","Aboriginal Community Controlled Health Service",[300,-180],[WD,"08:30","17:00"],"low cream building with the red, black and yellow flag",["Aboriginal community controlled","Aboriginal Health Workers","Female staff available"]],
    ["money","{p} Services Australia","Centrelink & Medicare",[-90,60],[WD,"08:30","16:30"],"glass doors with the green sign",["Indigenous Call Centre phone on site"]],
    ["legal","{p} Legal Help Office","Free legal service",[140,-60],[[2,4],"09:30","15:00"],"blue door next to the bank",["Free","Visiting lawyer"]],
    ["family","{p} Family Support Centre","Community service",[-410,-90],[WD,"09:00","16:00"],"brick building with the mural",["Aboriginal staff","Emergency relief"]],
    ["jobs","{p} TAFE & Job Help","Training & employment",[490,-470],[[1,2,3,4],"09:00","15:00"],"big building with the TAFE sign – use the side entrance",["Help with licences"]],
    ["food","{p} Store & Fuel","Store",[-200,520],[[0,1,2,3,4,5,6],"07:00","20:00"],"corner store with the fuel pumps",["Phone credit","Fuel"]],
  ],
  remote:[
    ["health","{p} Clinic","Remote health service",[-60,-130],"24","white building with the red cross – nurse on call after hours",["Aboriginal Health Workers","Female staff available"]],
    ["food","{p} Community Store","Store & fuel",[30,-20],[[1,2,3,4,5,6],"09:00","17:00"],"store with the fuel bowser out front",["Fuel","Phone credit"]],
    ["money","{p} Centrelink Agent","Remote Services Agent",[150,70],[[1,3,5],"10:00","14:00"],"inside the community office – ask at the front desk",["Free phone & computer"]],
    ["family","{p} Youth & Family Centre","Community service",[-230,90],[WD,"09:00","16:00"],"shed with the painted basketball court",["Aboriginal staff","Youth programs"]],
    ["legal","{p} Visiting Legal Service","Free legal service",[120,40],[[3],"10:00","15:00"],"meeting room at the community office",["Free","Visits Wednesdays"]],
  ],
};
export const SMALL = {city:[0,3,5], town:[1,6], remote:[0,1]};

export const VISIT_T = [["Eye health team","health"],["Dentist","health"],["Kids' hearing check","health"],["Centrelink remote team","money"],["Visiting lawyer","legal"],["Housing officer","family"],["Driver licence testing","jobs"],["Women's health nurse","health"]];

export function hash(str){let h=0;for(const c of str)h=(h*31+c.charCodeAt(0))|0;return Math.abs(h);}
function offset(lat,lon,[dx,dy],rot){const a=rot*Math.PI/180;const x=dx*Math.cos(a)-dy*Math.sin(a),y=dx*Math.sin(a)+dy*Math.cos(a);
  return {lat:+(lat+y/110570).toFixed(6), lon:+(lon+x/(111320*Math.cos(lat*Math.PI/180))).toFixed(6)};}

/** Builds flat tables (same shape as the Supabase tables). */
export function buildSeed(){
  const areas=[], landmarks=[], services=[], visits=[];
  let phoneN=100, sort=0;
  GEO.forEach(([region,towns])=>towns.forEach(([town,tkind,list])=>{
    list.forEach(([area,lat,lon,kOver,small,custom])=>{
      const kind=kOver||tkind, rot=hash(area)%360, key=town+"|"+area;
      const place=area==="Town centre"?town:area==="City centre"?"Adelaide City":area.replace(/ centre$| community$/,"");
      areas.push({key,region,town,area,kind,lat,lon,sort:sort++});
      const lms=custom?custom.map(([n,la,lo])=>({name:n,lat:la,lon:lo})):LM_T[kind].map(([n,o])=>({name:n,...offset(lat,lon,o,rot)}));
      lms.forEach((l,i)=>landmarks.push({id:key+"#"+i,area_key:key,name:l.name,lat:l.lat,lon:l.lon,sort:i}));
      SV_T[kind].forEach((t,i)=>{
        if(small&&!SMALL[kind].includes(i))return;
        const [cat,pat,org,o,hours,building,tags]=t;phoneN++;
        services.push({id:key+"$"+i,area_key:key,cat,name:pat.replace("{p}",place),org,hours,building,tags,
          phone:"08 0000 "+String(phoneN).padStart(4,"0"),side:(hash(key+i)%2)?"left":"right",...offset(lat,lon,o,rot)});
      });
      if(kind!=="city"){const h=hash(key);
        for(let k=0;k<2;k++){const t=VISIT_T[(h>>(k*3))%VISIT_T.length];
          visits.push({id:key+"~"+k,area_key:key,name:t[0],cat:t[1],day_offset:1+((h>>(k*5))%12),start_time:"09:00",end_time:"15:00",landmark_id:key+"#"+(lms.length>1?1:0)});}}
    });
  }));
  return {areas,landmarks,services,visits,directions:[]};
}
