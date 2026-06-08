/**
 * lib/storage.ts
 * Capa centralizada de persistencia con localStorage.
 * Todos los accesos al almacenamiento local pasan por este módulo
 * para garantizar tipado, consistencia de claves y manejo de errores.
 */

// ─────────────────────────────────────────────
// Claves de localStorage
// ─────────────────────────────────────────────
const KEYS = {
  USERS: "mt_usuarios_db",
  CURRENT_USER: "mt_current_user",
  CARTS: "mt_carts",
  RESERVAS: "mt_reservas",
  TRAMITES: "mt_tramites",
} as const

// ─────────────────────────────────────────────
// Tipos
// ─────────────────────────────────────────────

export interface StoredUser {
  id: string
  nombre: string
  email: string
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

export interface CartItem {
  id: string
  tipo: string
  titulo: string
  descripcion?: string
  imagen?: string
  detalles: Record<string, unknown>
  total: number
}

export interface Reserva {
  id: string
  userId: string
  userEmail: string
  userNombre: string
  folio: string
  tipo: string
  titulo: string
  detalles: Record<string, unknown>
  total: number
  estado: "pendiente" | "confirmada" | "cancelada" | "completada"
  metodoPago?: string
  creadoEn: string
}

export interface Tramite {
  id: string
  userId: string
  userEmail: string
  userNombre: string
  folio: string
  tipo: "visa" | "pasaporte"
  pais?: string
  datosCifrados: string
  estado: "recibido" | "en_proceso" | "aprobado" | "rechazado"
  creadoEn: string
}

// ─────────────────────────────────────────────
// Helper genérico de lectura / escritura
// ─────────────────────────────────────────────

function get<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback
  try {
    const raw = localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}

function set<T>(key: string, value: T): void {
  if (typeof window === "undefined") return
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // Cuota excedida u otro error — ignorar silenciosamente
  }
}

function remove(key: string): void {
  if (typeof window === "undefined") return
  localStorage.removeItem(key)
}

// ─────────────────────────────────────────────
// USUARIOS
// ─────────────────────────────────────────────

export function getUsers(): StoredUser[] {
  return get<StoredUser[]>(KEYS.USERS, [])
}

export function saveUsers(users: StoredUser[]): void {
  set(KEYS.USERS, users)
}

export function getUserByEmail(email: string): StoredUser | undefined {
  return getUsers().find((u) => u.email.toLowerCase() === email.toLowerCase().trim())
}

export function addUser(user: StoredUser): void {
  const users = getUsers()
  users.push(user)
  saveUsers(users)
}

export function updateUser(updated: StoredUser): void {
  const users = getUsers().map((u) => (u.id === updated.id ? updated : u))
  saveUsers(users)
}

export function deleteUser(id: string): void {
  saveUsers(getUsers().filter((u) => u.id !== id))
}

// ─────────────────────────────────────────────
// SESIÓN ACTUAL
// ─────────────────────────────────────────────

export function getCurrentUser(): SessionUser | null {
  return get<SessionUser | null>(KEYS.CURRENT_USER, null)
}

export function saveCurrentUser(user: SessionUser): void {
  set(KEYS.CURRENT_USER, user)
}

export function clearCurrentUser(): void {
  remove(KEYS.CURRENT_USER)
}

// ─────────────────────────────────────────────
// CARRITOS — aislados por email de usuario
// ─────────────────────────────────────────────

function getAllCarts(): Record<string, CartItem[]> {
  return get<Record<string, CartItem[]>>(KEYS.CARTS, {})
}

function saveAllCarts(carts: Record<string, CartItem[]>): void {
  set(KEYS.CARTS, carts)
}

export function getCart(email: string): CartItem[] {
  return getAllCarts()[email.toLowerCase()] ?? []
}

export function saveCart(email: string, items: CartItem[]): void {
  const all = getAllCarts()
  all[email.toLowerCase()] = items
  saveAllCarts(all)
}

export function clearCart(email: string): void {
  const all = getAllCarts()
  delete all[email.toLowerCase()]
  saveAllCarts(all)
}

// ─────────────────────────────────────────────
// RESERVAS
// ─────────────────────────────────────────────

export function getReservas(): Reserva[] {
  return get<Reserva[]>(KEYS.RESERVAS, [])
}

export function saveReservas(reservas: Reserva[]): void {
  set(KEYS.RESERVAS, reservas)
}

export function getReservasByUser(userId: string): Reserva[] {
  return getReservas().filter((r) => r.userId === userId)
}

export function addReserva(reserva: Reserva): void {
  const all = getReservas()
  all.push(reserva)
  saveReservas(all)
}

export function updateReserva(updated: Reserva): void {
  saveReservas(getReservas().map((r) => (r.id === updated.id ? updated : r)))
}

export function deleteReserva(id: string): void {
  saveReservas(getReservas().filter((r) => r.id !== id))
}

// ─────────────────────────────────────────────
// TRAMITES
// ─────────────────────────────────────────────

export function getTramites(): Tramite[] {
  return get<Tramite[]>(KEYS.TRAMITES, [])
}

export function saveTramites(tramites: Tramite[]): void {
  set(KEYS.TRAMITES, tramites)
}

export function getTramitesByUser(userId: string): Tramite[] {
  return getTramites().filter((t) => t.userId === userId)
}

export function addTramite(tramite: Tramite): void {
  const all = getTramites()
  all.push(tramite)
  saveTramites(all)
}

export function updateTramite(updated: Tramite): void {
  saveTramites(getTramites().map((t) => (t.id === updated.id ? updated : t)))
}

export function deleteTramite(id: string): void {
  saveTramites(getTramites().filter((t) => t.id !== id))
}
