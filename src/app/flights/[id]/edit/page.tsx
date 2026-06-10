'use client'

import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import { getFlightById, updateFlight } from '@/lib/supabase'
import FlightForm from '@/components/FlightForm'
import type { FlightRecord, FlightRecordInput } from '@/types'

export default function EditFlightPage() {
  const { id } = useParams<{ id: string }>()
  const [flight, setFlight] = useState<FlightRecord | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const load = async () => {
      try {
        const data = await getFlightById(id)
        setFlight(data)
      } catch {
        alert('Gagal memuat data')
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [id])

  const handleSubmit = async (data: FlightRecordInput) => {
    await updateFlight(id, data)
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="h-10 w-10 animate-spin rounded-full border-2 border-primary border-t-transparent" />
      </div>
    )
  }

  if (!flight) {
    return (
      <div className="rounded-2xl border border-border bg-card p-8 text-center">
        <p className="text-muted">Data tidak ditemukan</p>
      </div>
    )
  }

  return <FlightForm initialData={flight} onSubmit={handleSubmit} mode="edit" />
}
