/**
 * lib/crypto.ts
 * Cifrado AES-256 usando crypto-js.
 *
 * Funciones exportadas:
 *   encryptData(data)       — cifra cualquier objeto/string → string base64
 *   decryptData(encrypted)  — descifra y devuelve el objeto original
 *   hashPassword(pass)      — SHA-256 hex (para almacenar contraseñas)
 *   verifyPassword(p, h)    — compara pass contra hash en tiempo constante
 *   tokenizeCard(card)      — tokenización simulada de tarjeta (PAN nunca se guarda)
 */

import CryptoJS from "crypto-js"

// Passphrase interna (en producción: variable de entorno server-side)
const SECRET_KEY = "MundoTravel_AES256_SecretKey_2025_v1"

// ─────────────────────────────────────────────
// Cifrado / Descifrado
// ─────────────────────────────────────────────

/**
 * Cifra un objeto o cadena con AES-256 de crypto-js.
 * Retorna una cadena base64 que incluye salt + IV internamente.
 */
export function encryptData(data: unknown): string {
  const plaintext = typeof data === "string" ? data : JSON.stringify(data)
  return CryptoJS.AES.encrypt(plaintext, SECRET_KEY).toString()
}

/**
 * Descifra una cadena producida por encryptData().
 * Lanza si el dato fue manipulado o la clave es incorrecta.
 */
export function decryptData<T = unknown>(encrypted: string): T {
  const bytes = CryptoJS.AES.decrypt(encrypted, SECRET_KEY)
  const plaintext = bytes.toString(CryptoJS.enc.Utf8)
  if (!plaintext) throw new Error("Error al descifrar: datos inválidos o clave incorrecta.")
  try {
    return JSON.parse(plaintext) as T
  } catch {
    return plaintext as unknown as T
  }
}

// ─────────────────────────────────────────────
// Hashing de contraseñas (SHA-256)
// ─────────────────────────────────────────────

/**
 * Genera un hash SHA-256 en hex de la cadena dada.
 * Síncrono — crypto-js no usa Promises.
 */
export function hashPassword(password: string): string {
  return CryptoJS.SHA256(password).toString(CryptoJS.enc.Hex)
}

/**
 * Compara una contraseña en texto plano contra su hash almacenado.
 */
export function verifyPassword(password: string, storedHash: string): boolean {
  const hash = hashPassword(password)
  // Comparación en tiempo constante para evitar timing attacks
  if (hash.length !== storedHash.length) return false
  let diff = 0
  for (let i = 0; i < hash.length; i++) {
    diff |= hash.charCodeAt(i) ^ storedHash.charCodeAt(i)
  }
  return diff === 0
}

// ─────────────────────────────────────────────
// Tokenización de tarjetas
// ─────────────────────────────────────────────

/**
 * Simula tokenización de tarjeta al estilo Stripe Elements.
 * El PAN completo nunca se almacena: se hashea y se sustituye por un token opaco.
 */
export function tokenizeCard(card: {
  numero: string
  nombre: string
  expiry: string
  cvv: string
}): { token: string; last4: string; brand: string } {
  const digits = card.numero.replace(/\s/g, "")
  const last4 = digits.slice(-4)

  let brand = "Unknown"
  if (/^4/.test(digits)) brand = "Visa"
  else if (/^5[1-5]/.test(digits)) brand = "Mastercard"
  else if (/^3[47]/.test(digits)) brand = "Amex"
  else if (/^6(?:011|5)/.test(digits)) brand = "Discover"

  const panHash = CryptoJS.SHA256(digits).toString(CryptoJS.enc.Hex).slice(0, 16)
  const payload = encryptData({ panHash, nombre: card.nombre, expiry: card.expiry, ts: Date.now() })
  const token = `tok_mt_${payload.replace(/[+/=]/g, "").slice(0, 20)}`

  return { token, last4, brand }
}
