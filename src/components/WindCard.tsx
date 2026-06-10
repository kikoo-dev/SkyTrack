'use client'

import { motion } from 'framer-motion'
import { Wind, Compass, Gauge, RefreshCw } from 'lucide-react'
import { useEffect, useState } from 'react'
import { fetchWindData } from '@/lib/openMeteo'
import { getWindDirectionLabel } from '@/types'
import type { WindData } from '@/types'

export default function WindCard() {
  const [data, setData] = useState<WindData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const load = async () => {
    setLoading(true)
    setError('')
    try {
      const d = await fetchWindData()
      setData(d)
    } catch {
      setError('Gagal memuat data angin')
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
      transition={{ duration: 0.5, delay: 0.1 }}
      className="rounded-2xl border border-border bg-card p-5"
    >
      <div className="mb-4 flex items-center justify-between">
        <h2 className="flex items-center gap-2 text-lg font-semibold text-foreground">
          <Wind className="h-5 w-5 text-secondary" />
          Kondisi Angin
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
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-secondary border-t-transparent" />
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex items-center justify-center py-4">
            <motion.div
              animate={{ rotate: data.direction10m }}
              transition={{ duration: 1, ease: 'easeOut' }}
              className="flex h-24 w-24 items-center justify-center rounded-full border-2 border-secondary/30"
            >
              <Compass className="h-10 w-10 text-secondary" />
            </motion.div>
          </div>

          <div className="text-center">
            <p className="text-3xl font-bold text-foreground">{data.speed10m.toFixed(1)}</p>
            <p className="text-xs text-muted">km/jam</p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl bg-background/50 p-3">
              <div className="flex items-center gap-1.5 text-xs text-muted">
                <Compass className="h-3.5 w-3.5" />
                Arah
              </div>
              <p className="mt-1 text-sm font-bold text-foreground">
                {getWindDirectionLabel(data.direction10m)} ({data.direction10m}°)
              </p>
            </div>
            <div className="rounded-xl bg-background/50 p-3">
              <div className="flex items-center gap-1.5 text-xs text-muted">
                <Gauge className="h-3.5 w-3.5" />
                Gust
              </div>
              <p className="mt-1 text-lg font-bold text-foreground">{data.gusts10m.toFixed(1)} km/j</p>
            </div>
          </div>

          <div className="space-y-1.5">
            <p className="text-xs text-muted">Kecepatan Angin</p>
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-border">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${Math.min((data.speed10m / 50) * 100, 100)}%` }}
                transition={{ duration: 1, ease: 'easeOut' }}
                className="h-full rounded-full bg-gradient-to-r from-secondary to-accent"
              />
            </div>
            <div className="flex justify-between text-xs text-muted">
              <span>Tenang</span>
              <span>Kencang</span>
            </div>
          </div>
        </div>
      )}
    </motion.div>
  )
}
