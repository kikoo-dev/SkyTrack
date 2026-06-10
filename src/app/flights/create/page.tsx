'use client'

import { createFlight } from '@/lib/supabase'
import FlightForm from '@/components/FlightForm'
import type { FlightRecordInput } from '@/types'

export default function CreateFlightPage() {
  const handleSubmit = async (data: FlightRecordInput) => {
    await createFlight(data)
  }

  return <FlightForm onSubmit={handleSubmit} mode="create" />
}
