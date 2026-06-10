'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Plane, Calendar, Clock, Eye, Trash2 } from 'lucide-react'
import type { FlightRecord } from '@/types'

interface Props {
  flights: FlightRecord[]
  onDelete?: (id: string) => void
}

export default function FlightTable({ flights, onDelete }: Props) {
  if (flights.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <Plane className="mb-3 h-12 w-12 text-muted" />
        <p className="text-lg font-medium text-muted">Belum ada flight records</p>
        <p className="mt-1 text-sm text-muted">Mulai dengan menambahkan penerbangan pertama</p>
        <Link
          href="/flights/create"
          className="mt-4 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-background transition-all hover:bg-primary/90"
        >
          Tambah Penerbangan
        </Link>
      </div>
    )
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead>
          <tr className="border-b border-border text-xs uppercase tracking-wider text-muted">
            <th className="pb-3 pr-4 font-medium">Pilot</th>
            <th className="pb-3 pr-4 font-medium">Tanggal</th>
            <th className="pb-3 pr-4 font-medium">Durasi</th>
            <th className="hidden pb-3 pr-4 font-medium md:table-cell">Peralatan</th>
            <th className="hidden pb-3 pr-4 font-medium sm:table-cell">Ketinggian</th>
            <th className="pb-3 font-medium">Aksi</th>
          </tr>
        </thead>
        <tbody>
          {flights.map((flight, i) => (
            <motion.tr
              key={flight.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.03 }}
              className="border-b border-border/50 transition-colors hover:bg-card-hover"
            >
              <td className="py-3 pr-4">
                <div className="flex items-center gap-2">
                  <Plane className="h-4 w-4 text-primary" />
                  <span className="font-medium text-foreground">{flight.pilot_name}</span>
                </div>
                {flight.passenger_name && (
                  <span className="ml-6 text-xs text-muted">+ {flight.passenger_name}</span>
                )}
              </td>
              <td className="whitespace-nowrap py-3 pr-4">
                <div className="flex items-center gap-1.5 text-foreground">
                  <Calendar className="h-3.5 w-3.5 text-muted" />
                  {flight.flight_date}
                </div>
                {flight.flight_time && (
                  <div className="ml-5 flex items-center gap-1.5 text-xs text-muted">
                    <Clock className="h-3 w-3" />
                    {flight.flight_time}
                  </div>
                )}
              </td>
              <td className="py-3 pr-4 text-foreground">{flight.duration_minutes} mnt</td>
              <td className="hidden py-3 pr-4 text-foreground md:table-cell">{flight.equipment ?? '-'}</td>
              <td className="hidden py-3 pr-4 text-foreground sm:table-cell">
                {flight.max_altitude_meters ? `${flight.max_altitude_meters} m` : '-'}
              </td>
              <td className="py-3">
                <div className="flex items-center gap-1">
                  <Link
                    href={`/flights/${flight.id}`}
                    className="rounded-lg p-1.5 text-muted transition-colors hover:bg-background hover:text-foreground"
                  >
                    <Eye className="h-4 w-4" />
                  </Link>
                  {onDelete && (
                    <button
                      onClick={() => onDelete(flight.id)}
                      className="rounded-lg p-1.5 text-muted transition-colors hover:bg-red-500/20 hover:text-red-400"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </td>
            </motion.tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
