"use client"

import { useState } from "react"
import {
  CreditCard, Lock, CheckCircle, ChevronRight, ArrowLeft,
  Shield, Smartphone, Building2, Wallet, Tag, MapPin, Calendar, Users, AlertCircle
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { tokenizeCard } from "@/lib/crypto"

// ---- TIPOS ----
interface CompraPayload {
  folio: string
  destino: string
  precio: number
  duracion: string
  personas: number
  total: number
  metodo: string
  fecha: string
}

interface CheckoutProps {
  destino?: string
  precio?: number
  duracion?: string
  personas?: number
  imagen?: string
  carritoItems?: any[]
  onClose?: () => void
  onPagoExitoso?: (payload: CompraPayload) => void
}

type MetodoPago = "tarjeta" | "oxxo" | "spei" | "paypal"
type Paso = "metodo" | "datos" | "confirmacion" | "exito"

function formatNum(n: number) {
  return n.toLocaleString("en-US", { minimumFractionDigits: 2 })
}

// ---- BARRA DE PROGRESO ----
function BarraPasos({ paso }: { paso: Paso }) {
  const pasos: Paso[] = ["metodo", "datos", "confirmacion", "exito"]
  const idx = pasos.indexOf(paso)
  const labels = ["Método", "Datos", "Confirmación", "Listo"]
  return (
    <div className="flex items-center justify-center gap-2 mb-8">
      {labels.map((l, i) => (
        <div key={i} className="flex items-center gap-2">
          <div className={`flex items-center justify-center w-8 h-8 rounded-full text-xs font-bold transition-all ${i < idx ? "bg-green-500 text-white" : i === idx ? "bg-[#E91E8C] text-white" : "bg-slate-200 text-slate-500"}`}>
            {i < idx ? <CheckCircle className="w-4 h-4" /> : i + 1}
          </div>
          <span className={`text-xs font-medium hidden sm:block ${i === idx ? "text-[#E91E8C]" : i < idx ? "text-green-600" : "text-slate-400"}`}>{l}</span>
          {i < labels.length - 1 && <div className={`w-6 h-0.5 ${i < idx ? "bg-green-400" : "bg-slate-200"}`} />}
        </div>
      ))}
    </div>
  )
}

// ---- TARJETA VISUAL ----
function TarjetaVisual({ numero, nombre, expiry, cvv, flip }: { numero: string; nombre: string; expiry: string; cvv: string; flip: boolean }) {
  const numDisplay = (numero.replace(/\s/g, "") + "################").slice(0, 16).match(/.{1,4}/g)?.join(" ") ?? "#### #### #### ####"
  return (
    <div className="relative w-full h-44 perspective-1000 mb-6" style={{ perspective: "1000px" }}>
      <div className={`relative w-full h-full transition-transform duration-700`} style={{ transformStyle: "preserve-3d", transform: flip ? "rotateY(180deg)" : "rotateY(0deg)" }}>
        {/* Frente */}
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#E91E8C] via-[#8E44AD] to-[#00BCD4] p-6 text-white shadow-xl flex flex-col justify-between" style={{ backfaceVisibility: "hidden" }}>
          <div className="flex justify-between items-start">
            <div className="text-sm font-light opacity-80">Mundo Travel Card</div>
            <div className="text-right">
              <div className="w-12 h-8 bg-white/20 rounded flex items-center justify-center">
                <div className="text-xs font-bold tracking-widest">VISA</div>
              </div>
            </div>
          </div>
          <div>
            <div className="text-xl font-mono tracking-widest mb-3">{numDisplay}</div>
            <div className="flex justify-between items-end">
              <div>
                <div className="text-xs opacity-70">Titular</div>
                <div className="font-semibold tracking-wider uppercase">{nombre || "TU NOMBRE"}</div>
              </div>
              <div className="text-right">
                <div className="text-xs opacity-70">Vence</div>
                <div className="font-semibold font-mono">{expiry || "MM/YY"}</div>
              </div>
            </div>
          </div>
        </div>
        {/* Reverso */}
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#8E44AD] to-[#E91E8C] shadow-xl flex flex-col justify-center" style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}>
          <div className="h-10 bg-slate-800 mx-0" />
          <div className="mx-6 mt-4">
            <div className="h-10 bg-white/90 rounded flex items-center justify-end px-4">
              <span className="font-mono font-bold text-slate-800 tracking-widest">{cvv || "CVV"}</span>
            </div>
            <p className="text-white/70 text-xs mt-2 text-center">Código de seguridad</p>
          </div>
        </div>
      </div>
    </div>
  )
}

// ==================== COMPONENTE PRINCIPAL ====================
export default function CheckoutModule({ destino = "Cancún", precio = 15000, duracion = "5 días / 4 noches", personas = 2, imagen, carritoItems = [], onClose, onPagoExitoso }: CheckoutProps) {
  const [paso, setPaso] = useState<Paso>("metodo")
  const [metodo, setMetodo] = useState<MetodoPago>("tarjeta")
  const [cupon, setCupon] = useState("")
  const [cuponAplicado, setCuponAplicado] = useState(false)
  const [cuponError, setCuponError] = useState("")
  const [flipCard, setFlipCard] = useState(false)
  const [folio, setFolio] = useState("")

  const [tarjeta, setTarjeta] = useState({ numero: "", nombre: "", expiry: "", cvv: "" })
  const [errores, setErrores] = useState<Record<string, string>>({})
  // Token de pago: tras la tokenización el número y CVV se eliminan del estado
  const [paymentToken, setPaymentToken] = useState<{ token: string; last4: string; brand: string } | null>(null)
  const [tokenizando, setTokenizando] = useState(false)

  const descuento = cuponAplicado ? precio * 0.1 : 0
  const subtotal = precio * personas
  const iva = subtotal * 0.16
  const total = subtotal + iva - descuento

  const aplicarCupon = () => {
    const valid = ["MUNDO20", "VIAJERO10", "MUNDO10"].includes(cupon.toUpperCase())
    if (valid) { setCuponAplicado(true); setCuponError("") }
    else { setCuponError("Cupón inválido o expirado") }
  }

  const formatTarjeta = (v: string) => v.replace(/\D/g, "").slice(0, 16).match(/.{1,4}/g)?.join(" ") ?? ""
  const formatExpiry = (v: string) => {
    const clean = v.replace(/\D/g, "").slice(0, 4)
    return clean.length > 2 ? `${clean.slice(0, 2)}/${clean.slice(2)}` : clean
  }

  const validarTarjeta = () => {
    const e: Record<string, string> = {}
    if (tarjeta.numero.replace(/\s/g, "").length < 16) e.numero = "Número inválido"
    if (!tarjeta.nombre.trim()) e.nombre = "Ingresa el nombre del titular"
    if (tarjeta.expiry.length < 5) e.expiry = "Fecha inválida"
    if (tarjeta.cvv.length < 3) e.cvv = "CVV inválido"
    setErrores(e)
    return Object.keys(e).length === 0
  }

  const confirmar = async () => {
    if (metodo === "tarjeta") {
      if (!validarTarjeta()) return
      setTokenizando(true)
      try {
        // Tokenizar: el número completo y CVV nunca pasan al siguiente paso
        const tok = await tokenizeCard({
          numero: tarjeta.numero,
          nombre: tarjeta.nombre,
          expiry: tarjeta.expiry,
          cvv: tarjeta.cvv,
        })
        setPaymentToken(tok)
        // IMPORTANTE: limpiar datos sensibles del estado inmediatamente
        setTarjeta({ numero: "", nombre: tarjeta.nombre, expiry: tarjeta.expiry, cvv: "" })
      } finally {
        setTokenizando(false)
      }
    }
    setPaso("confirmacion")
  }

  const pagar = () => {
    const nuevaFolio = `MT-${Date.now().toString().slice(-6)}`
    setFolio(nuevaFolio)
    setPaso("exito")
    // Notificar al padre de forma atomica: registrar compra + vaciar carrito + redirigir
    if (onPagoExitoso) {
      onPagoExitoso({
        folio: nuevaFolio,
        destino,
        precio,
        duracion,
        personas,
        total,
        metodo: metodosDisponibles.find(m => m.id === metodo)?.label ?? metodo,
        fecha: new Date().toLocaleDateString("es-MX"),
      })
    }
  }

  const metodosDisponibles = [
    { id: "tarjeta" as MetodoPago, label: "Tarjeta de crédito/débito", icon: CreditCard, desc: "Visa, Mastercard, American Express" },
    { id: "oxxo" as MetodoPago, label: "OXXO Pay", icon: Building2, desc: "Pago en tienda con ficha" },
    { id: "spei" as MetodoPago, label: "Transferencia SPEI", icon: Wallet, desc: "Banco a banco" },
    { id: "paypal" as MetodoPago, label: "PayPal", icon: Smartphone, desc: "Pago con cuenta PayPal" },
  ]

  return (
    <div className="min-h-screen bg-slate-50 flex items-start justify-center py-8 px-4">
      <div className="w-full max-w-4xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          {onClose && (
            <button onClick={onClose} className="flex items-center gap-2 text-slate-500 hover:text-slate-800 transition-colors text-sm">
              <ArrowLeft className="w-4 h-4" /> Volver
            </button>
          )}
          <div className="flex items-center gap-2 text-sm text-slate-500 ml-auto">
            <Lock className="w-4 h-4 text-green-500" />
            <span>Pago seguro — SSL 256-bit</span>
          </div>
        </div>

        <BarraPasos paso={paso} />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Panel izquierdo: flujo de pago */}
          <div className="lg:col-span-2 space-y-4">
            {/* PASO: MÉTODO DE PAGO */}
            {paso === "metodo" && (
              <div className="space-y-4">
                <h2 className="text-xl font-bold text-slate-800">Selecciona el método de pago</h2>
                <div className="space-y-3">
                  {metodosDisponibles.map(m => (
                    <button key={m.id} onClick={() => setMetodo(m.id)}
                      className={`w-full flex items-center gap-4 p-4 rounded-xl border-2 transition-all text-left ${metodo === m.id ? "border-[#E91E8C] bg-pink-50" : "border-slate-200 hover:border-slate-300 bg-white"}`}>
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${metodo === m.id ? "bg-[#E91E8C] text-white" : "bg-slate-100 text-slate-600"}`}>
                        <m.icon className="w-5 h-5" />
                      </div>
                      <div className="flex-1">
                        <p className="font-semibold text-slate-800">{m.label}</p>
                        <p className="text-xs text-slate-500">{m.desc}</p>
                      </div>
                      <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${metodo === m.id ? "border-[#E91E8C]" : "border-slate-300"}`}>
                        {metodo === m.id && <div className="w-2.5 h-2.5 rounded-full bg-[#E91E8C]" />}
                      </div>
                    </button>
                  ))}
                </div>
                <Button className="w-full bg-[#E91E8C] hover:bg-[#C2185B]" onClick={() => setPaso("datos")}>
                  Continuar <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            )}

            {/* PASO: DATOS DE PAGO */}
            {paso === "datos" && (
              <div className="space-y-4">
                <button onClick={() => setPaso("metodo")} className="flex items-center gap-2 text-slate-500 hover:text-slate-800 text-sm transition-colors">
                  <ArrowLeft className="w-4 h-4" /> Cambiar método
                </button>
                <h2 className="text-xl font-bold text-slate-800">Datos de pago</h2>

                {metodo === "tarjeta" && (
                  <div className="space-y-4">
                    <TarjetaVisual numero={tarjeta.numero} nombre={tarjeta.nombre} expiry={tarjeta.expiry} cvv={tarjeta.cvv} flip={flipCard} />
                    <div className="space-y-3">
                      <div>
                        <Label className="text-sm font-medium mb-1 block">Número de tarjeta</Label>
                        <Input
                          value={tarjeta.numero}
                          onChange={e => setTarjeta({ ...tarjeta, numero: formatTarjeta(e.target.value) })}
                          onFocus={() => setFlipCard(false)}
                          placeholder="1234 5678 9012 3456"
                          maxLength={19}
                          className={`font-mono text-lg tracking-widest ${errores.numero ? "border-red-400" : ""}`}
                        />
                        {errores.numero && <p className="text-xs text-red-500 mt-1">{errores.numero}</p>}
                      </div>
                      <div>
                        <Label className="text-sm font-medium mb-1 block">Nombre del titular</Label>
                        <Input
                          value={tarjeta.nombre}
                          onChange={e => setTarjeta({ ...tarjeta, nombre: e.target.value.toUpperCase() })}
                          onFocus={() => setFlipCard(false)}
                          placeholder="TAL COMO APARECE EN LA TARJETA"
                          className={`uppercase ${errores.nombre ? "border-red-400" : ""}`}
                        />
                        {errores.nombre && <p className="text-xs text-red-500 mt-1">{errores.nombre}</p>}
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <Label className="text-sm font-medium mb-1 block">Fecha de vencimiento</Label>
                          <Input
                            value={tarjeta.expiry}
                            onChange={e => setTarjeta({ ...tarjeta, expiry: formatExpiry(e.target.value) })}
                            onFocus={() => setFlipCard(false)}
                            placeholder="MM/YY"
                            maxLength={5}
                            className={errores.expiry ? "border-red-400" : ""}
                          />
                          {errores.expiry && <p className="text-xs text-red-500 mt-1">{errores.expiry}</p>}
                        </div>
                        <div>
                          <Label className="text-sm font-medium mb-1 block">CVV / CVC</Label>
                          <Input
                            value={tarjeta.cvv}
                            onChange={e => setTarjeta({ ...tarjeta, cvv: e.target.value.replace(/\D/g, "").slice(0, 4) })}
                            onFocus={() => setFlipCard(true)}
                            onBlur={() => setFlipCard(false)}
                            placeholder="123"
                            maxLength={4}
                            type="password"
                            className={errores.cvv ? "border-red-400" : ""}
                          />
                          {errores.cvv && <p className="text-xs text-red-500 mt-1">{errores.cvv}</p>}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {metodo === "oxxo" && (
                  <Card className="bg-amber-50 border-amber-200">
                    <CardContent className="p-6 text-center space-y-3">
                      <Building2 className="w-12 h-12 text-amber-600 mx-auto" />
                      <h3 className="font-bold text-amber-800">Pago en OXXO</h3>
                      <p className="text-sm text-amber-700">Al confirmar se generará una ficha de pago. Tienes hasta 72 horas para pagar en cualquier tienda OXXO.</p>
                      <div className="bg-white rounded-xl p-4 border border-amber-300">
                        <p className="text-xs text-slate-500 mb-1">Referencia de pago (ejemplo)</p>
                        <p className="font-mono font-bold text-lg text-slate-800 tracking-widest">5272 0000 1234 5678</p>
                      </div>
                    </CardContent>
                  </Card>
                )}

                {metodo === "spei" && (
                  <Card className="bg-blue-50 border-blue-200">
                    <CardContent className="p-6 space-y-3">
                      <h3 className="font-bold text-blue-800 flex items-center gap-2"><Wallet className="w-5 h-5" />Transferencia SPEI</h3>
                      {[
                        { label: "Banco", value: "BBVA Bancomer" },
                        { label: "CLABE Interbancaria", value: "012 180 0012345678 90" },
                        { label: "Beneficiario", value: "Mundo Travel S.A. de C.V." },
                        { label: "Concepto", value: "Reserva viaje Mundo Travel" },
                        { label: "Importe exacto", value: `$${formatNum(total)} MXN` },
                      ].map((item, i) => (
                        <div key={i} className="flex justify-between text-sm border-b border-blue-100 pb-2">
                          <span className="text-slate-500">{item.label}</span>
                          <span className="font-semibold text-slate-800">{item.value}</span>
                        </div>
                      ))}
                      <p className="text-xs text-blue-600">Una vez realizada la transferencia, envía tu comprobante a pagos@mundotravel.mx</p>
                    </CardContent>
                  </Card>
                )}

                {metodo === "paypal" && (
                  <Card className="bg-slate-50 border-slate-200">
                    <CardContent className="p-6 text-center space-y-4">
                      <div className="w-20 h-20 bg-[#003087] rounded-full flex items-center justify-center mx-auto">
                        <span className="text-white font-bold text-2xl italic">P</span>
                      </div>
                      <p className="text-slate-700 font-medium">Al hacer clic en Continuar, serás redirigido a PayPal para completar el pago de forma segura.</p>
                      <div className="grid grid-cols-2 gap-3 text-sm">
                        <div>
                          <Label className="text-xs text-slate-500 block mb-1">Email PayPal</Label>
                          <Input placeholder="tu@email.com" />
                        </div>
                        <div>
                          <Label className="text-xs text-slate-500 block mb-1">Contraseña</Label>
                          <Input type="password" placeholder="••••••••" />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )}

                <Button className="w-full bg-[#E91E8C] hover:bg-[#C2185B]" onClick={confirmar} disabled={tokenizando}>
                  {tokenizando ? "Procesando..." : <><span>Revisar pedido</span><ChevronRight className="w-4 h-4 ml-2" /></>}
                </Button>
              </div>
            )}

            {/* PASO: CONFIRMACIÓN */}
            {paso === "confirmacion" && (
              <div className="space-y-4">
                <button onClick={() => setPaso("datos")} className="flex items-center gap-2 text-slate-500 hover:text-slate-800 text-sm transition-colors">
                  <ArrowLeft className="w-4 h-4" /> Editar datos
                </button>
                <h2 className="text-xl font-bold text-slate-800">Confirmar pago</h2>
                <Card className="border-2 border-[#E91E8C]/20">
                  <CardContent className="p-5 space-y-3">
                    <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg">
                      <MapPin className="w-5 h-5 text-[#E91E8C]" />
                      <div>
                        <p className="font-semibold text-slate-800">{destino}</p>
                        <p className="text-xs text-slate-500">{duracion}</p>
                      </div>
                    </div>
                    <div className="space-y-2 text-sm">
                      {[
                        { label: "Método de pago", value: metodosDisponibles.find(m => m.id === metodo)?.label ?? "" },
                        { label: "Personas", value: `${personas} personas` },
                        { label: "Subtotal", value: `$${formatNum(subtotal)} MXN` },
                        { label: "IVA (16%)", value: `$${formatNum(iva)} MXN` },
                        ...(cuponAplicado ? [{ label: "Descuento cupón", value: `-$${formatNum(descuento)} MXN` }] : []),
                      ].map((item, i) => (
                        <div key={i} className="flex justify-between py-1 border-b border-slate-100">
                          <span className="text-slate-500">{item.label}</span>
                          <span className={`font-medium ${item.label.includes("Descuento") ? "text-green-600" : "text-slate-800"}`}>{item.value}</span>
                        </div>
                      ))}
                      <div className="flex justify-between pt-2 font-bold text-lg">
                        <span className="text-slate-800">Total a pagar</span>
                        <span className="text-[#E91E8C]">${formatNum(total)} MXN</span>
                      </div>
                    </div>
                    {/* Token de tarjeta — demuestra que el PAN nunca se almacena */}
                    {paymentToken && (
                      <div className="bg-slate-50 rounded-lg p-3 border border-slate-200">
                        <p className="text-xs text-slate-500 mb-1 flex items-center gap-1">
                          <Shield className="w-3 h-3 text-green-600" />
                          Tarjeta tokenizada de forma segura
                        </p>
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-mono text-xs bg-white border border-slate-200 px-2 py-1 rounded text-slate-600 truncate max-w-[220px]">
                            {paymentToken.token}
                          </span>
                          <span className="text-xs text-slate-500">
                            {paymentToken.brand} •••• {paymentToken.last4}
                          </span>
                        </div>
                        <p className="text-xs text-slate-400 mt-1">
                          El número de tarjeta completo nunca fue almacenado.
                        </p>
                      </div>
                    )}
                    <div className="flex items-center gap-2 p-3 bg-green-50 rounded-lg text-sm text-green-700">
                      <Shield className="w-4 h-4 shrink-0" />
                      <span>Pago protegido con cifrado AES-256-GCM</span>
                    </div>
                  </CardContent>
                </Card>
                <div className="p-3 bg-amber-50 border border-amber-200 rounded-lg text-xs text-amber-800 flex gap-2">
                  <Lock className="w-4 h-4 shrink-0" />
                  <span>Esta es una <strong>simulación de UI</strong>. No se procesará ningún cargo ni se almacenarán tus datos bancarios.</span>
                </div>
                <Button className="w-full bg-[#E91E8C] hover:bg-[#C2185B] text-base py-6" onClick={pagar}>
                  <Lock className="w-5 h-5 mr-2" />
                  Pagar ${formatNum(total)} MXN
                </Button>
              </div>
            )}

            {/* PASO: ÉXITO */}
            {paso === "exito" && (
              <div className="space-y-4">
                <div className="text-center py-6">
                  <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="w-12 h-12 text-green-500" />
                  </div>
                  <h2 className="text-3xl font-bold text-slate-800 mb-2">Pago exitoso</h2>
                  <p className="text-slate-500">Tu reserva ha sido confirmada</p>
                </div>
                <Card className="border-2 border-green-200 bg-green-50">
                  <CardContent className="p-5 text-center">
                    <p className="text-sm text-slate-600 mb-1">Número de confirmación</p>
                    <p className="text-3xl font-mono font-bold text-green-700 tracking-wider">{folio}</p>
                    <p className="text-xs text-slate-500 mt-2">Revisa tu correo para el itinerario completo</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-5">
                    <div className="space-y-2 text-sm">
                      {[
                        { label: "Destino", value: destino },
                        { label: "Duración", value: duracion },
                        { label: "Personas", value: `${personas}` },
                        { label: "Total pagado", value: `$${formatNum(total)} MXN` },
                        { label: "Método", value: metodosDisponibles.find(m => m.id === metodo)?.label ?? "" },
                      ].map((item, i) => (
                        <div key={i} className="flex justify-between py-1.5 border-b border-slate-100">
                          <span className="text-slate-500">{item.label}</span>
                          <span className="font-semibold text-slate-800">{item.value}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
                <Button className="w-full bg-[#E91E8C] hover:bg-[#C2185B]" onClick={() => { if (onClose) onClose(); setPaso("metodo"); setFolio("") }}>
                  Ver mis viajes
                </Button>
              </div>
            )}
          </div>

          {/* Panel derecho: resumen */}
          <div className="space-y-4">
            <Card className="sticky top-4">
              <CardHeader className="pb-3">
                <CardTitle className="text-base">Resumen de compra</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="aspect-video bg-gradient-to-br from-[#E91E8C]/20 to-[#00BCD4]/20 rounded-xl overflow-hidden flex items-center justify-center">
                  <MapPin className="w-12 h-12 text-[#E91E8C]" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-800 text-lg">{destino}</h3>
                  <div className="flex items-center gap-2 mt-1 text-sm text-slate-500">
                    <Calendar className="w-4 h-4" />{duracion}
                  </div>
                  <div className="flex items-center gap-2 mt-0.5 text-sm text-slate-500">
                    <Users className="w-4 h-4" />{personas} {personas === 1 ? "persona" : "personas"}
                  </div>
                </div>
                <div className="border-t pt-3 space-y-1.5 text-sm">
                  <div className="flex justify-between text-slate-600">
                    <span>Precio por persona</span>
                    <span>${formatNum(precio)}</span>
                  </div>
                  <div className="flex justify-between text-slate-600">
                    <span>Subtotal ({personas} pax)</span>
                    <span>${formatNum(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-slate-600">
                    <span>IVA 16%</span>
                    <span>${formatNum(iva)}</span>
                  </div>
                  {cuponAplicado && (
                    <div className="flex justify-between text-green-600">
                      <span>Descuento</span>
                      <span>-${formatNum(descuento)}</span>
                    </div>
                  )}
                  <div className="flex justify-between font-bold text-lg pt-2 border-t">
                    <span>Total</span>
                    <span className="text-[#E91E8C]">${formatNum(total)} MXN</span>
                  </div>
                </div>

                {/* Cupón */}
                {!cuponAplicado && paso !== "exito" && (
                  <div className="space-y-2">
                    <Label className="text-xs text-slate-500 flex items-center gap-1"><Tag className="w-3 h-3" />Código de descuento</Label>
                    <div className="flex gap-2">
                      <Input value={cupon} onChange={e => setCupon(e.target.value.toUpperCase())} placeholder="MUNDO20" className="flex-1 text-sm" />
                      <Button variant="outline" size="sm" onClick={aplicarCupon}>Aplicar</Button>
                    </div>
                    {cuponError && <p className="text-xs text-red-500">{cuponError}</p>}
                  </div>
                )}
                {cuponAplicado && (
                  <div className="flex items-center gap-2 p-2 bg-green-50 rounded-lg text-sm text-green-700">
                    <CheckCircle className="w-4 h-4" /><span>Cupón aplicado: 10% de descuento</span>
                  </div>
                )}

                {/* Garantías */}
                <div className="border-t pt-3 space-y-2">
                  {[
                    { icon: Shield, text: "Pago 100% seguro" },
                    { icon: CheckCircle, text: "Cancelación gratuita 48h" },
                    { icon: Lock, text: "Datos cifrados SSL" },
                  ].map((g, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-slate-600">
                      <g.icon className="w-3.5 h-3.5 text-green-500" />{g.text}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
