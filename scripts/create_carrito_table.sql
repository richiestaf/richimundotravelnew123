-- Tabla para guardar el carrito de cada usuario
CREATE TABLE IF NOT EXISTS public.carrito (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  user_email TEXT NOT NULL,
  nombre TEXT NOT NULL,
  tipo TEXT NOT NULL DEFAULT 'destino',
  personas INTEGER NOT NULL DEFAULT 1,
  fecha TEXT,
  total NUMERIC NOT NULL DEFAULT 0,
  imagen TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Deshabilitar RLS para que funcione sin autenticación de Supabase Auth
ALTER TABLE public.carrito DISABLE ROW LEVEL SECURITY;
