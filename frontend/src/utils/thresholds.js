export function checkThreshold(data) {
  if (data.temperature > 35)
    return { message: "High Temperature Alert!", value: `${data.temperature}°C` };
  if (data.humidity > 80)
    return { message: "High Humidity Alert!", value: `${data.humidity}%` };
  if (data.air_quality > 200)
    return { message: "Poor Air Quality!", value: `${data.air_quality} AQI` };
  return null;
}
