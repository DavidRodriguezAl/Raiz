'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import Link from 'next/link'

export default function AdminProductosPage() {
  const [name, setName] = useState('')
  const [price, setPrice] = useState('')
  const [stock, setStock] = useState('')
  const [description, setDescription] = useState('')
  const [imageUrl, setImageUrl] = useState('')
  const [loading, setLoading] = useState(false)
  const [products, setProducts] = useState<any[]>([])
  
  const supabase = createClient()

  useEffect(() => {
    fetchProducts()
  }, [])

  const fetchProducts = async () => {
    const { data } = await supabase.from('products').select('*').order('created_at', { ascending: false })
    if (data) setProducts(data)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    // Por ahora usaremos una URL de imagen genérica si no ponen una
    const finalImageUrl = imageUrl || 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=400'

    const { error } = await supabase.from('products').insert({
      name,
      price: Number(price),
      stock: Number(stock),
      description,
      image_url: finalImageUrl
    })

    if (error) {
      alert("Error creando producto: " + error.message)
    } else {
      alert("¡Producto agregado con éxito!")
      setName(''); setPrice(''); setStock(''); setDescription(''); setImageUrl('')
      fetchProducts()
    }
    setLoading(false)
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-5xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800">Gestionar Tienda</h1>
          <Link href="/admin" className="text-green-600 hover:underline">Volver al panel</Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Formulario para crear producto */}
          <div className="bg-white p-6 rounded shadow border h-fit">
            <h2 className="text-xl font-semibold mb-4">Añadir Producto</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1 text-gray-700">Nombre</label>
                <input type="text" required value={name} onChange={e => setName(e.target.value)} className="w-full border p-2 rounded text-black" placeholder="Ej: Miel orgánica" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1 text-gray-700">Precio (COP)</label>
                <input type="number" required value={price} onChange={e => setPrice(e.target.value)} className="w-full border p-2 rounded text-black" placeholder="Ej: 25000" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1 text-gray-700">Stock</label>
                <input type="number" required value={stock} onChange={e => setStock(e.target.value)} className="w-full border p-2 rounded text-black" placeholder="Ej: 10" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1 text-gray-700">URL de la Imagen</label>
                <input type="url" value={imageUrl} onChange={e => setImageUrl(e.target.value)} className="w-full border p-2 rounded text-black" placeholder="https://..." />
                <p className="text-xs text-gray-500 mt-1">Puedes dejar vacío para usar una imagen de prueba.</p>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1 text-gray-700">Descripción</label>
                <textarea value={description} onChange={e => setDescription(e.target.value)} className="w-full border p-2 rounded text-black" rows={3} placeholder="Descripción del producto..."></textarea>
              </div>
              <button disabled={loading} type="submit" className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700 mt-2">
                {loading ? 'Guardando...' : 'Guardar Producto'}
              </button>
            </form>
          </div>

          {/* Lista de productos existentes */}
          <div className="md:col-span-2">
            <h2 className="text-xl font-semibold mb-4">Productos en Tienda</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {products.map(product => (
                <div key={product.id} className="bg-white rounded shadow border overflow-hidden flex flex-col">
                  <img src={product.image_url} alt={product.name} className="h-40 w-full object-cover" />
                  <div className="p-4 flex flex-col flex-grow">
                    <h3 className="font-bold text-gray-800">{product.name}</h3>
                    <p className="text-green-600 font-semibold">${product.price.toLocaleString('es-CO')}</p>
                    <p className="text-sm text-gray-500 mt-auto">Stock: {product.stock}</p>
                  </div>
                </div>
              ))}
              {products.length === 0 && (
                <p className="text-gray-500 col-span-2">No hay productos creados todavía.</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}