'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { Save, ArrowLeft, Loader2 } from 'lucide-react'
import Link from 'next/link'
import type { FlightRecord, FlightRecordInput } from '@/types'

interface Props {
  initialData?: FlightRecord
  onSubmit: (data: FlightRecordInput) => Promise<void>
  mode: 'create' | 'edit'
}

export default function FlightForm({ initialData, onSubmit, mode }: Props) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const [form, setForm] = useState<FlightRecordInput>({
    pilot_name: initialData?.pilot_name ?? '',
    passenger_name: initialData?.passenger_name ?? '',
    flight_date: initialData?.flight_date ?? '',
    flight_time: initialData?.flight_time ?? '',
    duration_minutes: initialData?.duration_minutes ?? 0,
    max_altitude_meters: initialData?.max_altitude_meters ?? null,
    equipment: initialData?.equipment ?? '',
    weather_condition: initialData?.weather_condition ?? '',
    notes: initialData?.notes ?? '',
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      await onSubmit(form)
      router.push('/flights')
      router.refresh()
    } catch {
      setError('Gagal menyimpan data. Silakan coba lagi.')
    } finally {
      setLoading(false)
    }
  }

  const update = (key: keyof FlightRecordInput, value: string | number | null) => {
    setForm((prev) => ({ ...prev, [key]: value }))
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="mx-auto max-w-2xl"
    >
      <div className="mb-6 flex items-center gap-3">
        <Link
          href="/flights"
          className="rounded-lg p-2 text-muted transition-colors hover:bg-card-hover hover:text-foreground"
        >
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <h1 className="text-2xl font-bold text-foreground">
          {mode === 'create' ? 'Tambah Penerbangan Baru' : 'Edit Penerbangan'}
        </h1>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5 rounded-2xl border border-border bg-card p-6">
        {error && (
          <div className="rounded-xl bg-red-500/20 px-4 py-3 text-sm text-red-400">{error}</div>
        )}

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-foreground">Nama Pilot *</label>
            <input
              type="text"
              required
              value={form.pilot_name}
              onChange={(e) => update('pilot_name', e.target.value)}
              className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm text-foreground placeholder-muted outline-none transition-all focus:border-primary focus:ring-1 focus:ring-primary"
              placeholder="Nama pilot"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-foreground">Nama Penumpang</label>
            <input
              type="text"
              value={form.passenger_name ?? ''}
              onChange={(e) => update('passenger_name', e.target.value || null)}
              className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm text-foreground placeholder-muted outline-none transition-all focus:border-primary focus:ring-1 focus:ring-primary"
              placeholder="Nama penumpang (opsional)"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-foreground">Tanggal *</label>
            <input
              type="date"
              required
              value={form.flight_date}
              onChange={(e) => update('flight_date', e.target.value)}
              className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm text-foreground outline-none transition-all focus:border-primary focus:ring-1 focus:ring-primary"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-foreground">Jam Terbang</label>
            <input
              type="time"
              value={form.flight_time ?? ''}
              onChange={(e) => update('flight_time', e.target.value || null)}
              className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm text-foreground outline-none transition-all focus:border-primary focus:ring-1 focus:ring-primary"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-foreground">Durasi (menit) *</label>
            <input
              type="number"
              required
              min={1}
              value={form.duration_minutes}
              onChange={(e) => update('duration_minutes', parseInt(e.target.value) || 0)}
              className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm text-foreground outline-none transition-all focus:border-primary focus:ring-1 focus:ring-primary"
              placeholder="Durasi dalam menit"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-foreground">Ketinggian Maks (m)</label>
            <input
              type="number"
              min={0}
              value={form.max_altitude_meters ?? ''}
              onChange={(e) => update('max_altitude_meters', e.target.value ? parseInt(e.target.value) : null)}
              className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm text-foreground outline-none transition-all focus:border-primary focus:ring-1 focus:ring-primary"
              placeholder="Ketinggian maksimal"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-foreground">Peralatan</label>
            <input
              type="text"
              value={form.equipment ?? ''}
              onChange={(e) => update('equipment', e.target.value || null)}
              className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm text-foreground placeholder-muted outline-none transition-all focus:border-primary focus:ring-1 focus:ring-primary"
              placeholder="Jenis peralatan"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-foreground">Kondisi Cuaca</label>
            <input
              type="text"
              value={form.weather_condition ?? ''}
              onChange={(e) => update('weather_condition', e.target.value || null)}
              className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm text-foreground placeholder-muted outline-none transition-all focus:border-primary focus:ring-1 focus:ring-primary"
              placeholder="Kondisi cuaca saat terbang"
            />
          </div>
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium text-foreground">Catatan</label>
          <textarea
            value={form.notes ?? ''}
            onChange={(e) => update('notes', e.target.value || null)}
            rows={3}
            className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm text-foreground placeholder-muted outline-none transition-all focus:border-primary focus:ring-1 focus:ring-primary"
            placeholder="Catatan tambahan..."
          />
        </div>

        <div className="flex items-center justify-end gap-3">
          <Link
            href="/flights"
            className="rounded-xl px-5 py-2.5 text-sm font-medium text-muted transition-colors hover:bg-card-hover hover:text-foreground"
          >
            Batal
          </Link>
          <button
            type="submit"
            disabled={loading}
            className="flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-background transition-all hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Save className="h-4 w-4" />
            )}
            {mode === 'create' ? 'Simpan' : 'Update'}
          </button>
        </div>
      </form>
    </motion.div>
  )
}
