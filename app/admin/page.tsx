import { Suspense } from 'react'
import { requireAdmin } from '@/lib/auth'
import { createClient } from '@/lib/supabase/server'
import Link from 'next/link'

// Componente separado que hace la consulta a Supabase
async function ReservasTable() {
  await requireAdmin()
  
  const supabase = await createClient()
  
  const { data: bookings } = await supabase
    .from('bookings')
    .select(`
      id, status, payment_method, created_at,
      sessions ( start_time, courses ( title ) )
    `)
    .order('created_at', { ascending: false })
    .limit(10)

  return (
    <div className="bg-white rounded-lg shadow border border-gray-200 overflow-hidden">
      <div className="p-4 border-b border-gray-200 bg-gray-50">
        <h2 className="text-lg font-semibold text-gray-800">Últimas Reservas</h2>
      </div>
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-gray-50 text-gray-600 text-sm border-b">
            <th className="p-4 font-medium">Curso</th>
            <th className="p-4 font-medium">Fecha de la visita</th>
            <th className="p-4 font-medium">Pago</th>
            <th className="p-4 font-medium">Estado</th>
          </tr>
        </thead>
        <tbody>
          {bookings?.map((b: any) => (
            <tr key={b.id} className="border-b last:border-0 hover:bg-gray-50">
              <td className="p-4 font-medium text-gray-800">{b.sessions?.courses?.title}</td>
              <td className="p-4 text-gray-600">
                {new Date(b.sessions?.start_time).toLocaleDateString('es-CO')}
              </td>
              <td className="p-4 text-gray-600 capitalize">{b.payment_method === 'cash' ? 'Efectivo' : 'Tarjeta'}</td>
              <td className="p-4">
                <span className={`px-2 py-1 rounded text-xs font-bold ${
                  b.status === 'paid' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                }`}>
                  {b.status === 'paid' ? 'Pagado' : 'Pendiente'}
                </span>
              </td>
            </tr>
          ))}
          {(!bookings || bookings.length === 0) && (
            <tr>
              <td colSpan={4} className="p-8 text-center text-gray-500">No hay reservas todavía.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  )
}

// Componente principal
export default function AdminPage() {
  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Panel de Administrador</h1>
        <p className="text-gray-600 mb-8">Gestiona las visitas y la tienda de RAIZ.</p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
          <div className="border border-gray-200 p-6 rounded-lg bg-white shadow-sm">
            <h2 className="text-xl font-semibold mb-2 text-gray-800">Agendamiento de Visitas</h2>
            <p className="text-sm text-gray-500 mb-4">Crea y gestiona los espacios para los cursos de cocina.</p>
            <Link href="/admin/visitas" className="inline-block bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">
              Crear Nueva Visita
            </Link>
          </div>

          <div className="border border-gray-200 p-6 rounded-lg bg-white shadow-sm">
            <h2 className="text-xl font-semibold mb-2 text-gray-800">Tienda</h2>
            <p className="text-sm text-gray-500 mb-4">Añade productos y revisa las ventas.</p>
            <Link href="/admin/productos" className="inline-block bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">
              Gestionar Productos
            </Link>
          </div>
        </div>

        <Suspense fallback={<div className="p-4 text-center text-gray-500">Cargando reservas...</div>}>
          <ReservasTable />
        </Suspense>
      </div>
    </div>
  )
}