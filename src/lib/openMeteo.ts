const BASE_URL = 'https://api.open-meteo.com/v1/forecast'

const CILILIN_LAT = -6.8833
const CILILIN_LON = 107.4333

export async function fetchWeatherData() {
  const url = `${BASE_URL}?latitude=${CILILIN_LAT}&longitude=${CILILIN_LON}&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,cloud_cover,pressure_msl&timezone=auto`

  const res = await fetch(url)
  if (!res.ok) throw new Error('Gagal mengambil data cuaca')

  const json = await res.json()
  const c = json.current

  return {
    temperature: c.temperature_2m,
    humidity: c.relative_humidity_2m,
    apparentTemperature: c.apparent_temperature,
    precipitation: c.precipitation,
    weatherCode: c.weather_code,
    cloudCover: c.cloud_cover,
    pressure: c.pressure_msl,
  } as import('@/types').WeatherData
}

export async function fetchWindData() {
  const url = `${BASE_URL}?latitude=${CILILIN_LAT}&longitude=${CILILIN_LON}&current=wind_speed_10m,wind_direction_10m,wind_gusts_10m&timezone=auto`

  const res = await fetch(url)
  if (!res.ok) throw new Error('Gagal mengambil data angin')

  const json = await res.json()
  const c = json.current

  return {
    speed10m: c.wind_speed_10m,
    direction10m: c.wind_direction_10m,
    gusts10m: c.wind_gusts_10m,
  } as import('@/types').WindData
}
