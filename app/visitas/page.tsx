'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

type SessionData = {
  id: string
  start_time: string
  end_time: string
  spots_left: number
  courses: {
    title: string
    instructor: string
    price: number
    type: string
  }
}

export default function VisitasPage() {
  const [sessions, setSessions] = useState<SessionData[]>([])
  const [loading, setLoading] = useState(true)
  const [user, setUser] = useState<any>(null)
  const [bookingLoading, setBookingLoading] = useState<string | null>(null)
  
  const supabase = createClient()
  const router = useRouter()

  useEffect(() => {
    const fetchData = async () => {
      // 1. Verificar si hay usuario logueado
      const { data: { user } } = await supabase.auth.getUser()
      setUser(user)

      // 2. Traer las sesiones abiertas junto con los datos del curso
      const { data, error } = await supabase
        .from('sessions')
        .select(`
          id, start_time, end_time, spots_left,
          courses ( title, instructor, price, type )
        `)
        .eq('status', 'open')
        .gt('spots_left', 0)
        .order('start_time', { ascending: true })

      if (data) setSessions(data as any)
      setLoading(false)
    }
    fetchData()
  }, [supabase])

  const handleReservar = async (sessionId: string) => {
    if (!user) {
      router.push('/login')
      return
    }

    setBookingLoading(sessionId)

    // Por ahora creamos la reserva con pago en efectivo por defecto
    const { error } = await supabase
      .from('bookings')
      .insert({
        session_id: sessionId,
        user_id: user.id,
        payment_method: 'cash',
        status: 'pending'
      })

    if (error) {
      alert("Error al reservar: " + error.message)
    } else {
      // Restamos un cupo a la sesión
      const { data: session } = await supabase.from('sessions').select('spots_left').eq('id', sessionId).single()
      if (session && session.spots_left > 0) {
        await supabase.from('sessions').update({ spots_left: session.spots_left - 1 }).eq('id', sessionId)
      }

      alert("¡Reserva exitosa! Tu cupo está separado. Recuerda pagar en efectivo al llegar.")
      // Recargamos la lista visualmente
      setSessions(sessions.map(s => s.id === sessionId ? { ...s, spots_left: s.spots_left - 1 } : s))
    }
    setBookingLoading(null)
  }

  if (loading) return <div className="p-8 text-center mt-20 text-black">Cargando visitas...</div>

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800">Próximas Experiencias de Cocina</h1>
          <Link href="/" className="text-green-600 hover:underline">Volver al inicio</Link>
        </div>

        {sessions.length === 0 ? (
          <p className="text-gray-600 bg-white p-6 rounded shadow border">No hay visitas disponibles en este momento. ¡Vuelve pronto!</p>
        ) : (
          <div className="grid gap-6">
            {sessions.map((session) => (
              <div key={session.id} className="bg-white p-6 rounded-lg shadow border border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-green-600 bg-green-50 px-2 py-1 rounded">
                    {session.courses.type}
                  </span>
                  <h2 className="text-xl font-bold text-gray-800 mt-2">{session.courses.title}</h2>
                  <p className="text-gray-600 text-sm mt-1">Con: {session.courses.instructor}</p>
                  <p className="text-gray-500 text-sm mt-2">
                    📅 {new Date(session.start_time).toLocaleDateString('es-CO', { weekday: 'long', day: 'numeric', month: 'long' })} <br/>
                    🕒 {new Date(session.start_time).toLocaleTimeString('es-CO', { hour: '2-digit', minute: '2-digit' })} - {new Date(session.end_time).toLocaleTimeString('es-CO', { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
                
                <div className="text-right flex flex-col items-end">
                  <p className="text-2xl font-bold text-gray-800 mb-2">${session.courses.price.toLocaleString('es-CO')}</p>
                  <p className="text-sm text-gray-500 mb-4">Cupos disponibles: {session.spots_left}</p>
                  
                  <div className="flex gap-2">
                    <button 
                      onClick={() => handleReservar(session.id)}
                      disabled={bookingLoading === session.id}
                      className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 disabled:opacity-50"
                    >
                      {bookingLoading === session.id ? 'Reservando...' : 'Agendar (Pago en sede)'}
                    </button>
                    
                    <button className="border border-green-600 text-green-600 px-4 py-2 rounded hover:bg-green-50">
                      Pagar Online
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}