/**
 * lib/auth.ts
 * ============================================================
 * Capa de autenticación para Mundo Travel (frontend simulation).
 *
 * En producción real estos helpers correrían en un servidor Node.js
 * con bcrypt + MySQL/PostgreSQL.  Aquí usamos:
 *   - Web Crypto API  (SHA-256) para hashear contraseñas en el browser.
 *   - localStorage   como "base de datos" de usuarios registrados.
 *   - crypto.getRandomValues para generar códigos 2FA seguros.
 * ============================================================
 */

// ─────────────────────────────────────────────
// Tipos
// ─────────────────────────────────────────────

export interface StoredUser {
  id: string
  nombre: string
  email: string
  /** SHA-256 hex del password  */
  passwordHash: string
  telefono: string
  rol: "cliente" | "admin"
  puntos: number
  membresia: string
  creadoEn: string
}

export interface SessionUser {
  id: string
  nombre: string
  email: string
  telefono: string
  rol: "cliente" | "admin"
  puntos: number
  membresia: string
}

// ─────────────────────────────────────────────
// Constantes
// ─────────────────────────────────────────────

const STORAGE_KEY = "mt_usuarios_db"
const ADMIN_EMAIL = "admin@mundotravel.com"

// Usuario administrador pre-cargado (hash de "admin123")
// sha256("admin123") = pre-calculado para que funcione sin await al inicializar
const ADMIN_HASH = "240be518fabd2724ddb6f04eeb1da5967448d7e831c08c8fa822809f74c720a9"

// ─────────────────────────────────────────────
// Hashing con Web Crypto API
// ─────────────────────────────────────────────

/**
 * Genera un hash SHA-256 de la cadena proporcionada.
 * Equivalente backend: bcrypt.hash(password, 12)
 */
export async function hashPassword(password: string): Promise<string> {
  const encoder = new TextEncoder()
  const data = encoder.encode(password)
  const hashBuffer = await crypto.subtle.digest("SHA-256", data)
  const hashArray = Array.from(new Uint8Array(hashBuffer))
  return hashArray.map((b) => b.toString(16).padStart(2, "0")).join("")
}

/**
 * Compara una contraseña en texto plano contra su hash almacenado.
 * Equivalente backend: bcrypt.compare(password, hash)
 */
export async function verifyPassword(
  password: string,
  storedHash: string
): Promise<boolean> {
  const hash = await hashPassword(password)
  // Comparación en tiempo constante (evita timing attacks)
  if (hash.length !== storedHash.length) return false
  let diff = 0
  for (let i = 0; i < hash.length; i++) {
    diff |= hash.charCodeAt(i) ^ storedHash.charCodeAt(i)
  }
  return diff === 0
}

// ─────────────────────────────────────────────
// Base de datos de usuarios (localStorage)
// ─────────────────────────────────────────────

function loadUsersDB(): StoredUser[] {
  if (typeof window === "undefined") return []
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    const users: StoredUser[] = raw ? JSON.parse(raw) : []

    // Asegurar que el admin siempre existe en la BD local
    const hasAdmin = users.some((u) => u.email === ADMIN_EMAIL)
    if (!hasAdmin) {
      users.push({
        id: "admin-001",
        nombre: "Administrador",
        email: ADMIN_EMAIL,
        passwordHash: ADMIN_HASH,
        telefono: "+52 55 0000 0000",
        rol: "admin",
        puntos: 0,
        membresia: "Premium",
        creadoEn: new Date().toISOString(),
      })
      localStorage.setItem(STORAGE_KEY, JSON.stringify(users))
    }
    return users
  } catch {
    return []
  }
}

function saveUsersDB(users: StoredUser[]): void {
  if (typeof window === "undefined") return
  localStorage.setItem(STORAGE_KEY, JSON.stringify(users))
}

// ─────────────────────────────────────────────
// Operaciones de usuario
// ─────────────────────────────────────────────

/**
 * Registra un nuevo usuario.
 * Devuelve { ok: true, user } o { ok: false, error: string }
 */
export async function registerUser(data: {
  nombre: string
  email: string
  password: string
  telefono: string
}): Promise<{ ok: true; user: SessionUser } | { ok: false; error: string }> {
  // Validaciones
  if (!data.nombre.trim()) return { ok: false, error: "El nombre es requerido." }
  if (!data.email.includes("@")) return { ok: false, error: "Email inválido." }
  if (data.password.length < 6)
    return { ok: false, error: "La contraseña debe tener al menos 6 caracteres." }
  if (!/^\+?\d[\d\s\-]{7,}$/.test(data.telefono))
    return { ok: false, error: "Número de teléfono inválido." }

  const users = loadUsersDB()

  // Verificar que el email no esté registrado
  if (users.some((u) => u.email.toLowerCase() === data.email.toLowerCase())) {
    return { ok: false, error: "Este correo ya está registrado." }
  }

  const passwordHash = await hashPassword(data.password)

  const newUser: StoredUser = {
    id: `usr-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    nombre: data.nombre.trim(),
    email: data.email.toLowerCase().trim(),
    passwordHash,
    telefono: data.telefono.trim(),
    rol: "cliente",
    puntos: 0,
    membresia: "Sin membresía",
    creadoEn: new Date().toISOString(),
  }

  users.push(newUser)
  saveUsersDB(users)

  const sessionUser: SessionUser = {
    id: newUser.id,
    nombre: newUser.nombre,
    email: newUser.email,
    telefono: newUser.telefono,
    rol: newUser.rol,
    puntos: newUser.puntos,
    membresia: newUser.membresia,
  }

  return { ok: true, user: sessionUser }
}

/**
 * Autentica un usuario existente.
 * Devuelve { ok: true, user } o { ok: false, error: string }
 */
export async function loginUser(
  email: string,
  password: string
): Promise<{ ok: true; user: SessionUser } | { ok: false; error: string }> {
  if (!email || !password)
    return { ok: false, error: "Correo y contraseña son requeridos." }

  const users = loadUsersDB()
  const found = users.find(
    (u) => u.email.toLowerCase() === email.toLowerCase().trim()
  )

  // Mensaje genérico intencionalmente (no revela si el email existe)
  if (!found)
    return { ok: false, error: "Credenciales incorrectas. Verifica tu correo y contraseña." }

  const valid = await verifyPassword(password, found.passwordHash)
  if (!valid)
    return { ok: false, error: "Credenciales incorrectas. Verifica tu correo y contraseña." }

  const sessionUser: SessionUser = {
    id: found.id,
    nombre: found.nombre,
    email: found.email,
    telefono: found.telefono,
    rol: found.rol,
    puntos: found.puntos,
    membresia: found.membresia,
  }

  return { ok: true, user: sessionUser }
}

// ─────────────────────────────────────────────
// 2FA — Generación y verificación de código OTP
// ─────────────────────────────────────────────

const TFA_STORAGE_KEY = "mt_2fa_pending"

interface TfaRecord {
  email: string
  /** Código de 6 dígitos */
  code: string
  /** Expira en ms (unix timestamp) */
  expiresAt: number
}

/**
 * Genera un código OTP de 6 dígitos criptográficamente aleatorio,
 * lo almacena con expiración de 5 minutos y lo devuelve
 * (en producción real se enviaría por email vía Nodemailer/SendGrid).
 */
export function generate2FACode(email: string): string {
  const array = new Uint32Array(1)
  crypto.getRandomValues(array)
  // Código de 6 dígitos: 000000 – 999999
  const code = String(array[0] % 1_000_000).padStart(6, "0")

  const record: TfaRecord = {
    email: email.toLowerCase(),
    code,
    expiresAt: Date.now() + 5 * 60 * 1000, // 5 minutos
  }

  if (typeof window !== "undefined") {
    sessionStorage.setItem(TFA_STORAGE_KEY, JSON.stringify(record))
  }

  return code
}

/**
 * Verifica que el código 2FA sea correcto y no haya expirado.
 * Destruye el código tras el primer uso exitoso (one-time).
 */
export function verify2FACode(
  email: string,
  inputCode: string
): { ok: boolean; error?: string } {
  if (typeof window === "undefined") return { ok: false, error: "No disponible." }

  const raw = sessionStorage.getItem(TFA_STORAGE_KEY)
  if (!raw) return { ok: false, error: "No hay un código pendiente." }

  let record: TfaRecord
  try {
    record = JSON.parse(raw)
  } catch {
    return { ok: false, error: "Código inválido." }
  }

  if (record.email !== email.toLowerCase())
    return { ok: false, error: "El código no corresponde a este correo." }

  if (Date.now() > record.expiresAt) {
    sessionStorage.removeItem(TFA_STORAGE_KEY)
    return { ok: false, error: "El código ha expirado. Solicita uno nuevo." }
  }

  if (record.code !== inputCode.trim())
    return { ok: false, error: "Código incorrecto. Inténtalo de nuevo." }

  // One-time: eliminar tras uso exitoso
  sessionStorage.removeItem(TFA_STORAGE_KEY)
  return { ok: true }
}
