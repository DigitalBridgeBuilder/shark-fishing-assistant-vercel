export function safetyStatus(data, limits){
  if(data.lightningMiles <= limits.lightningUnsafe) return {status:"bad", reason:"Lightning within 10 miles"};
  if(data.swellFt > limits.swellFt) return {status:"bad", reason:"Swell over limit"};
  if(data.windMph > limits.windMph) return {status:"bad", reason:"Wind over limit"};
  if(data.lightningMiles > limits.lightningUnsafe && data.lightningMiles <= limits.lightningCaution) return {status:"caution", reason:"Lightning 10–20 miles"};
  return {status:"good", reason:"Within limits"};
}
export function scoreSpot(data, limits, weights){
  const clamp01 = x => Math.max(0, Math.min(1, x));
  const swellScore = clamp01(1 - (data.swellFt / (limits.swellFt || 4)));
  const tideScore = clamp01(data.tideFit || 0);
  const windSpeedScore = clamp01(1 - (data.windMph / (limits.windMph || 15)));
  const windDirScore = clamp01(data.windDirScore || 0.6);
  const rainScore = clamp01(1 - (data.rainChance || 0));
  const airTempScore = clamp01(data.airTempScore || 0.7);
  const accessScore = clamp01(data.accessScore || 0.5);
  const t = swellScore*weights.swell + tideScore*weights.tide + windSpeedScore*weights.windSpeed +
            windDirScore*weights.windDir + rainScore*weights.rain + airTempScore*weights.airTemp +
            accessScore*weights.access;
  return Math.round(t*100)/100;
}
