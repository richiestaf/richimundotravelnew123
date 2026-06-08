/**
 * lib/crypto.ts
 * ============================================================
 * Cifrado / descifrado AES-256-GCM con Web Crypto API.
 *
 * Equivalente backend Node.js:
 *   const cipher = crypto.createCipheriv('aes-256-cbc', key, iv)
 *
 * Aquí usamos AES-256-GCM porque:
 *   1. Está disponible nativamente en el navegador (Web Crypto API).
 *   2. GCM proporciona autenticación integrada (detecta tampering).
 *   3. Cada cifrado usa un IV aleatorio de 12 bytes → nunca se reutiliza.
 *
 * El resultado se codifica como base64 con el formato:
 *   <IV_12bytes_base64>.<ciphertext_base64>.<authTag_16bytes_base64>
 *
 * La clave maestra se deriva de una passphrase con PBKDF2 (100k iteraciones).
 * ============================================================
 */

// ─────────────────────────────────────────────
// Passphrase interna (en producción real: variable de entorno server-side)
// ─────────────────────────────────────────────

const PASSPHRASE = "MundoTravel_AES256_SecretKey_2025_v1"
const SALT_HEX = "a3f1c2e4b5d6a7f8b9c0d1e2f3a4b5c6"

// ─────────────────────────────────────────────
// Derivación de clave AES-256 con PBKDF2
// ─────────────────────────────────────────────

let _cachedKey: CryptoKey | null = null

async function getDerivedKey(): Promise<CryptoKey> {
  if (_cachedKey) return _cachedKey

  const encoder = new TextEncoder()
  const keyMaterial = await crypto.subtle.importKey(
    "raw",
    encoder.encode(PASSPHRASE),
    "PBKDF2",
    false,
    ["deriveKey"]
  )

  const salt = hexToBytes(SALT_HEX)

  _cachedKey = await crypto.subtle.deriveKey(
    {
      name: "PBKDF2",
      salt,
      iterations: 100_000,
      hash: "SHA-256",
    },
    keyMaterial,
    { name: "AES-GCM", length: 256 },
    false,
    ["encrypt", "decrypt"]
  )

  return _cachedKey
}

// ─────────────────────────────────────────────
// Utilidades de conversión
// ─────────────────────────────────────────────

function hexToBytes(hex: string): Uint8Array {
  const bytes = new Uint8Array(hex.length / 2)
  for (let i = 0; i < hex.length; i += 2) {
    bytes[i / 2] = parseInt(hex.slice(i, i + 2), 16)
  }
  return bytes
}

function bytesToBase64(bytes: Uint8Array): string {
  return btoa(String.fromCharCode(...bytes))
}

function base64ToBytes(b64: string): Uint8Array {
  return Uint8Array.from(atob(b64), (c) => c.charCodeAt(0))
}

// ─────────────────────────────────────────────
// Cifrado
// ─────────────────────────────────────────────

/**
 * Cifra un objeto o string con AES-256-GCM.
 * Retorna string con formato: <iv_b64>.<ciphertext_b64>
 *
 * Uso:
 *   const cifrado = await encryptData({ pasaporte: "G12345678", ... })
 */
export async function encryptData(data: unknown): Promise<string> {
  const key = await getDerivedKey()
  const encoder = new TextEncoder()

  // IV aleatorio de 12 bytes (estándar para GCM)
  const iv = crypto.getRandomValues(new Uint8Array(12))

  const plaintext = encoder.encode(
    typeof data === "string" ? data : JSON.stringify(data)
  )

  const ciphertextBuffer = await crypto.subtle.encrypt(
    { name: "AES-GCM", iv },
    key,
    plaintext
  )

  const ivB64 = bytesToBase64(iv)
  const ciphertextB64 = bytesToBase64(new Uint8Array(ciphertextBuffer))

  return `${ivB64}.${ciphertextB64}`
}

// ─────────────────────────────────────────────
// Descifrado
// ─────────────────────────────────────────────

/**
 * Descifra un string producido por encryptData().
 * Retorna el objeto original o lanza si el dato fue manipulado.
 *
 * Uso:
 *   const datos = await decryptData<{ pasaporte: string }>(cifrado)
 */
export async function decryptData<T = unknown>(encrypted: string): Promise<T> {
  const key = await getDerivedKey()

  const parts = encrypted.split(".")
  if (parts.length !== 2) throw new Error("Formato de datos cifrados inválido.")

  const [ivB64, ciphertextB64] = parts
  const iv = base64ToBytes(ivB64)
  const ciphertext = base64ToBytes(ciphertextB64)

  let decryptedBuffer: ArrayBuffer
  try {
    decryptedBuffer = await crypto.subtle.decrypt(
      { name: "AES-GCM", iv },
      key,
      ciphertext
    )
  } catch {
    throw new Error("Error al descifrar: los datos pueden haber sido alterados.")
  }

  const decoder = new TextDecoder()
  const plaintext = decoder.decode(decryptedBuffer)

  try {
    return JSON.parse(plaintext) as T
  } catch {
    return plaintext as unknown as T
  }
}

// ─────────────────────────────────────────────
// Tokenización de tarjetas (Payment Tokenization)
// ─────────────────────────────────────────────

/**
 * Simula la tokenización de datos de tarjeta al estilo Stripe Elements.
 * El número de tarjeta NUNCA se almacena: se sustituye por un token opaco.
 *
 * Retorna:
 *   token     — identificador opaco para el "procesador de pagos"
 *   last4     — últimos 4 dígitos (para mostrar al usuario)
 *   brand     — Visa / Mastercard / Amex / Unknown
 */
export async function tokenizeCard(card: {
  numero: string
  nombre: string
  expiry: string
  cvv: string
}): Promise<{ token: string; last4: string; brand: string }> {
  const digits = card.numero.replace(/\s/g, "")
  const last4 = digits.slice(-4)

  // Detectar marca por prefijo (igual que hace Stripe en el frontend)
  let brand = "Unknown"
  if (/^4/.test(digits)) brand = "Visa"
  else if (/^5[1-5]/.test(digits)) brand = "Mastercard"
  else if (/^3[47]/.test(digits)) brand = "Amex"
  else if (/^6(?:011|5)/.test(digits)) brand = "Discover"

  // Cifrar datos sensibles y usarlos como semilla del token
  const payload = {
    // El PAN se hashea; jamás se guarda el número completo
    panHash: await hashPAN(digits),
    nombre: card.nombre,
    expiry: card.expiry,
    // El CVV nunca se almacena (PCI-DSS prohíbe su persistencia)
    ts: Date.now(),
  }

  const encrypted = await encryptData(payload)

  // Token opaco: tok_ + primeros 24 chars del cifrado (sin el IV ni punto)
  const tokenRaw = encrypted.replace(".", "").slice(0, 24)
  const token = `tok_mt_${tokenRaw}`

  return { token, last4, brand }
}

async function hashPAN(pan: string): Promise<string> {
  const encoder = new TextEncoder()
  const data = encoder.encode(pan)
  const hash = await crypto.subtle.digest("SHA-256", data)
  return bytesToBase64(new Uint8Array(hash)).slice(0, 16)
}
