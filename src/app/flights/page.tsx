'use client'

import { useEffect, useState, useCallback } from 'react'
import { motion } from 'framer-motion'
import { Plane, Plus, RefreshCw, Search } from 'lucide-react'
import Link from 'next/link'
import { getFlights, deleteFlight } from '@/lib/supabase'
import FlightTable from '@/components/FlightTable'
import type { FlightRecord } from '@/types'

export default function FlightsPage() {
  const [flights, setFlights] = useState<FlightRecord[]>([])
  const [filtered, setFiltered] = useState<FlightRecord[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [error, setError] = useState('')

  const load = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const data = await getFlights()
      setFlights(data)
      setFiltered(data)
    } catch {
      setError('Gagal memuat data. Pastikan Supabase sudah dikonfigurasi.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    load()
  }, [load])

  useEffect(() => {
    const q = search.toLowerCase()
    setFiltered(
      flights.filter(
        (f) =>
          f.pilot_name.toLowerCase().includes(q) ||
          (f.passenger_name?.toLowerCase() ?? '').includes(q) ||
          f.flight_date.includes(q)
      )
    )
  }, [search, flights])

  const handleDelete = async (id: string) => {
    if (!confirm('Yakin ingin menghapus record ini?')) return
    try {
      await deleteFlight(id)
      setFlights((prev) => prev.filter((f) => f.id !== id))
    } catch {
      alert('Gagal menghapus data')
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="flex items-center gap-2 text-2xl font-bold text-foreground">
            <Plane className="h-6 w-6 text-primary" />
            Flight Records
          </h1>
          <p className="text-sm text-muted">Semua data penerbangan paralayang & gantole</p>
        </div>
        <Link
          href="/flights/create"
          className="flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-background transition-all hover:bg-primary/90"
        >
          <Plus className="h-4 w-4" />
          Tambah
        </Link>
      </div>

      <div className="flex items-center gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari pilot, penumpang, atau tanggal..."
            className="w-full rounded-xl border border-border bg-card py-2.5 pl-10 pr-4 text-sm text-foreground placeholder-muted outline-none transition-all focus:border-primary focus:ring-1 focus:ring-primary"
          />
        </div>
        <button
          onClick={load}
          disabled={loading}
          className="rounded-xl border border-border p-2.5 text-muted transition-colors hover:bg-card-hover hover:text-foreground"
        >
          <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
        </button>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-2xl border border-border bg-card p-5"
      >
        {error ? (
          <p className="text-sm text-yellow-400">{error}</p>
        ) : loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
          </div>
        ) : (
          <FlightTable flights={filtered} onDelete={handleDelete} />
        )}
      </motion.div>
    </div>
  )
}
