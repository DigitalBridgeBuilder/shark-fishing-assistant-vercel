import { NextResponse } from 'next/server';

const demoNearMe = [
  {id:'flagler', name:'Flagler Beach Pier', distMi:2.1, tideWindow:'3:10 PM–7:10 PM',
   swellFt:2.6, swellPeriod:9, windMph:9, windDir:'NNE', lightningMiles:22,
   rainChance:0.1, airTempScore:0.8, accessScore:0.7,
   also:['Tarpon • Peak','Redfish • Good','Bluefish • Good'], why:'Clean swell under limit. Wind below 10 mph. Within tide window.', status:'good', reason:'Within limits', score:0.86 },
  {id:'ormond', name:'Ormond Beach North Access', distMi:6.3, tideWindow:'2:40 PM–6:40 PM',
   swellFt:3.8, swellPeriod:8, windMph:13, windDir:'ENE', lightningMiles:14,
   rainChance:0.2, airTempScore:0.75, accessScore:0.6,
   also:['Snook • Good','Jack crevalle • Good'], why:'Near the top of your swell limit. Still green for next 3 hours.', status:'good', reason:'Within limits', score:0.74 },
  {id:'matanzas', name:'Matanzas Inlet Bridge', distMi:18.4, tideWindow:'4:05 PM–8:05 PM',
   swellFt:3.0, swellPeriod:7, windMph:12, windDir:'E', lightningMiles:8,
   rainChance:0.15, airTempScore:0.72, accessScore:0.8,
   also:['Bluefish • Peak','Spanish mackerel • Good'], why:'Lightning within 10 miles. Marked Unsafe.', status:'bad', reason:'Lightning within 10 miles', score:0 },
  {id:'palmcoast', name:'Jungle Hut Park', distMi:9.7, tideWindow:'3:55 PM–7:55 PM',
   swellFt:4.6, swellPeriod:10, windMph:11, windDir:'NE', lightningMiles:27,
   rainChance:0.05, airTempScore:0.78, accessScore:0.65,
   also:['Whiting • Good','Pompano • Rare'], why:'Swell above 4 ft. Unsafe.', status:'bad', reason:'Swell over limit', score:0 }
];

export async function GET(){
  // Only return safe spots by default
  const green = demoNearMe.filter(s=>s.status==='good').sort((a,b)=>b.score-a.score).slice(0,4);
  return NextResponse.json(green);
}
