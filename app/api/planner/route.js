import { NextResponse } from 'next/server';

export async function GET(req){
  const { searchParams } = new URL(req.url);
  const q = searchParams.get('q') || 'Myrtle Beach, SC';
  const data = [
    {id:'mb1', name:'Myrtle Beach State Park Pier', distMi:3.2, tideWindow:'6:20 AM–10:20 AM',
     swellFt:3.0, swellPeriod:9, windMph:8, windDir:'NW', lightningMiles:26,
     also:['Tarpon • Good','Red drum • Peak','Bluefish • Good'], why:'Morning window aligns with high tide. Calm wind and manageable swell.', status:'good', reason:'Within limits', score:0.86 },
    {id:'mb2', name:'Apache Pier', distMi:7.5, tideWindow:'6:05 AM–10:05 AM',
     swellFt:3.7, swellPeriod:8, windMph:14, windDir:'N', lightningMiles:40,
     also:['Spanish mackerel • Good','Bluefish • Good'], why:'Wind under cap. Within tide window. Swell near limit.', status:'good', reason:'Within limits', score:0.8 }
  ];
  return NextResponse.json(data);
}
