import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ?? ''
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? ''

function getClient() {
  if (!supabaseUrl || !supabaseAnonKey) {
    throw new Error('Supabase belum dikonfigurasi. Atur NEXT_PUBLIC_SUPABASE_URL dan NEXT_PUBLIC_SUPABASE_ANON_KEY di .env.local')
  }
  return createClient(supabaseUrl, supabaseAnonKey)
}

export async function getFlights() {
  const { data, error } = await getClient()
    .from('flight_records')
    .select('*')
    .order('flight_date', { ascending: false })
  if (error) throw error
  return data as unknown as import('@/types').FlightRecord[]
}

export async function getFlightById(id: string) {
  const { data, error } = await getClient()
    .from('flight_records')
    .select('*')
    .eq('id', id)
    .single()
  if (error) throw error
  return data as unknown as import('@/types').FlightRecord
}

export async function createFlight(input: import('@/types').FlightRecordInput) {
  const { data, error } = await getClient()
    .from('flight_records')
    .insert(input)
    .select()
    .single()
  if (error) throw error
  return data as unknown as import('@/types').FlightRecord
}

export async function updateFlight(id: string, input: Partial<import('@/types').FlightRecordInput>) {
  const { data, error } = await getClient()
    .from('flight_records')
    .update(input)
    .eq('id', id)
    .select()
    .single()
  if (error) throw error
  return data as unknown as import('@/types').FlightRecord
}

export async function deleteFlight(id: string) {
  const { error } = await getClient()
    .from('flight_records')
    .delete()
    .eq('id', id)
  if (error) throw error
}
