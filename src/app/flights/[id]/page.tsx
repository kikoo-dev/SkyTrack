'use client'

import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import {
  Plane,
  Calendar,
  Clock,
  Timer,
  ArrowUp,
  Backpack,
  Cloud,
  FileText,
  ArrowLeft,
  Edit2,
  Trash2,
} from 'lucide-react'
import Link from 'next/link'
import { getFlightById, deleteFlight } from '@/lib/supabase'
import type { FlightRecord } from '@/types'

export default function FlightDetailPage() {
  const { id } = useParams<{ id: string }>()
  const router = useRouter()
  const [flight, setFlight] = useState<FlightRecord | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const load = async () => {
      try {
        const data = await getFlightById(id)
        setFlight(data)
      } catch {
        setError('Gagal memuat data penerbangan')
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [id])

  const handleDelete = async () => {
    if (!confirm('Yakin ingin menghapus record ini?')) return
    try {
      await deleteFlight(id)
      router.push('/flights')
      router.refresh()
    } catch {
      alert('Gagal menghapus data')
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="h-10 w-10 animate-spin rounded-full border-2 border-primary border-t-transparent" />
      </div>
    )
  }

  if (error || !flight) {
    return (
      <div className="rounded-2xl border border-border bg-card p-8 text-center">
        <p className="text-muted">{error || 'Data tidak ditemukan'}</p>
        <Link href="/flights" className="mt-4 inline-block text-sm text-primary hover:underline">
          Kembali ke daftar
        </Link>
      </div>
    )
  }

  const details = [
    { icon: Calendar, label: 'Tanggal', value: flight.flight_date },
    { icon: Clock, label: 'Jam', value: flight.flight_time ?? '-' },
    { icon: Timer, label: 'Durasi', value: `${flight.duration_minutes} menit` },
    {
      icon: ArrowUp,
      label: 'Ketinggian Maks',
      value: flight.max_altitude_meters ? `${flight.max_altitude_meters} m` : '-',
    },
    { icon: Backpack, label: 'Peralatan', value: flight.equipment ?? '-' },
    { icon: Cloud, label: 'Cuaca', value: flight.weather_condition ?? '-' },
  ]

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="mx-auto max-w-2xl"
    >
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link
            href="/flights"
            className="rounded-lg p-2 text-muted transition-colors hover:bg-card-hover hover:text-foreground"
          >
            <ArrowLeft className="h-5 w-5" />
          </Link>
          <h1 className="text-2xl font-bold text-foreground">Detail Penerbangan</h1>
        </div>
        <div className="flex items-center gap-2">
          <Link
            href={`/flights/${flight.id}/edit`}
            className="rounded-lg p-2 text-muted transition-colors hover:bg-card-hover hover:text-foreground"
          >
            <Edit2 className="h-4 w-4" />
          </Link>
          <button
            onClick={handleDelete}
            className="rounded-lg p-2 text-muted transition-colors hover:bg-red-500/20 hover:text-red-400"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="rounded-2xl border border-border bg-card p-6">
        <div className="mb-6 flex items-center gap-3 border-b border-border pb-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/20">
            <Plane className="h-6 w-6 text-primary" />
          </div>
          <div>
            <p className="text-lg font-bold text-foreground">{flight.pilot_name}</p>
            {flight.passenger_name && (
              <p className="text-sm text-muted">+ {flight.passenger_name}</p>
            )}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {details.map((d) => (
            <div key={d.label} className="rounded-xl bg-background/50 p-4">
              <div className="flex items-center gap-2 text-xs text-muted">
                <d.icon className="h-3.5 w-3.5" />
                {d.label}
              </div>
              <p className="mt-1 font-medium text-foreground">{d.value}</p>
            </div>
          ))}
        </div>

        {flight.notes && (
          <div className="mt-4 rounded-xl bg-background/50 p-4">
            <div className="flex items-center gap-2 text-xs text-muted">
              <FileText className="h-3.5 w-3.5" />
              Catatan
            </div>
            <p className="mt-1 whitespace-pre-wrap text-sm text-foreground">{flight.notes}</p>
          </div>
        )}
      </div>
    </motion.div>
  )
}
