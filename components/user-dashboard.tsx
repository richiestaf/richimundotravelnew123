"use client"

import { useState, useEffect, useRef } from "react"
import {
  User, ShoppingBag, Star, Gift, Plane, Globe, CreditCard,
  Edit2, Save, X, MapPin, Calendar, Clock, CheckCircle,
  TrendingUp, Award, ChevronRight, FileText
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"

interface UserData {
  nombre: string
  email: string
  rol: string
}

interface Compra {
  id: number
  tipo: string
  nombre: string
  fecha: string
  total: number
  estado: string
  imagen: string
  duracion: string
  folio?: string
  metodo?: string
  personas?: number
}

interface UserDashboardProps {
  usuario: UserData
  historialCompras: Compra[]
  onUpdateUsuario: (data: UserData) => void
  onCambiarPagina: (p: string) => void
}

const CUPONESDISPONIBLES = [
  { codigo: "MUNDO20", descuento: "20%", vence: "31/12/2025", tipo: "Todos los paquetes" },
  { codigo: "VIAJERO10", descuento: "10%", vence: "30/06/2025", tipo: "Experiencias" },
  { codigo: "PREMIUM30", descuento: "30%", vence: "31/12/2025", tipo: "Miembros Premium" },
]

function calcularMembresia(totalGastado: number): { nivel: string; puntos: number; siguiente: number; color: string } {
  const puntos = Math.floor(totalGastado / 100)
  if (totalGastado >= 100000) return { nivel: "Premium", puntos, siguiente: 0, color: "#FFD700" }
  if (totalGastado >= 50000) return { nivel: "Gold", puntos, siguiente: 100000, color: "#C0C0C0" }
  return { nivel: "Silver", puntos, siguiente: 50000, color: "#CD7F32" }
}

export default function UserDashboard({ usuario, historialCompras, onUpdateUsuario, onCambiarPagina }: UserDashboardProps) {
  const [seccion, setSeccion] = useState("resumen")
  const [editando, setEditando] = useState(false)
  const [formData, setFormData] = useState({
    nombre: usuario.nombre,
    email: usuario.email,
    telefono: "",
    ciudad: "",
    pais: "México",
  })

  // Cuando llega una compra nueva (historialCompras crece), navegar a la sección "viajes"
  // para que el usuario vea inmediatamente su nueva compra reflejada
  const prevLen = useRef(historialCompras.length)
  useEffect(() => {
    if (historialCompras.length > prevLen.current) {
      setSeccion("viajes")
    }
    prevLen.current = historialCompras.length
  }, [historialCompras.length])

  const totalGastado = historialCompras.reduce((acc, c) => acc + (c.total || 0), 0)
  const membresia = calcularMembresia(totalGastado)
  const proximosViajes = historialCompras.filter(c => c.estado === "Confirmada")
  const porcentajeProgreso = membresia.siguiente > 0
    ? Math.min(100, (totalGastado / membresia.siguiente) * 100)
    : 100

  const guardarPerfil = () => {
    onUpdateUsuario({ ...usuario, nombre: formData.nombre, email: formData.email })
    setEditando(false)
  }

  const secciones = [
    { id: "resumen", label: "Resumen", icon: TrendingUp },
    { id: "perfil", label: "Mis Datos", icon: User },
    { id: "viajes", label: "Mis Viajes", icon: Plane },
    { id: "membresia", label: "Membresia", icon: Award },
    { id: "cupones", label: "Cupones", icon: Gift },
  ]

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header del Dashboard */}
      <div className="bg-gradient-to-r from-[#E91E8C] via-[#8E44AD] to-[#00BCD4] py-8 px-4">
        <div className="max-w-5xl mx-auto">
          {/* Fila principal */}
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-white/20 flex items-center justify-center text-white text-2xl md:text-3xl font-bold border-4 border-white/40 shrink-0">
              {usuario.nombre.charAt(0).toUpperCase()}
            </div>
            <div className="flex-1 min-w-0">
              <h1 className="text-lg md:text-2xl font-bold text-white truncate">Hola, {usuario.nombre}</h1>
              <p className="text-white/80 text-xs md:text-sm truncate">{usuario.email}</p>
              <div className="flex items-center gap-2 mt-1.5 flex-wrap">
                <Badge style={{ backgroundColor: membresia.color }} className="text-white font-bold text-xs">
                  {membresia.nivel}
                </Badge>
                <span className="text-white/80 text-xs md:text-sm">{membresia.puntos.toLocaleString("en-US")} puntos</span>
              </div>
            </div>
          </div>
          {/* Stats en móvil: fila debajo */}
          <div className="mt-4 grid grid-cols-2 gap-3 md:hidden">
            <div className="bg-white/15 rounded-xl px-4 py-3 text-white">
              <div className="text-xl font-bold">${totalGastado.toLocaleString("en-US")}</div>
              <div className="text-xs text-white/70">Total gastado MXN</div>
            </div>
            <div className="bg-white/15 rounded-xl px-4 py-3 text-white">
              <div className="text-xl font-bold">{historialCompras.length}</div>
              <div className="text-xs text-white/70">Compras realizadas</div>
            </div>
          </div>
          {/* Stats en desktop: alineado a la derecha */}
          <div className="hidden md:block absolute top-10 right-8 text-right">
            <div className="text-white/70 text-sm">Total gastado</div>
            <div className="text-white text-2xl font-bold">${totalGastado.toLocaleString("en-US")} MXN</div>
            <div className="text-white/70 text-sm">{historialCompras.length} compras realizadas</div>
          </div>
        </div>
      </div>

      {/* Navegacion — grid en móvil, tabs en desktop */}
      <div className="bg-white border-b sticky top-0 z-40">
        <div className="max-w-5xl mx-auto px-3">
          {/* Móvil: cuadrícula 3+2 con solo iconos + etiqueta corta */}
          <div className="grid grid-cols-5 md:hidden">
            {secciones.map(s => {
              const Icon = s.icon
              return (
                <button
                  key={s.id}
                  onClick={() => setSeccion(s.id)}
                  className={`flex flex-col items-center justify-center gap-1 py-3 text-[11px] font-medium transition-colors border-b-2 ${
                    seccion === s.id
                      ? "border-[#E91E8C] text-[#E91E8C]"
                      : "border-transparent text-slate-400"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="leading-none">
                    {s.id === "resumen" ? "Inicio" : s.id === "perfil" ? "Datos" : s.id === "viajes" ? "Viajes" : s.id === "membresia" ? "Club" : "Cupones"}
                  </span>
                </button>
              )
            })}
          </div>
          {/* Desktop: tabs horizontales con texto completo */}
          <div className="hidden md:flex gap-1">
            {secciones.map(s => {
              const Icon = s.icon
              return (
                <button
                  key={s.id}
                  onClick={() => setSeccion(s.id)}
                  className={`flex items-center gap-2 px-4 py-4 text-sm font-medium whitespace-nowrap border-b-2 transition-colors ${
                    seccion === s.id
                      ? "border-[#E91E8C] text-[#E91E8C]"
                      : "border-transparent text-slate-500 hover:text-[#E91E8C]"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {s.label}
                </button>
              )
            })}
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-8">

        {/* ===== RESUMEN ===== */}
        {seccion === "resumen" && (
          <div className="space-y-6">
            {/* KPIs */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: "Compras", value: historialCompras.length, icon: ShoppingBag, color: "#E91E8C" },
                { label: "Total gastado", value: `$${totalGastado.toLocaleString("en-US")}`, icon: CreditCard, color: "#8E44AD" },
                { label: "Puntos", value: membresia.puntos.toLocaleString("en-US"), icon: Star, color: "#00BCD4" },
                { label: "Proximos viajes", value: proximosViajes.length, icon: Plane, color: "#4CAF50" },
              ].map(k => {
                const Icon = k.icon
                return (
                  <Card key={k.label}>
                    <CardContent className="pt-5 pb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: k.color + "22" }}>
                          <Icon className="w-5 h-5" style={{ color: k.color }} />
                        </div>
                        <div>
                          <div className="text-lg font-bold text-slate-800">{k.value}</div>
                          <div className="text-xs text-slate-500">{k.label}</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>

            {/* Proximos viajes */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-slate-800">
                  <Plane className="w-5 h-5 text-[#E91E8C]" />
                  Proximos Viajes, Tramites y Experiencias
                </CardTitle>
              </CardHeader>
              <CardContent>
                {proximosViajes.length === 0 ? (
                  <div className="text-center py-10 text-slate-400">
                    <Globe className="w-12 h-12 mx-auto mb-3 opacity-30" />
                    <p>Aun no tienes viajes registrados.</p>
                    <Button
                      onClick={() => onCambiarPagina("destinos")}
                      className="mt-4 bg-gradient-to-r from-[#E91E8C] to-[#8E44AD] text-white"
                    >
                      Explorar Destinos
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {proximosViajes.slice(0, 4).map((c) => (
                      <div key={c.id} className="flex items-center gap-4 p-3 bg-slate-50 rounded-xl border border-slate-100">
                        <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#E91E8C] to-[#8E44AD] flex items-center justify-center shrink-0">
                          <Plane className="w-6 h-6 text-white" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="font-semibold text-slate-800 truncate">{c.nombre}</div>
                          <div className="text-xs text-slate-500 flex items-center gap-2 flex-wrap">
                            <Calendar className="w-3 h-3" />{c.fecha}
                            {c.duracion && <><Clock className="w-3 h-3 ml-1" />{c.duracion}</>}
                          </div>
                          {c.folio && (
                            <div className="text-xs text-slate-400 font-mono mt-0.5">Folio: {c.folio}</div>
                          )}
                        </div>
                        <div className="text-right shrink-0">
                          <div className="font-bold text-[#E91E8C]">${c.total.toLocaleString("en-US")}</div>
                          <Badge className="bg-green-100 text-green-700 text-xs">{c.estado}</Badge>
                        </div>
                      </div>
                    ))}
                    {proximosViajes.length > 4 && (
                      <button onClick={() => setSeccion("viajes")} className="w-full text-center text-sm text-[#E91E8C] hover:underline py-1">
                        Ver todos ({proximosViajes.length} viajes)
                      </button>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Progreso de membresia */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-slate-800">
                  <Award className="w-5 h-5 text-[#E91E8C]" />
                  Progreso de Membresia
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between mb-2">
                  <span className="font-bold text-slate-700" style={{ color: membresia.color }}>{membresia.nivel}</span>
                  {membresia.siguiente > 0 && (
                    <span className="text-xs text-slate-500">
                      Siguiente nivel: ${membresia.siguiente.toLocaleString("en-US")} MXN
                    </span>
                  )}
                </div>
                <div className="w-full bg-slate-200 rounded-full h-3">
                  <div
                    className="h-3 rounded-full transition-all"
                    style={{
                      width: `${porcentajeProgreso}%`,
                      background: "linear-gradient(90deg, #E91E8C, #8E44AD)"
                    }}
                  />
                </div>
                <div className="flex justify-between text-xs text-slate-400 mt-1">
                  <span>${totalGastado.toLocaleString("en-US")} MXN gastados</span>
                  <span>{porcentajeProgreso.toFixed(0)}%</span>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* ===== PERFIL ===== */}
        {seccion === "perfil" && (
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <User className="w-5 h-5 text-[#E91E8C]" />
                Datos Personales
              </CardTitle>
              {!editando ? (
                <Button variant="outline" size="sm" onClick={() => setEditando(true)}>
                  <Edit2 className="w-4 h-4 mr-1" /> Editar
                </Button>
              ) : (
                <div className="flex gap-2">
                  <Button size="sm" onClick={guardarPerfil} className="bg-[#E91E8C] text-white hover:bg-[#c0166f]">
                    <Save className="w-4 h-4 mr-1" /> Guardar
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => setEditando(false)}>
                    <X className="w-4 h-4" />
                  </Button>
                </div>
              )}
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                { label: "Nombre completo", key: "nombre", type: "text" },
                { label: "Correo electronico", key: "email", type: "email" },
                { label: "Telefono", key: "telefono", type: "tel" },
                { label: "Ciudad", key: "ciudad", type: "text" },
                { label: "Pais", key: "pais", type: "text" },
              ].map(f => (
                <div key={f.key}>
                  <Label className="text-slate-600">{f.label}</Label>
                  {editando ? (
                    <Input
                      type={f.type}
                      value={(formData as any)[f.key]}
                      onChange={e => setFormData({ ...formData, [f.key]: e.target.value })}
                      className="mt-1"
                    />
                  ) : (
                    <div className="mt-1 px-3 py-2 bg-slate-50 rounded-lg text-slate-700">
                      {(formData as any)[f.key] || <span className="text-slate-400 italic">Sin especificar</span>}
                    </div>
                  )}
                </div>
              ))}
            </CardContent>
          </Card>
        )}

        {/* ===== HISTORIAL DE COMPRAS ===== */}
        {seccion === "viajes" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-800">Historial de Compras</h2>
              <span className="text-sm text-slate-500">Total: ${totalGastado.toLocaleString("en-US")} MXN</span>
            </div>
            {historialCompras.length === 0 ? (
              <Card>
                <CardContent className="py-12 text-center text-slate-400">
                  <ShoppingBag className="w-12 h-12 mx-auto mb-3 opacity-30" />
                  <p>No hay compras registradas aun.</p>
                  <Button
                    onClick={() => onCambiarPagina("destinos")}
                    className="mt-4 bg-gradient-to-r from-[#E91E8C] to-[#8E44AD] text-white"
                  >
                    Ver Destinos
                  </Button>
                </CardContent>
              </Card>
            ) : (
              historialCompras.map((c) => (
                <Card key={c.id} className="border-l-4 border-l-[#E91E8C]">
                  <CardContent className="pt-4 pb-4">
                    {/* Fila superior: icono + nombre + precio */}
                    <div className="flex items-start gap-3">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#E91E8C] to-[#8E44AD] flex items-center justify-center flex-shrink-0">
                        {c.tipo === "experiencia" ? (
                          <Star className="w-6 h-6 text-white" />
                        ) : c.tipo === "tramite" ? (
                          <FileText className="w-6 h-6 text-white" />
                        ) : (
                          <Plane className="w-6 h-6 text-white" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-semibold text-slate-800 text-sm md:text-base">{c.nombre}</div>
                        <div className="text-xs text-slate-500 flex items-center gap-2 mt-0.5 flex-wrap">
                          <span className="flex items-center gap-1"><Calendar className="w-3 h-3" />{c.fecha}</span>
                          {c.duracion && <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{c.duracion}</span>}
                        </div>
                      </div>
                      {/* Precio + badge: columna derecha */}
                      <div className="text-right flex-shrink-0 ml-1">
                        <div className="font-bold text-[#E91E8C] text-base">${c.total.toLocaleString("en-US")}</div>
                        <Badge className={`text-xs mt-1 ${
                          c.estado === "Confirmada" ? "bg-green-100 text-green-700"
                          : c.estado === "Pendiente" ? "bg-yellow-100 text-yellow-700"
                          : "bg-red-100 text-red-700"
                        }`}>
                          {c.estado}
                        </Badge>
                      </div>
                    </div>
                    {/* Fila inferior: folio + metodo + pax */}
                    <div className="flex items-center gap-2 mt-2 flex-wrap pl-15">
                      {c.personas && (
                        <span className="text-xs text-slate-400 flex items-center gap-1"><MapPin className="w-3 h-3" />{c.personas} pax</span>
                      )}
                      {c.folio && (
                        <span className="text-xs bg-slate-100 text-slate-600 font-mono px-2 py-0.5 rounded">
                          {c.folio}
                        </span>
                      )}
                      {c.metodo && (
                        <span className="text-xs bg-blue-50 text-blue-600 px-2 py-0.5 rounded flex items-center gap-1">
                          <CreditCard className="w-3 h-3" />{c.metodo}
                        </span>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        )}

        {/* ===== MEMBRESIA ===== */}
        {seccion === "membresia" && (
          <div className="space-y-6">
            <Card className="overflow-hidden">
              <div className="bg-gradient-to-r from-[#E91E8C] to-[#8E44AD] p-6 text-white">
                <div className="flex items-center gap-4">
                  <Award className="w-12 h-12" />
                  <div>
                    <div className="text-sm opacity-80">Nivel actual</div>
                    <div className="text-3xl font-bold">{membresia.nivel}</div>
                    <div className="text-sm opacity-80">{membresia.puntos.toLocaleString("en-US")} puntos acumulados</div>
                  </div>
                </div>
              </div>
              <CardContent className="pt-6 space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="font-medium text-slate-600">Progreso hacia el siguiente nivel</span>
                    <span className="text-[#E91E8C] font-bold">{porcentajeProgreso.toFixed(0)}%</span>
                  </div>
                  <div className="w-full bg-slate-200 rounded-full h-4">
                    <div
                      className="h-4 rounded-full"
                      style={{ width: `${porcentajeProgreso}%`, background: "linear-gradient(90deg, #E91E8C, #8E44AD)" }}
                    />
                  </div>
                  {membresia.siguiente > 0 && (
                    <p className="text-xs text-slate-500 mt-1">
                      Te faltan ${(membresia.siguiente - totalGastado).toLocaleString("en-US")} MXN para el siguiente nivel
                    </p>
                  )}
                </div>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                { nivel: "Silver", req: "$0 MXN", puntos: "1 pto/$100", color: "#CD7F32", beneficios: ["Acceso a ofertas especiales", "Acumulas 1 punto por cada $100 MXN", "Descuentos de hasta 5%"] },
                { nivel: "Gold", req: "$50,000 MXN", puntos: "2 ptos/$100", color: "#C0C0C0", beneficios: ["Todo Silver +", "2 puntos por cada $100 MXN", "Descuentos de hasta 15%", "Prioridad en soporte"] },
                { nivel: "Premium", req: "$100,000 MXN", puntos: "3 ptos/$100", color: "#FFD700", beneficios: ["Todo Gold +", "3 puntos por cada $100 MXN", "30% de descuento", "Asistente dedicado", "Check-in prioritario"] },
              ].map(m => (
                <Card key={m.nivel} className={`border-2 ${membresia.nivel === m.nivel ? "border-[#E91E8C]" : "border-transparent"}`}>
                  <CardHeader className="pb-2">
                    <div className="flex items-center gap-2">
                      <Award className="w-5 h-5" style={{ color: m.color }} />
                      <CardTitle className="text-base" style={{ color: m.color }}>{m.nivel}</CardTitle>
                      {membresia.nivel === m.nivel && <Badge className="bg-[#E91E8C] text-white text-xs ml-auto">Actual</Badge>}
                    </div>
                    <p className="text-xs text-slate-500">Desde {m.req} • {m.puntos}</p>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {m.beneficios.map(b => (
                        <li key={b} className="flex items-start gap-2 text-sm text-slate-600">
                          <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                          {b}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* ===== CUPONES ===== */}
        {seccion === "cupones" && (
          <div className="space-y-4">
            <h2 className="text-lg font-bold text-slate-800">Cupones Disponibles</h2>
            {CUPONESDISPONIBLES.map(c => (
              <Card key={c.codigo} className="border border-dashed border-[#E91E8C]/40">
                <CardContent className="pt-4 pb-4">
                  <div className="flex items-start gap-3">
                    <div className="w-12 h-12 md:w-16 md:h-16 rounded-xl bg-gradient-to-br from-[#E91E8C] to-[#8E44AD] flex items-center justify-center flex-shrink-0">
                      <Gift className="w-6 h-6 md:w-8 md:h-8 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-mono font-bold text-[#E91E8C] text-base tracking-widest">{c.codigo}</span>
                        <Badge className="bg-green-100 text-green-700 text-xs">{c.descuento} OFF</Badge>
                      </div>
                      <p className="text-sm text-slate-500">{c.tipo}</p>
                      <p className="text-xs text-slate-400 mt-0.5">Vence: {c.vence}</p>
                      {/* Botón copiar en línea propia en móvil */}
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => navigator.clipboard?.writeText(c.codigo)}
                        className="mt-2 border-[#E91E8C] text-[#E91E8C] hover:bg-[#E91E8C] hover:text-white w-full md:w-auto"
                      >
                      Copiar
                    </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
