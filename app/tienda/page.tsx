'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import Link from 'next/link'

export default function TiendaPage() {
  const [products, setProducts] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [cart, setCart] = useState<any[]>([])
  const supabase = createClient()

  useEffect(() => {
    // Cargar productos
    const fetchProducts = async () => {
      const { data } = await supabase.from('products').select('*').gt('stock', 0)
      if (data) setProducts(data)
      setLoading(false)
    }
    fetchProducts()

    // Cargar carrito guardado en el navegador
    const savedCart = localStorage.getItem('raiz_cart')
    if (savedCart) setCart(JSON.parse(savedCart))
  }, [])

  const addToCart = (product: any) => {
    const existingItem = cart.find(item => item.id === product.id)
    let newCart = []

    if (existingItem) {
      if (existingItem.quantity < product.stock) {
        newCart = cart.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        )
      } else {
        alert("No hay más stock disponible de este producto.")
        return
      }
    } else {
      newCart = [...cart, { ...product, quantity: 1 }]
    }

    setCart(newCart)
    localStorage.setItem('raiz_cart', JSON.stringify(newCart))
    alert("Producto agregado al carrito")
  }

  const cartTotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0)
  const cartItemsCount = cart.reduce((total, item) => total + item.quantity, 0)

  if (loading) return <div className="p-8 text-center mt-20 text-black">Cargando tienda...</div>

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">Tienda de Productos Naturales</h1>
            <p className="text-gray-500 mt-2">Lleva a casa lo mejor de nuestra cocina.</p>
          </div>
          <div className="flex gap-4 items-center">
            <Link href="/" className="text-green-600 hover:underline">Inicio</Link>
            <div className="bg-white px-4 py-2 rounded shadow border flex items-center gap-2">
              <span className="text-lg">🛒</span>
              <span className="font-bold text-gray-800">{cartItemsCount} items</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map(product => (
            <div key={product.id} className="bg-white rounded-lg shadow border overflow-hidden flex flex-col hover:shadow-md transition">
              <img src={product.image_url} alt={product.name} className="h-48 w-full object-cover" />
              <div className="p-4 flex flex-col flex-grow">
                <h3 className="font-bold text-lg text-gray-800 mb-1">{product.name}</h3>
                <p className="text-gray-500 text-sm mb-4 flex-grow">{product.description}</p>
                <div className="flex justify-between items-center mt-auto">
                  <span className="text-xl font-bold text-gray-800">${product.price.toLocaleString('es-CO')}</span>
                  <button 
                    onClick={() => addToCart(product)}
                    className="bg-green-600 text-white px-3 py-2 rounded hover:bg-green-700 text-sm"
                  >
                    Agregar
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Barra flotante del carrito (solo aparece si hay items) */}
        {cartItemsCount > 0 && (
          <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white px-6 py-4 rounded-full shadow-2xl flex items-center gap-6 z-50">
            <span className="font-medium">Total: ${cartTotal.toLocaleString('es-CO')}</span>
            <Link href="/checkout" className="bg-green-500 hover:bg-green-400 text-white px-6 py-2 rounded-full font-bold transition">
              Ir a Pagar
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}