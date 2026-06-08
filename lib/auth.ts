/**
 * lib/auth.ts
 * Autenticación robusta con localStorage.
 * Usa crypto-js (SHA-256) para hashear contraseñas y lib/storage.ts
 * para toda la persistencia.  Las funciones son síncronas.
 */

import {
  type StoredUser,
  type SessionUser,
  getUsers,
  saveUsers,
  getUserByEmail,
  addUser,
} from "@/lib/storage"
import { hashPassword, verifyPassword } from "@/lib/crypto"

export type { StoredUser, SessionUser }

// ─────────────────────────────────────────────
// Constantes
// ─────────────────────────────────────────────

const ADMIN_EMAIL = "admin@mundotravel.com"
// SHA-256("admin123") calculado con crypto-js
const ADMIN_HASH = "240be518fabd2724ddb6f04eeb1da5967448d7e831c08c8fa822809f74c720a9"

// ─────────────────────────────────────────────
// Seed del administrador por defecto
// ─────────────────────────────────────────────

/**
 * Asegura que el usuario administrador exista en la base de datos local.
 * Llama esta función al montar la app (useEffect en layout/page).
 */
export function ensureAdminExists(): void {
  if (typeof window === "undefined") return
  const users = getUsers()
  const hasAdmin = users.some((u) => u.email === ADMIN_EMAIL)
  if (!hasAdmin) {
    const admin: StoredUser = {
      id: "admin-001",
      nombre: "Administrador",
      email: ADMIN_EMAIL,
      passwordHash: ADMIN_HASH,
      telefono: "+52 55 0000 0000",
      rol: "admin",
      puntos: 0,
      membresia: "Premium",
      creadoEn: new Date().toISOString(),
    }
    saveUsers([admin, ...users])
  }
}

// ─────────────────────────────────────────────
// Registro
// ─────────────────────────────────────────────

/**
 * Registra un nuevo usuario. Síncrono.
 * Retorna { ok: true, user } o { ok: false, error }
 */
export function registerUser(data: {
  nombre: string
  email: string
  password: string
  telefono: string
}): { ok: true; user: SessionUser } | { ok: false; error: string } {
  if (!data.nombre.trim()) return { ok: false, error: "El nombre es requerido." }
  if (!data.email.includes("@")) return { ok: false, error: "Email inválido." }
  if (data.password.length < 6)
    return { ok: false, error: "La contraseña debe tener al menos 6 caracteres." }
  if (!/^\+?\d[\d\s\-]{7,}$/.test(data.telefono))
    return { ok: false, error: "Número de teléfono inválido." }

  const existing = getUserByEmail(data.email)
  if (existing) return { ok: false, error: "Este correo ya está registrado." }

  const passwordHash = hashPassword(data.password)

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

  addUser(newUser)

  const session: SessionUser = {
    id: newUser.id,
    nombre: newUser.nombre,
    email: newUser.email,
    telefono: newUser.telefono,
    rol: newUser.rol,
    puntos: newUser.puntos,
    membresia: newUser.membresia,
  }

  return { ok: true, user: session }
}

// ─────────────────────────────────────────────
// Login
// ─────────────────────────────────────────────

/**
 * Autentica un usuario. Síncrono.
 * Retorna { ok: true, user } o { ok: false, error }
 */
export function loginUser(
  email: string,
  password: string
): { ok: true; user: SessionUser } | { ok: false; error: string } {
  if (!email || !password)
    return { ok: false, error: "Correo y contraseña son requeridos." }

  // Asegurar que el admin exista antes de cada intento de login
  ensureAdminExists()

  const found = getUserByEmail(email)
  if (!found)
    return { ok: false, error: "Credenciales incorrectas. Verifica tu correo y contraseña." }

  const valid = verifyPassword(password, found.passwordHash)
  if (!valid)
    return { ok: false, error: "Credenciales incorrectas. Verifica tu correo y contraseña." }

  const session: SessionUser = {
    id: found.id,
    nombre: found.nombre,
    email: found.email,
    telefono: found.telefono,
    rol: found.rol,
    puntos: found.puntos,
    membresia: found.membresia,
  }

  return { ok: true, user: session }
}

// ─────────────────────────────────────────────
// 2FA — OTP de 6 dígitos (sessionStorage)
// ─────────────────────────────────────────────

const TFA_KEY = "mt_2fa_pending"

interface TfaRecord {
  email: string
  code: string
  expiresAt: number
}

/** Genera un OTP de 6 dígitos y lo guarda en sessionStorage con TTL de 5 min. */
export function generate2FACode(email: string): string {
  const array = new Uint32Array(1)
  crypto.getRandomValues(array)
  const code = String(array[0] % 1_000_000).padStart(6, "0")
  const record: TfaRecord = { email: email.toLowerCase(), code, expiresAt: Date.now() + 5 * 60 * 1000 }
  if (typeof window !== "undefined") sessionStorage.setItem(TFA_KEY, JSON.stringify(record))
  return code
}

/** Verifica el OTP. Lo destruye tras el primer uso exitoso (one-time). */
export function verify2FACode(
  email: string,
  inputCode: string
): { ok: boolean; error?: string } {
  if (typeof window === "undefined") return { ok: false, error: "No disponible." }
  const raw = sessionStorage.getItem(TFA_KEY)
  if (!raw) return { ok: false, error: "No hay un código pendiente." }
  let record: TfaRecord
  try { record = JSON.parse(raw) } catch { return { ok: false, error: "Código inválido." } }
  if (record.email !== email.toLowerCase())
    return { ok: false, error: "El código no corresponde a este correo." }
  if (Date.now() > record.expiresAt) {
    sessionStorage.removeItem(TFA_KEY)
    return { ok: false, error: "El código ha expirado. Solicita uno nuevo." }
  }
  if (record.code !== inputCode.trim())
    return { ok: false, error: "Código incorrecto. Inténtalo de nuevo." }
  sessionStorage.removeItem(TFA_KEY)
  return { ok: true }
}
