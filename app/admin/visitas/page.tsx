'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'

export default function CrearVisitaPage() {
  const [title, setTitle] = useState('')
  const [type, setType] = useState('niños')
  const [instructor, setInstructor] = useState('')
  const [price, setPrice] = useState('')
  const [date, setDate] = useState('')
  const [startTime, setStartTime] = useState('')
  const [endTime, setEndTime] = useState('')
  const [loading, setLoading] = useState(false)
  const router = useRouter()
  const supabase = createClient()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    // 1. Crear el curso
    const { data: courseData, error: courseError } = await supabase
      .from('courses')
      .insert({ title, type, instructor, price: Number(price) })
      .select()
      .single()

    if (courseError) {
      alert("Error creando curso: " + courseError.message)
      setLoading(false)
      return
    }

    // 2. Crear el horario (sesión)
    const startDateTime = new Date(`${date}T${startTime}:00`).toISOString()
    const endDateTime = new Date(`${date}T${endTime}:00`).toISOString()

    const { error: sessionError } = await supabase
      .from('sessions')
      .insert({
        course_id: courseData.id,
        start_time: startDateTime,
        end_time: endDateTime,
        capacity: 10,
        spots_left: 10
      })

    if (sessionError) {
      alert("Error creando horario: " + sessionError.message)
    } else {
      alert("¡Visita creada con éxito!")
      router.push('/admin')
    }
    setLoading(false)
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-2xl font-bold mb-6 text-gray-800">Abrir Nueva Visita de Cocina</h1>
        <form onSubmit={handleSubmit} className="space-y-4 bg-white p-6 rounded shadow border">
          
          <div>
            <label className="block text-sm font-medium mb-1 text-gray-700">Nombre del Curso</label>
            <input type="text" required value={title} onChange={e => setTitle(e.target.value)} className="w-full border p-2 rounded text-black" placeholder="Ej: Cocina saludable para niños" />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1 text-gray-700">Público</label>
              <select value={type} onChange={e => setType(e.target.value)} className="w-full border p-2 rounded text-black">
                <option value="niños">Niños</option>
                <option value="adultos">Adultos</option>
                <option value="familias">Familias</option>
                <option value="colegios">Colegios</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1 text-gray-700">Instructor</label>
              <input type="text" required value={instructor} onChange={e => setInstructor(e.target.value)} className="w-full border p-2 rounded text-black" placeholder="Nombre del chef" />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1 text-gray-700">Precio (COP)</label>
            <input type="number" required value={price} onChange={e => setPrice(e.target.value)} className="w-full border p-2 rounded text-black" placeholder="Ej: 50000" />
          </div>

          <div className="grid grid-cols-3 gap-4 border-t pt-4 mt-4">
            <div>
              <label className="block text-sm font-medium mb-1 text-gray-700">Fecha</label>
              <input type="date" required value={date} onChange={e => setDate(e.target.value)} className="w-full border p-2 rounded text-black" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1 text-gray-700">Hora Inicio</label>
              <input type="time" required value={startTime} onChange={e => setStartTime(e.target.value)} className="w-full border p-2 rounded text-black" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1 text-gray-700">Hora Fin</label>
              <input type="time" required value={endTime} onChange={e => setEndTime(e.target.value)} className="w-full border p-2 rounded text-black" />
            </div>
          </div>

          <button disabled={loading} type="submit" className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700 mt-4">
            {loading ? 'Guardando...' : 'Crear Visita'}
          </button>
        </form>
      </div>
    </div>
  )
}