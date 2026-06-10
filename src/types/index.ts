export interface FlightRecord {
  id: string
  pilot_name: string
  passenger_name: string | null
  flight_date: string
  flight_time: string | null
  duration_minutes: number
  max_altitude_meters: number | null
  equipment: string | null
  weather_condition: string | null
  notes: string | null
  created_at: string
}

export type FlightRecordInput = Omit<FlightRecord, 'id' | 'created_at'>

export interface WeatherData {
  temperature: number
  humidity: number
  apparentTemperature: number
  precipitation: number
  weatherCode: number
  cloudCover: number
  pressure: number
}

export interface WindData {
  speed10m: number
  direction10m: number
  gusts10m: number
}

export const WEATHER_CODES: Record<number, { label: string; icon: string }> = {
  0: { label: 'Cerah', icon: 'sun' },
  1: { label: 'Sebagian Cerah', icon: 'sun' },
  2: { label: 'Berawan', icon: 'cloud-sun' },
  3: { label: 'Mendung', icon: 'cloud' },
  45: { label: 'Berkabut', icon: 'cloud-fog' },
  48: { label: 'Kabut Beku', icon: 'cloud-fog' },
  51: { label: 'Gerimis Ringan', icon: 'cloud-drizzle' },
  53: { label: 'Gerimis Sedang', icon: 'cloud-drizzle' },
  55: { label: 'Gerimis Deras', icon: 'cloud-drizzle' },
  61: { label: 'Hujan Ringan', icon: 'cloud-rain' },
  63: { label: 'Hujan Sedang', icon: 'cloud-rain' },
  65: { label: 'Hujan Deras', icon: 'cloud-rain' },
  71: { label: 'Salju Ringan', icon: 'cloud-snow' },
  73: { label: 'Salju Sedang', icon: 'cloud-snow' },
  75: { label: 'Salju Deras', icon: 'cloud-snow' },
  80: { label: 'Hujan Badai Ringan', icon: 'cloud-rain' },
  81: { label: 'Hujan Badai Sedang', icon: 'cloud-rain' },
  82: { label: 'Hujan Badai Deras', icon: 'cloud-lightning' },
  95: { label: 'Badai Petir', icon: 'cloud-lightning' },
  96: { label: 'Badai Petir dengan Hujan Es', icon: 'cloud-lightning' },
  99: { label: 'Badai Petir dengan Hujan Es Deras', icon: 'cloud-lightning' },
}

export function getWindDirectionLabel(degrees: number): string {
  const directions = ['Utara', 'Timur Laut', 'Timur', 'Tenggara', 'Selatan', 'Barat Daya', 'Barat', 'Barat Laut']
  return directions[Math.round(degrees / 45) % 8]
}

export function getWeatherDescription(code: number): string {
  return WEATHER_CODES[code]?.label ?? 'Tidak diketahui'
}
