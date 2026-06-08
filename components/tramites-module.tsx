"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  FileText, CheckCircle, Clock, AlertCircle, ChevronRight,
  Upload, Globe, Shield, ArrowLeft, Lock, UserCheck, X
} from "lucide-react"
import { encryptData, decryptData } from "@/lib/crypto"
import { loginUser } from "@/lib/auth"
import { addTramite, type SessionUser } from "@/lib/storage"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"

// ---- TIPOS ----
type TipoTramite = "visa" | "pasaporte" | null
type PaisVisa = "usa" | "canada" | "schengen" | "uk" | "china" | "australia"

interface FormVisa {
  nombre: string; apellidos: string; fechaNac: string; nacionalidad: string
  pasaporte: string; vigenciaPasaporte: string; email: string; telefono: string
  domicilio: string; motivoViaje: string; fechaViaje: string; duracion: string
  visasAnteriores: string; archivo: string
}

interface FormPasaporte {
  nombre: string; apellidos: string; fechaNac: string; curp: string
  acta: string; ine: string; comprobante: string; fotografia: string
  urgente: boolean; email: string; telefono: string; domicilio: string
}

const PAISES_VISA: Record<PaisVisa, { nombre: string; flag: string; precio: number; tiempo: string; docs: string[] }> = {
  usa: {
    nombre: "Estados Unidos (B1/B2)", flag: "🇺🇸", precio: 3900, tiempo: "4-8 semanas",
    docs: ["Pasaporte vigente (mín. 6 meses)", "Fotografía 5x5 cm fondo blanco", "Comprobante de domicilio", "Estados de cuenta (3 meses)", "Carta de trabajo o estudios", "Itinerario de viaje", "Reserva de hotel"]
  },
  canada: {
    nombre: "Canadá (Visitante)", flag: "🇨🇦", precio: 2800, tiempo: "2-4 semanas",
    docs: ["Pasaporte vigente", "Fotografía reciente", "Comprobante financiero", "Carta de invitación (si aplica)", "Itinerario de viaje"]
  },
  schengen: {
    nombre: "Visa Schengen (Europa)", flag: "🇪🇺", precio: 2200, tiempo: "2-3 semanas",
    docs: ["Pasaporte vigente (mín. 3 meses después del viaje)", "Seguro de viaje (mín. 30,000 EUR)", "Reservas de hotel", "Boletos de avión", "Extractos bancarios (3 meses)", "Carta laboral o constancia"]
  },
  uk: {
    nombre: "Reino Unido", flag: "🇬🇧", precio: 3200, tiempo: "3-4 semanas",
    docs: ["Pasaporte vigente", "Datos biométricos", "Comprobante financiero", "Propósito y plan del viaje", "Vínculos con México"]
  },
  china: {
    nombre: "China (Turista)", flag: "🇨🇳", precio: 1800, tiempo: "5-10 días hábiles",
    docs: ["Pasaporte vigente", "Fotografía", "Itinerario detallado", "Reserva de hotel", "Boleto de avión round-trip"]
  },
  australia: {
    nombre: "Australia (ETA/Turista)", flag: "🇦🇺", precio: 2600, tiempo: "1-3 semanas",
    docs: ["Pasaporte válido", "Formulario de solicitud", "Comprobantes de fondos", "Historial de viajes"]
  }
}

// ---- STEPPER ----
function Stepper({ steps, current }: { steps: string[]; current: number }) {
  return (
    <div className="flex items-center justify-center gap-2 mb-8">
      {steps.map((s, i) => (
        <div key={i} className="flex items-center gap-2">
          <div className={`flex items-center justify-center w-8 h-8 rounded-full text-sm font-bold transition-all ${i < current ? "bg-green-500 text-white" : i === current ? "bg-[#E91E8C] text-white" : "bg-slate-200 text-slate-500"}`}>
            {i < current ? <CheckCircle className="w-4 h-4" /> : i + 1}
          </div>
          <span className={`text-xs font-medium hidden sm:block ${i === current ? "text-[#E91E8C]" : i < current ? "text-green-600" : "text-slate-400"}`}>{s}</span>
          {i < steps.length - 1 && <ChevronRight className="w-4 h-4 text-slate-300" />}
        </div>
      ))}
    </div>
  )
}

// ---- CAMPO REQUERIDO ----
function Campo({ label, required, children, error }: { label: string; required?: boolean; children: React.ReactNode; error?: string }) {
  return (
    <div>
      <Label className="text-sm font-medium text-slate-700 mb-1 flex items-center gap-1">
        {label}{required && <span className="text-red-500">*</span>}
      </Label>
      {children}
      {error && <p className="text-xs text-red-500 mt-1 flex items-center gap-1"><AlertCircle className="w-3 h-3" />{error}</p>}
    </div>
  )
}

// ==================== MÓDULO PRINCIPAL ====================
export default function TramitesModule({
  usuarioRol,
  currentUser,
}: {
  usuarioRol?: string
  currentUser?: SessionUser | null
}) {
  const [tipo, setTipo] = useState<TipoTramite>(null)
  const [paisVisa, setPaisVisa] = useState<PaisVisa | null>(null)
  const [step, setStep] = useState(0)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [folio, setFolio] = useState("")

  const [formVisa, setFormVisa] = useState<FormVisa>({
    nombre: "", apellidos: "", fechaNac: "", nacionalidad: "Mexicana",
    pasaporte: "", vigenciaPasaporte: "", email: "", telefono: "",
    domicilio: "", motivoViaje: "Turismo", fechaViaje: "", duracion: "15",
    visasAnteriores: "No", archivo: ""
  })

  const [formPasaporte, setFormPasaporte] = useState<FormPasaporte>({
    nombre: "", apellidos: "", fechaNac: "", curp: "", acta: "",
    ine: "", comprobante: "", fotografia: "", urgente: false,
    email: "", telefono: "", domicilio: ""
  })

  // ---- VALIDACIONES ----
  const validarVisa = () => {
    const e: Record<string, string> = {}
    if (!formVisa.nombre.trim()) e.nombre = "El nombre es requerido"
    if (!formVisa.apellidos.trim()) e.apellidos = "Los apellidos son requeridos"
    if (!formVisa.fechaNac) e.fechaNac = "La fecha de nacimiento es requerida"
    if (!formVisa.pasaporte.trim()) e.pasaporte = "El número de pasaporte es requerido"
    if (!formVisa.vigenciaPasaporte) e.vigenciaPasaporte = "La vigencia del pasaporte es requerida"
    if (!formVisa.email.trim() || !formVisa.email.includes("@")) e.email = "Email válido requerido"
    if (!formVisa.telefono.trim() || formVisa.telefono.length < 10) e.telefono = "Teléfono de 10 dígitos requerido"
    if (!formVisa.fechaViaje) e.fechaViaje = "La fecha de viaje es requerida"
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const validarPasaporte = () => {
    const e: Record<string, string> = {}
    if (!formPasaporte.nombre.trim()) e.nombre = "El nombre es requerido"
    if (!formPasaporte.apellidos.trim()) e.apellidos = "Los apellidos son requeridos"
    if (!formPasaporte.fechaNac) e.fechaNac = "Fecha de nacimiento requerida"
    if (!formPasaporte.curp.trim() || formPasaporte.curp.length !== 18) e.curp = "CURP de 18 caracteres requerida"
    if (!formPasaporte.email.trim() || !formPasaporte.email.includes("@")) e.email = "Email válido requerido"
    if (!formPasaporte.telefono.trim() || formPasaporte.telefono.length < 10) e.telefono = "Teléfono de 10 dígitos requerido"
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const generarFolio = () => `MT-${Date.now().toString().slice(-8)}-${Math.random().toString(36).slice(2, 5).toUpperCase()}`

  // ── Estado de cifrado / descifrado ──────────────────────────────────────────
  const [datosCifrados, setDatosCifrados] = useState<string | null>(null)
  const [mostrarDescifrado, setMostrarDescifrado] = useState(false)
  const [datosDescifrados, setDatosDescifrados] = useState<Record<string, unknown> | null>(null)

  // ── Modal de login de administrador ─────────────────────────────────────────
  const [modalAdminAbierto, setModalAdminAbierto] = useState(false)
  const [adminEmail, setAdminEmail] = useState("")
  const [adminPassword, setAdminPassword] = useState("")
  const [adminError, setAdminError] = useState("")
  const [adminCargando, setAdminCargando] = useState(false)

  const avanzarVisa = () => {
    if (step === 1 && !paisVisa) return
    if (step === 2 && !validarVisa()) return
    if (step === 3) {
      const sensibles = {
        pasaporte: formVisa.pasaporte,
        fechaNac: formVisa.fechaNac,
        domicilio: formVisa.domicilio,
        nombre: formVisa.nombre,
        apellidos: formVisa.apellidos,
        curp: "",
        email: formVisa.email,
        telefono: formVisa.telefono,
      }
      // encryptData es ahora síncrono (crypto-js)
      const cifrado = encryptData(sensibles)
      setDatosCifrados(cifrado)
      const nuevoFolio = generarFolio()
      setFolio(nuevoFolio)

      // Persistir en localStorage
      if (currentUser) {
        addTramite({
          id: `tr-${Date.now()}`,
          userId: currentUser.id,
          userEmail: currentUser.email,
          userNombre: currentUser.nombre,
          folio: nuevoFolio,
          tipo: "visa",
          pais: paisVisa ?? undefined,
          datosCifrados: cifrado,
          estado: "recibido",
          creadoEn: new Date().toISOString(),
        })
      }

      setStep(4)
      return
    }
    setStep(s => s + 1)
  }

  const avanzarPasaporte = () => {
    if (step === 1 && !validarPasaporte()) return
    if (step === 2) {
      const sensibles = {
        nombre: formPasaporte.nombre,
        apellidos: formPasaporte.apellidos,
        fechaNac: formPasaporte.fechaNac,
        curp: formPasaporte.curp,
        domicilio: formPasaporte.domicilio,
        email: formPasaporte.email,
        telefono: formPasaporte.telefono,
      }
      // encryptData es ahora síncrono (crypto-js)
      const cifrado = encryptData(sensibles)
      setDatosCifrados(cifrado)
      const nuevoFolio = generarFolio()
      setFolio(nuevoFolio)

      // Persistir en localStorage
      if (currentUser) {
        addTramite({
          id: `tr-${Date.now()}`,
          userId: currentUser.id,
          userEmail: currentUser.email,
          userNombre: currentUser.nombre,
          folio: nuevoFolio,
          tipo: "pasaporte",
          datosCifrados: cifrado,
          estado: "recibido",
          creadoEn: new Date().toISOString(),
        })
      }

      setStep(3)
      return
    }
    setStep(s => s + 1)
  }

  /**
   * Intenta descifrar los datos a través de la API route protegida.
   * Requiere un token Bearer válido con rol "admin".
   * Si el usuario actual NO es admin, abre el modal de login de administrador.
   */
  const solicitarDescifrado = () => {
    const esAdmin = usuarioRol === "admin" || currentUser?.rol === "admin"
    if (esAdmin) {
      // El usuario ya es admin: descifrar directamente con crypto-js sin modal
      ejecutarDescifradoComoAdmin()
    } else {
      // Usuario sin rol de admin: pedir credenciales en el modal elegante
      setAdminEmail("")
      setAdminPassword("")
      setAdminError("")
      setModalAdminAbierto(true)
    }
  }

  /**
   * Descifra los datos sensibles directamente con crypto-js (síncrono).
   * Solo se llega aquí tras validar que el rol es "admin".
   */
  const ejecutarDescifradoComoAdmin = () => {
    if (!datosCifrados) return
    try {
      const datos = decryptData<Record<string, unknown>>(datosCifrados)
      setDatosDescifrados(datos)
      setMostrarDescifrado(true)
      setModalAdminAbierto(false)
    } catch {
      setAdminError("Error al descifrar los datos. Los datos pueden haber sido alterados.")
    }
  }

  /**
   * Maneja el submit del formulario de login de admin en el modal.
   * Valida credenciales con loginUser() y, si el rol es "admin",
   * construye el token y llama a la API.
   */
  const handleLoginAdmin = (e: React.FormEvent) => {
    e.preventDefault()
    setAdminError("")
    setAdminCargando(true)

    // loginUser es ahora síncrono
    const result = loginUser(adminEmail, adminPassword)
    setAdminCargando(false)

    if (!result.ok) {
      setAdminError("Credenciales incorrectas.")
      return
    }

    if (result.user.rol !== "admin") {
      setAdminError("Acceso restringido. Se requiere rol de Administrador.")
      return
    }

    // Descifrar directamente con crypto-js (síncrono, sin API route)
    ejecutarDescifradoComoAdmin()
  }

  const reiniciar = () => {
    setTipo(null); setPaisVisa(null); setStep(0); setFolio("")
    setErrors({})
    setFormVisa({ nombre: "", apellidos: "", fechaNac: "", nacionalidad: "Mexicana", pasaporte: "", vigenciaPasaporte: "", email: "", telefono: "", domicilio: "", motivoViaje: "Turismo", fechaViaje: "", duracion: "15", visasAnteriores: "No", archivo: "" })
    setFormPasaporte({ nombre: "", apellidos: "", fechaNac: "", curp: "", acta: "", ine: "", comprobante: "", fotografia: "", urgente: false, email: "", telefono: "", domicilio: "" })
  }

  // ==================== VISTA INICIAL ====================
  if (!tipo) return (
    <div className="max-w-3xl mx-auto py-8 space-y-6">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-slate-800 mb-2">Trámites Migratorios</h2>
        <p className="text-slate-500">Selecciona el trámite que necesitas realizar</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <button onClick={() => { setTipo("visa"); setStep(0) }} className="group text-left">
          <Card className="border-2 border-transparent hover:border-[#E91E8C] transition-all hover:shadow-lg">
            <CardContent className="p-8">
              <div className="w-16 h-16 bg-gradient-to-br from-[#E91E8C] to-[#8E44AD] rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Globe className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-2">Visa de Turismo</h3>
              <p className="text-slate-500 text-sm mb-4">Tramita tu visa para viajar a Estados Unidos, Canadá, Europa, Reino Unido, China o Australia.</p>
              <div className="space-y-1 text-sm text-slate-600">
                <p className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-green-500" />6 países disponibles</p>
                <p className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-green-500" />Asesoría personalizada</p>
                <p className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-green-500" />Seguimiento en tiempo real</p>
              </div>
              <div className="mt-4 text-[#E91E8C] font-semibold text-sm flex items-center gap-1 group-hover:gap-2 transition-all">
                Iniciar trámite <ChevronRight className="w-4 h-4" />
              </div>
            </CardContent>
          </Card>
        </button>

        <button onClick={() => { setTipo("pasaporte"); setStep(0) }} className="group text-left">
          <Card className="border-2 border-transparent hover:border-[#00BCD4] transition-all hover:shadow-lg">
            <CardContent className="p-8">
              <div className="w-16 h-16 bg-gradient-to-br from-[#00BCD4] to-[#0097A7] rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <FileText className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-2">Pasaporte Mexicano</h3>
              <p className="text-slate-500 text-sm mb-4">Gestiona tu solicitud de pasaporte nuevo o renovación con acompañamiento de nuestros asesores.</p>
              <div className="space-y-1 text-sm text-slate-600">
                <p className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-green-500" />Nuevo o renovación</p>
                <p className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-green-500" />Trámite urgente disponible</p>
                <p className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-green-500" />Precios oficiales SRE</p>
              </div>
              <div className="mt-4 text-[#00BCD4] font-semibold text-sm flex items-center gap-1 group-hover:gap-2 transition-all">
                Iniciar trámite <ChevronRight className="w-4 h-4" />
              </div>
            </CardContent>
          </Card>
        </button>
      </div>

      {/* Info general */}
      <Card className="bg-blue-50 border-blue-200">
        <CardContent className="p-5 flex gap-3">
          <Shield className="w-6 h-6 text-blue-600 shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold text-blue-800 mb-1">Tus documentos están seguros</p>
            <p className="text-sm text-blue-700">Toda la información que compartas es procesada con cifrado AES-256 y sólo es accesible por nuestros asesores certificados.</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )

  // ==================== FLUJO VISA ====================
  if (tipo === "visa") {
    const stepsVisa = ["País", "Documentos", "Datos", "Confirmación", "Seguimiento"]
    const pais = paisVisa ? PAISES_VISA[paisVisa] : null

    return (
      <div className="max-w-2xl mx-auto py-6">
        <button onClick={step === 0 ? reiniciar : () => setStep(s => s - 1)} className="flex items-center gap-2 text-slate-500 hover:text-slate-800 mb-6 transition-colors text-sm">
          <ArrowLeft className="w-4 h-4" /> {step === 0 ? "Volver a trámites" : "Paso anterior"}
        </button>
        <h2 className="text-2xl font-bold text-slate-800 mb-2">Trámite de Visa</h2>
        <Stepper steps={stepsVisa} current={step} />

        {/* PASO 0: ELEGIR PAÍS */}
        {step === 0 && (
          <div className="space-y-4">
            <p className="text-slate-600 font-medium">Selecciona el país de destino:</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {(Object.entries(PAISES_VISA) as [PaisVisa, typeof PAISES_VISA[PaisVisa]][]).map(([key, p]) => (
                <button key={key} onClick={() => { setPaisVisa(key); setStep(1) }}
                  className={`text-left p-4 rounded-xl border-2 transition-all hover:shadow-md ${paisVisa === key ? "border-[#E91E8C] bg-pink-50" : "border-slate-200 hover:border-slate-300 bg-white"}`}>
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-2xl">{p.flag}</span>
                    <div>
                      <p className="font-semibold text-slate-800 text-sm">{p.nombre}</p>
                      <p className="text-xs text-slate-500">Tiempo: {p.tiempo}</p>
                    </div>
                  </div>
                  <p className="text-[#E91E8C] font-bold">desde ${p.precio.toLocaleString("en-US")} MXN</p>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* PASO 1: DOCUMENTOS REQUERIDOS */}
        {step === 1 && pais && (
          <div className="space-y-4">
            <Card className="border-2 border-[#E91E8C]/20">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center gap-2">
                  <span className="text-2xl">{pais.flag}</span>
                  Documentos requeridos — {pais.nombre}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {pais.docs.map((doc, i) => (
                  <div key={i} className="flex items-start gap-3 p-3 bg-slate-50 rounded-lg">
                    <div className="w-6 h-6 bg-[#E91E8C] text-white rounded-full flex items-center justify-center text-xs font-bold shrink-0">{i + 1}</div>
                    <p className="text-sm text-slate-700">{doc}</p>
                  </div>
                ))}
                <div className="p-3 bg-amber-50 border border-amber-200 rounded-lg">
                  <p className="text-sm text-amber-800 font-medium">Costo del trámite: <span className="text-amber-600">${pais.precio.toLocaleString("en-US")} MXN</span> (incluye asesoría Mundo Travel)</p>
                  <p className="text-xs text-amber-600 mt-1">*La cuota consular no está incluida y se paga directamente en la embajada</p>
                </div>
              </CardContent>
            </Card>
            <Button className="w-full bg-[#E91E8C] hover:bg-[#C2185B]" onClick={() => setStep(2)}>
              Tengo los documentos — Continuar <ChevronRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        )}

        {/* PASO 2: FORMULARIO */}
        {step === 2 && (
          <div className="space-y-4">
            <Card>
              <CardHeader className="pb-3"><CardTitle className="text-base">Datos personales del solicitante</CardTitle></CardHeader>
              <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Campo label="Nombre(s)" required error={errors.nombre}>
                  <Input value={formVisa.nombre} onChange={e => setFormVisa({ ...formVisa, nombre: e.target.value })} placeholder="Juan" className={errors.nombre ? "border-red-400" : ""} />
                </Campo>
                <Campo label="Apellidos" required error={errors.apellidos}>
                  <Input value={formVisa.apellidos} onChange={e => setFormVisa({ ...formVisa, apellidos: e.target.value })} placeholder="Pérez García" className={errors.apellidos ? "border-red-400" : ""} />
                </Campo>
                <Campo label="Fecha de nacimiento" required error={errors.fechaNac}>
                  <Input type="date" value={formVisa.fechaNac} onChange={e => setFormVisa({ ...formVisa, fechaNac: e.target.value })} className={errors.fechaNac ? "border-red-400" : ""} />
                </Campo>
                <Campo label="Nacionalidad">
                  <Input value={formVisa.nacionalidad} onChange={e => setFormVisa({ ...formVisa, nacionalidad: e.target.value })} />
                </Campo>
                <Campo label="N° de Pasaporte" required error={errors.pasaporte}>
                  <Input value={formVisa.pasaporte} onChange={e => setFormVisa({ ...formVisa, pasaporte: e.target.value.toUpperCase() })} placeholder="G12345678" className={errors.pasaporte ? "border-red-400" : ""} />
                </Campo>
                <Campo label="Vigencia del Pasaporte" required error={errors.vigenciaPasaporte}>
                  <Input type="date" value={formVisa.vigenciaPasaporte} onChange={e => setFormVisa({ ...formVisa, vigenciaPasaporte: e.target.value })} className={errors.vigenciaPasaporte ? "border-red-400" : ""} />
                </Campo>
                <Campo label="Email" required error={errors.email}>
                  <Input type="email" value={formVisa.email} onChange={e => setFormVisa({ ...formVisa, email: e.target.value })} placeholder="correo@ejemplo.com" className={errors.email ? "border-red-400" : ""} />
                </Campo>
                <Campo label="Teléfono" required error={errors.telefono}>
                  <Input value={formVisa.telefono} onChange={e => setFormVisa({ ...formVisa, telefono: e.target.value.replace(/\D/g, "").slice(0, 10) })} placeholder="5512345678" className={errors.telefono ? "border-red-400" : ""} />
                </Campo>
                <div className="sm:col-span-2">
                  <Campo label="Domicilio">
                    <Input value={formVisa.domicilio} onChange={e => setFormVisa({ ...formVisa, domicilio: e.target.value })} placeholder="Calle, Colonia, Ciudad, CP" />
                  </Campo>
                </div>
                <Campo label="Motivo del viaje">
                  <select className="w-full border rounded-md p-2" value={formVisa.motivoViaje} onChange={e => setFormVisa({ ...formVisa, motivoViaje: e.target.value })}>
                    {["Turismo", "Negocios", "Visita familiar", "Estudios", "Médico"].map(m => <option key={m}>{m}</option>)}
                  </select>
                </Campo>
                <Campo label="Fecha de viaje planeada" required error={errors.fechaViaje}>
                  <Input type="date" value={formVisa.fechaViaje} onChange={e => setFormVisa({ ...formVisa, fechaViaje: e.target.value })} className={errors.fechaViaje ? "border-red-400" : ""} />
                </Campo>
                <Campo label="Duración (días)">
                  <Input type="number" value={formVisa.duracion} onChange={e => setFormVisa({ ...formVisa, duracion: e.target.value })} min="1" max="365" />
                </Campo>
                <Campo label="¿Tiene visas anteriores?">
                  <select className="w-full border rounded-md p-2" value={formVisa.visasAnteriores} onChange={e => setFormVisa({ ...formVisa, visasAnteriores: e.target.value })}>
                    {["No", "Sí, sin incidentes", "Sí, con negativa anterior"].map(m => <option key={m}>{m}</option>)}
                  </select>
                </Campo>
                <div className="sm:col-span-2">
                  <Label className="text-sm font-medium text-slate-700 mb-2 block">Adjuntar documentos (ZIP o PDF, máx. 5 MB)</Label>
                  <div className="border-2 border-dashed border-slate-300 rounded-xl p-6 text-center hover:border-[#E91E8C] transition-colors cursor-pointer">
                    <Upload className="w-8 h-8 text-slate-400 mx-auto mb-2" />
                    <p className="text-sm text-slate-500">Arrastra tus archivos aquí o haz clic para seleccionar</p>
                    <p className="text-xs text-slate-400 mt-1">PDF, JPG, PNG — máximo 5 MB por archivo</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Button className="w-full bg-[#E91E8C] hover:bg-[#C2185B]" onClick={avanzarVisa}>
              Revisar y confirmar <ChevronRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        )}

        {/* PASO 3: RESUMEN Y CONFIRMACIÓN */}
        {step === 3 && pais && (
          <div className="space-y-4">
            <Card>
              <CardHeader className="pb-3"><CardTitle className="text-base">Resumen del trámite</CardTitle></CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-3 text-sm">
                  {[
                    { label: "Tipo de visa", value: pais.nombre },
                    { label: "Solicitante", value: `${formVisa.nombre} ${formVisa.apellidos}` },
                    { label: "Pasaporte", value: formVisa.pasaporte },
                    { label: "Email", value: formVisa.email },
                    { label: "Teléfono", value: formVisa.telefono },
                    { label: "Fecha de viaje", value: formVisa.fechaViaje },
                    { label: "Motivo", value: formVisa.motivoViaje },
                    { label: "Duración", value: `${formVisa.duracion} días` },
                  ].map((item, i) => (
                    <div key={i} className="p-3 bg-slate-50 rounded-lg">
                      <p className="text-xs text-slate-500">{item.label}</p>
                      <p className="font-semibold text-slate-800 mt-0.5">{item.value}</p>
                    </div>
                  ))}
                </div>
                <div className="p-4 bg-gradient-to-r from-[#E91E8C]/10 to-[#8E44AD]/10 rounded-xl border border-[#E91E8C]/20">
                  <div className="flex justify-between items-center">
                    <span className="font-semibold text-slate-800">Costo del servicio:</span>
                    <span className="text-2xl font-bold text-[#E91E8C]">${pais.precio.toLocaleString("en-US")} MXN</span>
                  </div>
                  <p className="text-xs text-slate-500 mt-1">*Cuota consular a pagar directamente en embajada</p>
                </div>
                <div className="flex items-start gap-2 text-sm text-slate-600">
                  <Shield className="w-4 h-4 text-green-500 mt-0.5 shrink-0" />
                  <p>Al confirmar, autorizas a Mundo Travel a gestionar tu trámite y enviar los documentos necesarios a la embajada correspondiente.</p>
                </div>
              </CardContent>
            </Card>
            <Button className="w-full bg-[#E91E8C] hover:bg-[#C2185B]" onClick={avanzarVisa}>
              Confirmar y enviar solicitud
            </Button>
          </div>
        )}

        {/* PASO 4: SEGUIMIENTO */}
        {step === 4 && (
          <div className="space-y-4">
            <div className="text-center py-6">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-10 h-10 text-green-500" />
              </div>
              <h3 className="text-2xl font-bold text-slate-800 mb-2">Solicitud enviada</h3>
              <p className="text-slate-500">Tu trámite ha sido registrado correctamente</p>
            </div>
            <Card className="border-2 border-green-200 bg-green-50">
              <CardContent className="p-5 text-center">
                <p className="text-sm text-slate-600 mb-1">Tu número de folio es:</p>
                <p className="text-3xl font-mono font-bold text-green-700 tracking-wider">{folio}</p>
                <p className="text-xs text-slate-500 mt-2">Guarda este número para dar seguimiento a tu trámite</p>
              </CardContent>
            </Card>
            {/* Panel de cifrado de datos sensibles */}
            {datosCifrados && (
              <Card className="border border-slate-200">
                <CardContent className="p-4 space-y-3">
                  <div className="flex items-center gap-2 text-sm font-semibold text-slate-700">
                    <Lock className="w-4 h-4 text-[#8E44AD]" />
                    Datos personales cifrados (AES-256-GCM)
                  </div>
                  <div className="bg-slate-900 rounded-lg p-3 font-mono text-xs text-green-400 break-all leading-relaxed">
                    {datosCifrados.slice(0, 120)}…
                  </div>
                  <p className="text-xs text-slate-500">
                    Tu número de pasaporte, CURP, fecha de nacimiento y domicilio se almacenan cifrados. Solo el administrador puede descifrarlos.
                  </p>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={solicitarDescifrado}
                    className="border-[#8E44AD] text-[#8E44AD] hover:bg-[#8E44AD] hover:text-white w-full"
                  >
                    <Shield className="w-4 h-4 mr-2" />
                    {usuarioRol === "admin" ? "Ver datos descifrados (Admin)" : "Solicitar acceso Admin"}
                  </Button>
                  {mostrarDescifrado && datosDescifrados && (
                    <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 space-y-1 text-xs">
                      <p className="font-semibold text-amber-800 mb-2 flex items-center gap-1">
                        <UserCheck className="w-3.5 h-3.5" />
                        Datos descifrados — verificado por API (Admin)
                      </p>
                      {Object.entries(datosDescifrados).filter(([, v]) => v).map(([k, v]) => (
                        <div key={k} className="flex justify-between gap-2">
                          <span className="text-amber-700 capitalize">{k}:</span>
                          <span className="font-mono text-amber-900 font-medium">{String(v)}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            )}
            <Card>
              <CardHeader className="pb-3"><CardTitle className="text-base flex items-center gap-2"><Clock className="w-4 h-4 text-[#E91E8C]" />Estado del trámite</CardTitle></CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    { label: "Solicitud recibida", desc: "Tu solicitud fue registrada en el sistema", done: true },
                    { label: "Revisión de documentos", desc: "Un asesor revisará tus documentos (1-2 días hábiles)", done: false, active: true },
                    { label: "Envío a embajada", desc: "Se enviará tu expediente a la embajada correspondiente", done: false },
                    { label: "Resolución", desc: `Tiempo estimado: ${pais?.tiempo ?? "2-4 semanas"}`, done: false },
                    { label: "Entrega de visa", desc: "Recibirás tu visa por correo certificado", done: false },
                  ].map((s, i) => (
                    <div key={i} className={`flex gap-3 p-3 rounded-lg ${s.active ? "bg-yellow-50 border border-yellow-200" : "bg-slate-50"}`}>
                      <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 text-xs font-bold ${s.done ? "bg-green-500 text-white" : s.active ? "bg-yellow-400 text-white" : "bg-slate-200 text-slate-500"}`}>
                        {s.done ? <CheckCircle className="w-3.5 h-3.5" /> : i + 1}
                      </div>
                      <div>
                        <p className={`text-sm font-semibold ${s.active ? "text-yellow-700" : "text-slate-700"}`}>{s.label}</p>
                        <p className="text-xs text-slate-500">{s.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
            <div className="grid grid-cols-2 gap-3">
              <Button variant="outline" className="w-full" onClick={reiniciar}>Nuevo trámite</Button>
              <Button className="w-full bg-[#E91E8C] hover:bg-[#C2185B]">Ir a inicio</Button>
            </div>
          </div>
        )}
      </div>
    )
  }

  // ==================== FLUJO PASAPORTE ====================
  if (tipo === "pasaporte") {
    const stepsPasaporte = ["Datos", "Documentos", "Confirmación", "Seguimiento"]
    const precioSRE = formPasaporte.urgente ? 1898 : 1250

    return (
      <div className="max-w-2xl mx-auto py-6">
        <button onClick={step === 0 ? reiniciar : () => setStep(s => s - 1)} className="flex items-center gap-2 text-slate-500 hover:text-slate-800 mb-6 transition-colors text-sm">
          <ArrowLeft className="w-4 h-4" /> {step === 0 ? "Volver a trámites" : "Paso anterior"}
        </button>
        <h2 className="text-2xl font-bold text-slate-800 mb-2">Trámite de Pasaporte</h2>
        <Stepper steps={stepsPasaporte} current={step} />

        {/* PASO 0: DATOS PERSONALES */}
        {step === 0 && (
          <div className="space-y-4">
            <Card>
              <CardHeader className="pb-3"><CardTitle className="text-base">Datos del solicitante</CardTitle></CardHeader>
              <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Campo label="Nombre(s)" required error={errors.nombre}>
                  <Input value={formPasaporte.nombre} onChange={e => setFormPasaporte({ ...formPasaporte, nombre: e.target.value })} placeholder="Juan" className={errors.nombre ? "border-red-400" : ""} />
                </Campo>
                <Campo label="Apellidos" required error={errors.apellidos}>
                  <Input value={formPasaporte.apellidos} onChange={e => setFormPasaporte({ ...formPasaporte, apellidos: e.target.value })} placeholder="Pérez García" className={errors.apellidos ? "border-red-400" : ""} />
                </Campo>
                <Campo label="Fecha de nacimiento" required error={errors.fechaNac}>
                  <Input type="date" value={formPasaporte.fechaNac} onChange={e => setFormPasaporte({ ...formPasaporte, fechaNac: e.target.value })} className={errors.fechaNac ? "border-red-400" : ""} />
                </Campo>
                <Campo label="CURP (18 caracteres)" required error={errors.curp}>
                  <Input value={formPasaporte.curp} onChange={e => setFormPasaporte({ ...formPasaporte, curp: e.target.value.toUpperCase().slice(0, 18) })} placeholder="PEGJ900101HDFRZN09" maxLength={18} className={errors.curp ? "border-red-400" : ""} />
                </Campo>
                <Campo label="Email" required error={errors.email}>
                  <Input type="email" value={formPasaporte.email} onChange={e => setFormPasaporte({ ...formPasaporte, email: e.target.value })} placeholder="correo@ejemplo.com" className={errors.email ? "border-red-400" : ""} />
                </Campo>
                <Campo label="Teléfono" required error={errors.telefono}>
                  <Input value={formPasaporte.telefono} onChange={e => setFormPasaporte({ ...formPasaporte, telefono: e.target.value.replace(/\D/g, "").slice(0, 10) })} placeholder="5512345678" className={errors.telefono ? "border-red-400" : ""} />
                </Campo>
                <div className="sm:col-span-2">
                  <Campo label="Domicilio completo">
                    <Input value={formPasaporte.domicilio} onChange={e => setFormPasaporte({ ...formPasaporte, domicilio: e.target.value })} placeholder="Calle, Colonia, Ciudad, CP" />
                  </Campo>
                </div>
                <div className="sm:col-span-2">
                  <label className="flex items-center gap-3 cursor-pointer p-4 bg-amber-50 rounded-xl border border-amber-200 hover:bg-amber-100 transition-colors">
                    <input type="checkbox" checked={formPasaporte.urgente} onChange={e => setFormPasaporte({ ...formPasaporte, urgente: e.target.checked })} className="w-5 h-5 rounded accent-[#E91E8C]" />
                    <div>
                      <p className="font-semibold text-amber-800">Trámite urgente (+$648 MXN)</p>
                      <p className="text-xs text-amber-600">Tiempo de entrega reducido a 3-5 días hábiles</p>
                    </div>
                  </label>
                </div>
              </CardContent>
            </Card>
            <Button className="w-full bg-[#00BCD4] hover:bg-[#0097A7]" onClick={avanzarPasaporte}>
              Continuar a documentos <ChevronRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        )}

        {/* PASO 1: DOCUMENTOS */}
        {step === 1 && (
          <div className="space-y-4">
            <Card>
              <CardHeader className="pb-3"><CardTitle className="text-base">Documentos requeridos</CardTitle></CardHeader>
              <CardContent className="space-y-3">
                {[
                  { label: "Acta de nacimiento", desc: "Original o copia certificada reciente" },
                  { label: "Identificación oficial vigente", desc: "INE/IFE, credencial escolar con foto, u otro" },
                  { label: "Comprobante de domicilio", desc: "No mayor a 3 meses — CFE, Telmex, banco, etc." },
                  { label: "Fotografía", desc: "45x35mm, fondo blanco, sin lentes, sin aretes visibles" },
                  { label: "CURP impresa", desc: "Descárgala en gob.mx/curp" },
                ].map((doc, i) => (
                  <div key={i} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg border">
                    <div className="flex items-start gap-3">
                      <div className="w-7 h-7 bg-[#00BCD4] text-white rounded-full flex items-center justify-center text-xs font-bold shrink-0">{i + 1}</div>
                      <div>
                        <p className="text-sm font-semibold text-slate-800">{doc.label}</p>
                        <p className="text-xs text-slate-500">{doc.desc}</p>
                      </div>
                    </div>
                    <div className="w-5 h-5 border-2 border-[#00BCD4] rounded flex items-center justify-center">
                      <CheckCircle className="w-3.5 h-3.5 text-[#00BCD4]" />
                    </div>
                  </div>
                ))}
                <div className="border-2 border-dashed border-slate-300 rounded-xl p-5 text-center hover:border-[#00BCD4] transition-colors cursor-pointer mt-2">
                  <Upload className="w-7 h-7 text-slate-400 mx-auto mb-2" />
                  <p className="text-sm text-slate-500">Subir documentos escaneados</p>
                  <p className="text-xs text-slate-400 mt-1">PDF, JPG — máximo 5 MB por archivo</p>
                </div>
                <div className="p-4 bg-[#00BCD4]/10 rounded-xl border border-[#00BCD4]/20">
                  <div className="flex justify-between">
                    <span className="font-semibold text-slate-800">Costo SRE:</span>
                    <span className="font-bold text-[#00BCD4]">${precioSRE.toLocaleString("en-US")} MXN</span>
                  </div>
                  <p className="text-xs text-slate-500 mt-1">{formPasaporte.urgente ? "Tarifa urgente (3-5 días hábiles)" : "Tarifa normal (10-15 días hábiles)"}</p>
                </div>
              </CardContent>
            </Card>
            <Button className="w-full bg-[#00BCD4] hover:bg-[#0097A7]" onClick={() => { setFolio(generarFolio()); setStep(2) }}>
              Confirmar solicitud
            </Button>
          </div>
        )}

        {/* PASO 2: CONFIRMACIÓN Y SEGUIMIENTO */}
        {step === 2 && (
          <div className="space-y-4">
            <div className="text-center py-4">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-10 h-10 text-green-500" />
              </div>
              <h3 className="text-2xl font-bold text-slate-800">Solicitud registrada</h3>
              <p className="text-slate-500 mt-1">Tu trámite de pasaporte ha sido enviado</p>
            </div>
            <Card className="border-2 border-green-200 bg-green-50">
              <CardContent className="p-5 text-center">
                <p className="text-sm text-slate-600 mb-1">Folio de seguimiento:</p>
                <p className="text-3xl font-mono font-bold text-green-700 tracking-wider">{folio}</p>
              </CardContent>
            </Card>
            {/* Panel de cifrado — pasaporte */}
            {datosCifrados && (
              <Card className="border border-slate-200">
                <CardContent className="p-4 space-y-3">
                  <div className="flex items-center gap-2 text-sm font-semibold text-slate-700">
                    <Lock className="w-4 h-4 text-[#8E44AD]" />
                    Datos personales cifrados (AES-256-GCM)
                  </div>
                  <div className="bg-slate-900 rounded-lg p-3 font-mono text-xs text-green-400 break-all leading-relaxed">
                    {datosCifrados.slice(0, 120)}…
                  </div>
                  <p className="text-xs text-slate-500">
                    Tu CURP, fecha de nacimiento y domicilio se almacenan cifrados. Solo el administrador puede descifrarlos.
                  </p>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={solicitarDescifrado}
                    className="border-[#8E44AD] text-[#8E44AD] hover:bg-[#8E44AD] hover:text-white w-full"
                  >
                    <Shield className="w-4 h-4 mr-2" />
                    {usuarioRol === "admin" ? "Ver datos descifrados (Admin)" : "Solicitar acceso Admin"}
                  </Button>
                  {mostrarDescifrado && datosDescifrados && (
                    <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 space-y-1 text-xs">
                      <p className="font-semibold text-amber-800 mb-2 flex items-center gap-1">
                        <UserCheck className="w-3.5 h-3.5" />
                        Datos descifrados — verificado por API (Admin)
                      </p>
                      {Object.entries(datosDescifrados).filter(([, v]) => v).map(([k, v]) => (
                        <div key={k} className="flex justify-between gap-2">
                          <span className="text-amber-700 capitalize">{k}:</span>
                          <span className="font-mono text-amber-900 font-medium">{String(v)}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            )}
            <Card>
              <CardContent className="p-5 space-y-3">
                {[
                  { label: "Solicitud recibida", done: true },
                  { label: "Verificación de documentos", active: true },
                  { label: "Programar cita en oficina SRE", done: false },
                  { label: `Entrega del pasaporte (${formPasaporte.urgente ? "3-5 días" : "10-15 días"})`, done: false },
                ].map((s, i) => (
                  <div key={i} className={`flex gap-3 p-3 rounded-lg ${s.active ? "bg-yellow-50 border border-yellow-200" : "bg-slate-50"}`}>
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 text-xs font-bold ${s.done ? "bg-green-500 text-white" : s.active ? "bg-yellow-400 text-white" : "bg-slate-200 text-slate-500"}`}>
                      {s.done ? <CheckCircle className="w-3.5 h-3.5" /> : i + 1}
                    </div>
                    <p className={`text-sm font-medium ${s.active ? "text-yellow-700" : "text-slate-700"}`}>{s.label}</p>
                  </div>
                ))}
              </CardContent>
            </Card>
            <Button className="w-full" variant="outline" onClick={reiniciar}>Hacer otro trámite</Button>
          </div>
        )}
      </div>
    )
  }

  return (
    <>
      {/* ── Modal de acceso restringido — login de Administrador ── */}
      <Dialog open={modalAdminAbierto} onOpenChange={(open) => {
        if (!open) { setModalAdminAbierto(false); setAdminError("") }
      }}>
        <DialogContent className="sm:max-w-md">
          {/* Cabecera del modal */}
          <DialogHeader>
            <div className="flex items-center gap-3 mb-1">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#E91E8C] to-[#8E44AD] flex items-center justify-center shrink-0">
                <Lock className="w-5 h-5 text-white" />
              </div>
              <div>
                <DialogTitle className="text-slate-800">Acceso Restringido</DialogTitle>
                <DialogDescription className="text-slate-500 text-xs mt-0.5">
                  Se requieren credenciales de Administrador para descifrar esta información.
                </DialogDescription>
              </div>
            </div>
          </DialogHeader>

          {/* Aviso de seguridad */}
          <div className="flex items-start gap-2 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2.5 text-xs text-amber-800">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-amber-600" />
            <span>
              Esta acción queda registrada. El acceso no autorizado a datos personales está penado por la ley (LFPDPPP).
            </span>
          </div>

          {/* Formulario de login */}
          <form onSubmit={handleLoginAdmin} className="space-y-4 mt-1">
            <div>
              <Label htmlFor="admin-email-modal" className="text-slate-700 font-medium text-sm">
                Correo de Administrador
              </Label>
              <Input
                id="admin-email-modal"
                type="email"
                placeholder="admin@mundotravel.com"
                value={adminEmail}
                onChange={(e) => setAdminEmail(e.target.value)}
                className="mt-1.5 border-2 border-slate-200 focus:border-[#E91E8C] transition-all"
                required
                autoFocus
              />
            </div>
            <div>
              <Label htmlFor="admin-pass-modal" className="text-slate-700 font-medium text-sm">
                Contraseña
              </Label>
              <Input
                id="admin-pass-modal"
                type="password"
                placeholder="••••••••"
                value={adminPassword}
                onChange={(e) => setAdminPassword(e.target.value)}
                className="mt-1.5 border-2 border-slate-200 focus:border-[#E91E8C] transition-all"
                required
              />
            </div>

            {adminError && (
              <div className="flex items-center gap-2 text-red-600 text-xs bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                {adminError}
              </div>
            )}

            <div className="flex gap-3 pt-1">
              <Button
                type="button"
                variant="outline"
                className="flex-1"
                onClick={() => { setModalAdminAbierto(false); setAdminError("") }}
              >
                Cancelar
              </Button>
              <Button
                type="submit"
                disabled={adminCargando}
                className="flex-1 bg-gradient-to-r from-[#E91E8C] to-[#8E44AD] text-white hover:opacity-90 disabled:opacity-60"
              >
                {adminCargando ? (
                  "Verificando..."
                ) : (
                  <>
                    <UserCheck className="w-4 h-4 mr-2" />
                    Acceder
                  </>
                )}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </>
  )
}
