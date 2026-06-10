'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { History, RefreshCw } from 'lucide-react'
import { getFlights } from '@/lib/supabase'
import FlightTable from './FlightTable'
import type { FlightRecord } from '@/types'

export default function RecentFlights() {
  const [flights, setFlights] = useState<FlightRecord[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const load = async () => {
    setLoading(true)
    setError('')
    try {
      const data = await getFlights()
      setFlights(data.slice(0, 10))
    } catch {
      setError('Gagal memuat data. Pastikan Supabase sudah dikonfigurasi.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [])

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="rounded-2xl border border-border bg-card p-5"
    >
      <div className="mb-4 flex items-center justify-between">
        <h2 className="flex items-center gap-2 text-lg font-semibold text-foreground">
          <History className="h-5 w-5 text-accent" />
          Penerbangan Terbaru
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
        <p className="text-sm text-yellow-400">{error}</p>
      ) : loading ? (
        <div className="flex items-center justify-center py-8">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-accent border-t-transparent" />
        </div>
      ) : (
        <FlightTable flights={flights} />
      )}
    </motion.div>
  )
}
