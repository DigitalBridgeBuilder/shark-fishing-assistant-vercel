import { NextResponse } from 'next/server';

export async function GET(req){
  const { searchParams } = new URL(req.url);
  const dt = searchParams.get('dt') || new Date().toISOString();
  const data = [
    {id:'flagler', name:'Flagler Beach Pier', distMi:2.1, tideWindow:'3:10 PM–7:10 PM',
     swellFt:2.0, swellPeriod:10, windMph:7, windDir:'NNE', lightningMiles:30,
     also:['Tarpon • Peak','Redfish • Good','Bluefish • Good'], why:`Forecast for ${new Date(dt).toLocaleString()}. Simulated values.`, status:'good', reason:'Within limits', score:0.9 },
    {id:'ormond', name:'Ormond Beach North Access', distMi:6.3, tideWindow:'2:40 PM–6:40 PM',
     swellFt:3.2, swellPeriod:9, windMph:10, windDir:'ENE', lightningMiles:24,
     also:['Snook • Good','Jack crevalle • Good'], why:`Forecast for ${new Date(dt).toLocaleString()}. Simulated values.`, status:'good', reason:'Within limits', score:0.8 },
    {id:'palmcoast', name:'Jungle Hut Park', distMi:9.7, tideWindow:'3:55 PM–7:55 PM',
     swellFt:3.4, swellPeriod:10, windMph:9, windDir:'NE', lightningMiles:40,
     also:['Whiting • Good','Pompano • Rare'], why:`Forecast for ${new Date(dt).toLocaleString()}. Simulated values.`, status:'good', reason:'Within limits', score:0.78 }
  ];
  return NextResponse.json(data);
}
