import { createClient } from '@supabase/supabase-js'
import { createClient as createServerClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'

// Cliente con permisos de administrador (solo para el servidor)
const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
)

export async function getCurrentUser() {
  const supabase = await createServerClient()
  const { data: { user } } = await supabase.auth.getUser()
  return user
}

export async function requireAdmin() {
  const user = await getCurrentUser()
  
  if (!user) {
    redirect('/login')
  }

  // Usamos el cliente admin para leer el rol sin restricciones de RLS
  const { data: profile, error } = await supabaseAdmin
    .from('profiles')
    .select('role')
    .eq('id', user.id)
    .single()

  console.log("👤 Usuario:", user.email, "| Rol en BD:", profile?.role)

  if (profile?.role !== 'admin') {
    redirect('/')
  }

  return user
}