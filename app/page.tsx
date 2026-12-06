import Link from 'next/link'

export default function Home() {
  return (
    <div className="min-h-screen bg-[#fbfbfa] font-sans text-[#1b1b12]">
      
      {/* 1. HERO SECTION (Pantalla completa con imagen de fondo) */}
      <section className="relative h-screen flex items-center justify-center bg-[#1b1b12]">
        {/* Imagen de fondo oscurecida */}
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-40"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=2070&auto=format&fit=crop')" }}
        ></div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-serif text-[#fbfbfa] mb-6 tracking-wide">
            RAÍZ COLOMBIA
          </h1>
          <p className="text-xl md:text-2xl text-[#b4bbb0] mb-4 font-light">
            Una experiencia que se bebe, se disfruta y se recuerda.
          </p>
          <p className="text-md md:text-lg text-gray-300 mb-10 max-w-2xl mx-auto">
            Descubre una propuesta gastronómica donde la creatividad, los sabores y la identidad se encuentran.
          </p>
          <div className="flex gap-4 justify-center">
            <Link href="/tienda" className="bg-[#959a55] text-white px-8 py-3 rounded-full font-medium hover:bg-[#7a7e45] transition-colors">
              Explorar Tienda
            </Link>
            <Link href="/visitas" className="border border-[#fbfbfa] text-[#fbfbfa] px-8 py-3 rounded-full font-medium hover:bg-white/10 transition-colors">
              Agendar Experiencia
            </Link>
          </div>
        </div>
      </section>

      {/* 2. PANEL DE PROPUESTA (Split Screen) */}
      <section className="flex flex-col md:flex-row min-h-screen bg-[#fbfbfa]">
        <div className="md:w-1/2 flex items-center justify-center p-12 md:p-24">
          <div>
            <h2 className="text-4xl md:text-5xl font-serif text-[#474637] mb-6">Nuestra Esencia</h2>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              Creaciones inspiradas en nuestras raíces colombianas, fusionadas con culturas, ingredientes y técnicas internacionales.
            </p>
            <ul className="space-y-4 text-[#1b1b12] font-medium">
              <li className="flex items-center gap-3">🍷 Sangría catalana española</li>
              <li className="flex items-center gap-3">🍸 Cócteles exclusivos de autor</li>
              <li className="flex items-center gap-3">🌱 Bebidas e infusiones especiales</li>
              <li className="flex items-center gap-3">🎁 Experiencias y regalos gourmet</li>
            </ul>
          </div>
        </div>
        <div 
          className="md:w-1/2 h-64 md:h-auto bg-cover bg-center"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1551024709-8f23befc6f87?q=80&w=1974&auto=format&fit=crop')" }}
        ></div>
      </section>

      {/* 3. PANEL DE FILOSOFÍA (Fondo verde oscuro) */}
      <section className="min-h-screen bg-[#474637] text-[#fbfbfa] flex items-center py-24 px-8">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-4xl md:text-6xl font-serif mb-12">Raíces colombianas. Inspiración sin fronteras.</h2>
          <div className="grid md:grid-cols-3 gap-12 text-left">
            <div>
              <h3 className="text-2xl font-semibold mb-4 text-[#959a55]">Cada botella cuenta una historia</h3>
              <p className="text-gray-300 leading-relaxed">Seleccionamos ingredientes autóctonos para crear mezclas que hablan de nuestra tierra.</p>
            </div>
            <div>
              <h3 className="text-2xl font-semibold mb-4 text-[#959a55]">Cada preparación despierta los sentidos</h3>
              <p className="text-gray-300 leading-relaxed">La coctelería de autor del chef Andrés Lombo combina técnica y pasión en cada sorbo.</p>
            </div>
            <div>
              <h3 className="text-2xl font-semibold mb-4 text-[#959a55]">Cada experiencia lleva su sello</h3>
              <p className="text-gray-300 leading-relaxed">Desde catas privadas hasta regalos gourmet, diseñamos momentos inolvidables.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. PANEL DE IMPACTO Y COMUNIDAD */}
      <section className="min-h-screen bg-[#fbfbfa] flex flex-col justify-center py-24 px-8">
        <div className="max-w-6xl mx-auto w-full">
          <h2 className="text-4xl md:text-5xl font-serif text-[#1b1b12] text-center mb-16">Experiencias para Colegios y Familias</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Panel 1 */}
            <div className="bg-[#b4bbb0]/20 p-12 rounded-2xl border border-[#b4bbb0]/50 hover:shadow-lg transition-shadow">
              <h3 className="text-2xl font-serif text-[#474637] mb-4">Sentido Social</h3>
              <p className="text-gray-700 mb-6">Nuestra razón de ser es la cocina que transforma. Creamos espacios donde las familias y niños aprenden sobre alimentación consciente.</p>
              <Link href="/visitas" className="text-[#959a55] font-semibold hover:underline">Conoce nuestras visitas →</Link>
            </div>
            {/* Panel 2 */}
            <div className="bg-[#b4bbb0]/20 p-12 rounded-2xl border border-[#b4bbb0]/50 hover:shadow-lg transition-shadow">
              <h3 className="text-2xl font-serif text-[#474637] mb-4">Alianzas con Propósito</h3>
              <p className="text-gray-700 mb-6">Trabajamos con productores locales y colegios para generar un impacto real en la comunidad, fomentando la creatividad y el aprendizaje.</p>
              <Link href="/visitas" className="text-[#959a55] font-semibold hover:underline">Ver cursos disponibles →</Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. FOOTER / CONTACTO */}
      <footer className="bg-[#1b1b12] text-[#fbfbfa] py-16 px-8">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8 text-center md:text-left">
          <div>
            <h2 className="text-3xl font-serif mb-2">RAÍZ COLOMBIA</h2>
            <p className="text-[#959a55]">By Andrés Lombo</p>
          </div>
          <div className="text-gray-400">
            <p className="mb-2">📲 Pedidos y consultas: <a href="tel:+573181282222" className="hover:text-white transition-colors">318 128 2222</a></p>
            <p>✉️ <a href="mailto:raizzcolombia@gmail.com" className="hover:text-white transition-colors">raizzcolombia@gmail.com</a></p>
          </div>
          <div className="flex gap-4">
            <Link href="/login" className="text-sm text-gray-400 hover:text-white transition-colors">Iniciar Sesión</Link>
            <Link href="/register" className="text-sm text-gray-400 hover:text-white transition-colors">Registrarse</Link>
            <Link href="/tienda" className="text-sm text-gray-400 hover:text-white transition-colors">Tienda</Link>
          </div>
        </div>
        <div className="max-w-6xl mx-auto mt-12 pt-8 border-t border-gray-800 text-center text-sm text-gray-600">
          © {new Date().getFullYear()} Raíz Colombia. Todos los derechos reservados.
        </div>
      </footer>
      
    </div>
  )
}