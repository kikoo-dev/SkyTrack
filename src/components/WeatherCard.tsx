'use client'

import { motion } from 'framer-motion'
import {
  Thermometer,
  Droplets,
  ThermometerSun,
  Cloud,
  CloudRain,
  Gauge,
  RefreshCw,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import { fetchWeatherData } from '@/lib/openMeteo'
import { getWeatherDescription } from '@/types'
import type { WeatherData } from '@/types'

export default function WeatherCard() {
  const [data, setData] = useState<WeatherData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const load = async () => {
    setLoading(true)
    setError('')
    try {
      const d = await fetchWeatherData()
      setData(d)
    } catch {
      setError('Gagal memuat data cuaca')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
    const interval = setInterval(load, 5 * 60 * 1000)
    return () => clearInterval(interval)
  }, [])

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="rounded-2xl border border-border bg-card p-5"
    >
      <div className="mb-4 flex items-center justify-between">
        <h2 className="flex items-center gap-2 text-lg font-semibold text-foreground">
          <Cloud className="h-5 w-5 text-primary" />
          Cuaca Saat Ini
        </h2>
        <button
          onClick={load}
          disabled={loading}
          className="rounded-lg p-2 text-muted transition-colors hover:bg-card-hover hover:text-foreground"
        >
          <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
        </button>
      </div>

      {error ? (
        <p className="text-sm text-red-400">{error}</p>
      ) : !data ? (
        <div className="flex items-center justify-center py-8">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          <div className="rounded-xl bg-background/50 p-3">
            <div className="flex items-center gap-1.5 text-xs text-muted">
              <Thermometer className="h-3.5 w-3.5" />
              Suhu
            </div>
            <p className="mt-1 text-lg font-bold text-foreground">{data.temperature}°C</p>
          </div>
          <div className="rounded-xl bg-background/50 p-3">
            <div className="flex items-center gap-1.5 text-xs text-muted">
              <ThermometerSun className="h-3.5 w-3.5" />
              Terasa
            </div>
            <p className="mt-1 text-lg font-bold text-foreground">{data.apparentTemperature}°C</p>
          </div>
          <div className="rounded-xl bg-background/50 p-3">
            <div className="flex items-center gap-1.5 text-xs text-muted">
              <Droplets className="h-3.5 w-3.5" />
              Kelembaban
            </div>
            <p className="mt-1 text-lg font-bold text-foreground">{data.humidity}%</p>
          </div>
          <div className="rounded-xl bg-background/50 p-3">
            <div className="flex items-center gap-1.5 text-xs text-muted">
              <CloudRain className="h-3.5 w-3.5" />
              Presipitasi
            </div>
            <p className="mt-1 text-lg font-bold text-foreground">{data.precipitation} mm</p>
          </div>
          <div className="rounded-xl bg-background/50 p-3">
            <div className="flex items-center gap-1.5 text-xs text-muted">
              <Cloud className="h-3.5 w-3.5" />
              Kondisi
            </div>
            <p className="mt-1 text-sm font-bold text-foreground">{getWeatherDescription(data.weatherCode)}</p>
          </div>
          <div className="rounded-xl bg-background/50 p-3">
            <div className="flex items-center gap-1.5 text-xs text-muted">
              <Gauge className="h-3.5 w-3.5" />
              Tekanan
            </div>
            <p className="mt-1 text-lg font-bold text-foreground">{data.pressure} hPa</p>
          </div>
          <div className="col-span-2 rounded-xl bg-background/50 p-3 sm:col-span-3">
            <div className="flex items-center gap-1.5 text-xs text-muted">
              <Cloud className="h-3.5 w-3.5" />
              Tutupan Awan
            </div>
            <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-border">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${data.cloudCover}%` }}
                transition={{ duration: 1, ease: 'easeOut' }}
                className="h-full rounded-full bg-gradient-to-r from-primary to-secondary"
              />
            </div>
            <p className="mt-1 text-right text-xs text-muted">{data.cloudCover}%</p>
          </div>
        </div>
      )}
    </motion.div>
  )
}
