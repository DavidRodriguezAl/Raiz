'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'

export default function CheckoutPage() {
  const [cart, setCart] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [processing, setProcessing] = useState(false)
  const [user, setUser] = useState<any>(null)
  const supabase = createClient()
  const router = useRouter()

  useEffect(() => {
    const savedCart = localStorage.getItem('raiz_cart')
    if (savedCart) setCart(JSON.parse(savedCart))
    
    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      setUser(user)
    }
    getUser()
    setLoading(false)
  }, [])

  const cartTotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0)

  const handlePagoEfectivo = async () => {
    if (!user) {
      router.push('/login')
      return
    }

    setProcessing(true)
    
    // 1. Crear la orden
    const { data: order, error: orderError } = await supabase
      .from('orders')
      .insert({ user_id: user.id, total: cartTotal, payment_method: 'cash', status: 'pending' })
      .select()
      .single()

    if (orderError) {
      alert("Error al crear la orden: " + orderError.message)
      setProcessing(false)
      return
    }

    // 2. Crear los items de la orden
    const orderItems = cart.map(item => ({
      order_id: order.id,
      product_id: item.id,
      quantity: item.quantity,
      price: item.price
    }))

    const { error: itemsError } = await supabase.from('order_items').insert(orderItems)

    if (itemsError) {
      alert("Error al guardar los items: " + itemsError.message)
      setProcessing(false)
      return
    }

    // 3. (Opcional) Restar stock de los productos
    for (const item of cart) {
      await supabase.from('products').update({ stock: item.stock - item.quantity }).eq('id', item.id)
    }

    // 4. Limpiar carrito y redirigir
    localStorage.removeItem('raiz_cart')
    alert("¡Orden creada con éxito! Recuerda pagar en efectivo al recoger tus productos.")
    router.push('/')
  }

  if (loading) return <div className="p-8 text-center mt-20 text-black">Cargando...</div>

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-8">
        <h1 className="text-2xl font-bold text-gray-800 mb-4">Tu carrito está vacío</h1>
        <Link href="/tienda" className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700">
          Volver a la tienda
        </Link>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">Finalizar Compra</h1>
        
        <div className="bg-white rounded-lg shadow border p-6 mb-8">
          <h2 className="text-xl font-semibold mb-4 border-b pb-2">Resumen de tu pedido</h2>
          <div className="space-y-4">
            {cart.map(item => (
              <div key={item.id} className="flex justify-between items-center border-b pb-4 last:border-0">
                <div className="flex items-center gap-4">
                  <img src={item.image_url} alt={item.name} className="w-16 h-16 object-cover rounded" />
                  <div>
                    <p className="font-bold text-gray-800">{item.name}</p>
                    <p className="text-sm text-gray-500">Cantidad: {item.quantity}</p>
                  </div>
                </div>
                <p className="font-semibold text-gray-800">${(item.price * item.quantity).toLocaleString('es-CO')}</p>
              </div>
            ))}
          </div>
          <div className="flex justify-between items-center mt-6 pt-4 border-t">
            <span className="text-xl font-bold text-gray-800">Total a Pagar:</span>
            <span className="text-2xl font-bold text-green-600">${cartTotal.toLocaleString('es-CO')}</span>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow border p-6">
          <h2 className="text-xl font-semibold mb-4">Método de Pago</h2>
          <div className="flex flex-col gap-4">
            <button 
              disabled={processing}
              className="bg-green-600 text-white py-3 rounded-lg font-bold hover:bg-green-700 transition disabled:opacity-50"
            >
              Pagar con Tarjeta (Stripe) - Próximamente
            </button>
            <button 
              onClick={handlePagoEfectivo}
              disabled={processing}
              className="border-2 border-green-600 text-green-600 py-3 rounded-lg font-bold hover:bg-green-50 transition disabled:opacity-50"
            >
              {processing ? 'Procesando...' : 'Pagar en Efectivo (Recoger en sede)'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}