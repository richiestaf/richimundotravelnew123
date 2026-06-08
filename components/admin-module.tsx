"use client"

import React, { useState, useCallback, useEffect } from "react"
import {
  getUsers, getReservas, getTramites, updateReserva, deleteReserva,
  type StoredUser, type Reserva as StoredReserva, type Tramite as StoredTramite
} from "@/lib/storage"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Edit, Trash2, Plus, Save, X, Download, BarChart3, PieChart,
  Users, MapPin, Star, Clock, DollarSign, TrendingUp, CreditCard,
  FileText, Percent, ArrowUpRight, ArrowDownRight, Check, AlertCircle, LogOut,
  Menu,
} from "lucide-react"

// ==================== HELPERS ====================
function formatNum(n: number) {
  return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",")
}

function exportCSV(data: Record<string, unknown>[], filename: string) {
  if (!data.length) return
  const keys = Object.keys(data[0])
  const rows = [keys.join(","), ...data.map(r => keys.map(k => `"${r[k]}"`).join(","))]
  const blob = new Blob([rows.join("\n")], { type: "text/csv" })
  const url = URL.createObjectURL(blob)
  const a = document.createElement("a")
  a.href = url
  a.download = `${filename}.csv`
  a.click()
  URL.revokeObjectURL(url)
}

// ==================== TIPOS ====================
interface Reserva {
  id: number; cliente: string; destino: string; fecha: string
  personas: number; total: number; estado: string
}
interface Usuario {
  id: number; nombre: string; email: string; membresia: string
  puntos: number; ultimaCompra: string; estado: string
}
interface Publicidad {
  id: number; nombre: string; plataforma: string; presupuesto: number
  impresiones: number; clicks: number; conversiones: number; estado: string
}
interface Oferta {
  id: number; codigo: string; descuento: number; tipo: string
  usos: number; limite: number; vigencia: string; estado: string
}
interface Precio {
  id: number; destino: string; precioBase: number; margen: number
  precioFinal: number; temporada: string
}

// ==================== MODAL GENÉRICO ====================
function Modal({ title, onClose, children }: { title: string; onClose: () => void; children: React.ReactNode }) {
  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b">
          <h3 className="text-xl font-bold text-slate-800">{title}</h3>
          <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="p-6">{children}</div>
      </div>
    </div>
  )
}

// ==================== BADGE DE ESTADO ====================
function EstadoBadge({ estado }: { estado: string }) {
  const colors: Record<string, string> = {
    Confirmada: "bg-green-100 text-green-700",
    Pendiente: "bg-yellow-100 text-yellow-700",
    Cancelada: "bg-red-100 text-red-700",
    Activo: "bg-green-100 text-green-700",
    Inactivo: "bg-slate-100 text-slate-600",
    Activa: "bg-green-100 text-green-700",
    Pausada: "bg-yellow-100 text-yellow-700",
  }
  return (
    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${colors[estado] ?? "bg-slate-100 text-slate-600"}`}>
      {estado}
    </span>
  )
}

// ==================== TOAST NOTIFICATION ====================
function Toast({ msg, onClose }: { msg: string; onClose: () => void }) {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-green-600 text-white px-5 py-3 rounded-xl shadow-xl">
      <Check className="w-5 h-5" />
      <span className="font-medium">{msg}</span>
      <button onClick={onClose}><X className="w-4 h-4" /></button>
    </div>
  )
}

// ==================== TIPOS DESTINO (compatible con page.tsx) ====================
interface DestinoApp {
  id: number
  nombre: string
  pais: string
  precio: number
  imagen: string
  descripcion: string
  duracion: string
  rating: number
  incluye: string[]
}

// ==================== PANEL ADMIN PRINCIPAL ====================
export default function AdminModule({
  destinos,
  setDestinos,
  onLogout,
}: {
  destinos: DestinoApp[]
  setDestinos: React.Dispatch<React.SetStateAction<DestinoApp[]>>
  onLogout?: () => void
}) {
  const [tab, setTab] = useState("dashboard")
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [toast, setToast] = useState("")

  const showToast = useCallback((msg: string) => {
    setToast(msg)
    setTimeout(() => setToast(""), 3000)
  }, [])

  // ---- DATOS LIVE DESDE LOCALSTORAGE ----
  const [reservas, setReservas] = useState<Reserva[]>([])
  const [usuarios, setUsuarios] = useState<Usuario[]>([])
  const [tramitesLive, setTramitesLive] = useState<StoredTramite[]>([])

  // Mapea StoredReserva → Reserva (tipo interno del admin)
  function mapReserva(r: StoredReserva): Reserva {
    return {
      id: r.id as unknown as number,
      cliente: r.userNombre,
      destino: (r.detalles?.destino as string) ?? r.titulo,
      fecha: new Date(r.creadoEn).toLocaleDateString("es-MX"),
      personas: (r.detalles?.personas as number) ?? 1,
      total: r.total,
      estado: r.estado === "confirmada" ? "Confirmada" : r.estado === "cancelada" ? "Cancelada" : "Pendiente",
    }
  }

  // Mapea StoredUser → Usuario (tipo interno del admin)
  function mapUsuario(u: StoredUser): Usuario {
    return {
      id: u.id as unknown as number,
      nombre: u.nombre,
      email: u.email,
      membresia: u.membresia,
      puntos: u.puntos,
      ultimaCompra: new Date(u.creadoEn).toLocaleDateString("es-MX"),
      estado: "Activo",
    }
  }

  // Carga inicial + suscripción a cambios de storage (mismo tab y entre tabs)
  useEffect(() => {
    function cargarDatos() {
      const storedReservas = getReservas()
      const storedUsers = getUsers().filter(u => u.rol !== "admin")
      const storedTramites = getTramites()
      setReservas(storedReservas.map(mapReserva))
      setUsuarios(storedUsers.map(mapUsuario))
      setTramitesLive(storedTramites)
    }

    cargarDatos()

    // Actualizar cuando otra pestaña o componente modifique localStorage
    window.addEventListener("storage", cargarDatos)
    // Polling cada 3 s para actualizaciones en el mismo tab
    const interval = setInterval(cargarDatos, 3000)

    return () => {
      window.removeEventListener("storage", cargarDatos)
      clearInterval(interval)
    }
  }, [])
  const [publicidad, setPublicidad] = useState<Publicidad[]>([
    { id: 1, nombre: "Promo Verano", plataforma: "Facebook", presupuesto: 15000, impresiones: 125000, clicks: 3200, conversiones: 45, estado: "Activa" },
    { id: 2, nombre: "Descuento París", plataforma: "Google", presupuesto: 20000, impresiones: 200000, clicks: 5600, conversiones: 78, estado: "Activa" },
    { id: 3, nombre: "Tokio Express", plataforma: "Instagram", presupuesto: 10000, impresiones: 85000, clicks: 2100, conversiones: 32, estado: "Pausada" },
  ])
  const [ofertas, setOfertas] = useState<Oferta[]>([
    { id: 1, codigo: "MUNDO20", descuento: 20, tipo: "Porcentaje", usos: 156, limite: 500, vigencia: "31/01/2025", estado: "Activo" },
    { id: 2, codigo: "VIAJERO10", descuento: 10, tipo: "Porcentaje", usos: 89, limite: 200, vigencia: "28/02/2025", estado: "Activo" },
    { id: 3, codigo: "PREMIUM30", descuento: 30, tipo: "Porcentaje", usos: 24, limite: 100, vigencia: "15/03/2025", estado: "Activo" },
  ])
  const [precios, setPrecios] = useState<Precio[]>([
    { id: 1, destino: "París", precioBase: 22000, margen: 15, precioFinal: 25300, temporada: "Alta" },
    { id: 2, destino: "Cancún", precioBase: 12000, margen: 20, precioFinal: 14400, temporada: "Alta" },
    { id: 3, destino: "Tokio", precioBase: 30000, margen: 18, precioFinal: 35400, temporada: "Media" },
    { id: 4, destino: "Roma", precioBase: 18000, margen: 15, precioFinal: 20700, temporada: "Alta" },
    { id: 5, destino: "Maldivas", precioBase: 40000, margen: 25, precioFinal: 50000, temporada: "Alta" },
  ])

  // ---- MODALES ----
  const [editReserva, setEditReserva] = useState<Reserva | null>(null)
  const [editUsuario, setEditUsuario] = useState<Usuario | null>(null)
  const [editPublicidad, setEditPublicidad] = useState<Publicidad | null>(null)
  const [editOferta, setEditOferta] = useState<Oferta | null>(null)
  const [editPrecio, setEditPrecio] = useState<Precio | null>(null)
  const [editDestino, setEditDestino] = useState<typeof destinos[0] | null>(null)
  const [nuevoDestino, setNuevoDestino] = useState(false)
  const [newDestinoForm, setNewDestinoForm] = useState({ nombre: "", pais: "", precio: 0, duracion: "", rating: 5.0 })

  // ==================== CRUD RESERVAS ====================
  const guardarReserva = () => {
    if (!editReserva) return
    setReservas(prev => prev.map(r => r.id === editReserva.id ? editReserva : r))
    setEditReserva(null)
    showToast("Reserva actualizada correctamente")
  }
  const eliminarReserva = (id: number) => {
    setReservas(prev => prev.filter(r => r.id !== id))
    showToast("Reserva eliminada")
  }

  // ==================== CRUD USUARIOS ====================
  const guardarUsuario = () => {
    if (!editUsuario) return
    setUsuarios(prev => prev.map(u => u.id === editUsuario.id ? editUsuario : u))
    setEditUsuario(null)
    showToast("Usuario actualizado correctamente")
  }
  const eliminarUsuario = (id: number) => {
    setUsuarios(prev => prev.filter(u => u.id !== id))
    showToast("Usuario eliminado")
  }

  // ==================== CRUD PUBLICIDAD ====================
  const guardarPublicidad = () => {
    if (!editPublicidad) return
    setPublicidad(prev => prev.map(p => p.id === editPublicidad.id ? editPublicidad : p))
    setEditPublicidad(null)
    showToast("Campaña actualizada correctamente")
  }
  const eliminarPublicidad = (id: number) => {
    setPublicidad(prev => prev.filter(p => p.id !== id))
    showToast("Campaña eliminada")
  }

  // ==================== CRUD OFERTAS ====================
  const guardarOferta = () => {
    if (!editOferta) return
    setOfertas(prev => prev.map(o => o.id === editOferta.id ? editOferta : o))
    setEditOferta(null)
    showToast("Oferta actualizada correctamente")
  }
  const eliminarOferta = (id: number) => {
    setOfertas(prev => prev.filter(o => o.id !== id))
    showToast("Oferta/Cupón eliminado")
  }
  const agregarOferta = () => {
    const nueva: Oferta = { id: Date.now(), codigo: "NUEVO10", descuento: 10, tipo: "Porcentaje", usos: 0, limite: 100, vigencia: "31/12/2025", estado: "Activo" }
    setOfertas(prev => [...prev, nueva])
    setEditOferta(nueva)
  }

  // ==================== CRUD PRECIOS ====================
  const guardarPrecio = () => {
    if (!editPrecio) return
    const final = Math.round(editPrecio.precioBase * (1 + editPrecio.margen / 100))
    setPrecios(prev => prev.map(p => p.id === editPrecio.id ? { ...editPrecio, precioFinal: final } : p))
    setEditPrecio(null)
    showToast("Precio actualizado correctamente")
  }

  // ==================== CRUD DESTINOS ====================
  const guardarDestino = () => {
    if (!editDestino) return
    setDestinos(prev => prev.map(d => d.id === editDestino.id ? editDestino : d))
    setEditDestino(null)
    showToast("Destino actualizado correctamente")
  }
  const eliminarDestino = (id: number) => {
    setDestinos(prev => prev.filter(d => d.id !== id))
    showToast("Destino eliminado")
  }
  const agregarDestino = () => {
    const nuevo: DestinoApp = { ...newDestinoForm, id: Date.now(), imagen: "/beautiful-tropical-beach-sunset-paradise-travel-de.jpg", descripcion: "Nuevo destino agregado", incluye: ["Vuelo redondo", "Hotel"] }
    setDestinos(prev => [...prev, nuevo])
    setNuevoDestino(false)
    setNewDestinoForm({ nombre: "", pais: "", precio: 0, duracion: "", rating: 5.0 })
    showToast("Destino agregado correctamente")
  }

  // ==================== TABS ====================
  const tabs = [
    { id: "dashboard", label: "Dashboard", icon: BarChart3 },
    { id: "analiticas", label: "Analiticas", icon: PieChart },
    { id: "destinos", label: "Destinos", icon: MapPin },
    { id: "reservas", label: "Reservas", icon: Clock },
    { id: "usuarios", label: "Usuarios", icon: Users },
    { id: "publicidad", label: "Publicidad", icon: TrendingUp },
    { id: "precios", label: "Precios", icon: DollarSign },
    { id: "ofertas", label: "Ofertas", icon: Percent },
    { id: "pagos", label: "Pagos", icon: CreditCard },
    { id: "reportes", label: "Reportes", icon: FileText },
  ]

  return (
    <div className="min-h-screen bg-slate-50">
      {toast && <Toast msg={toast} onClose={() => setToast("")} />}

      {/* Modales */}
      {editReserva && (
        <Modal title="Editar Reserva" onClose={() => setEditReserva(null)}>
          <div className="space-y-4">
            <div><Label>Cliente</Label><Input value={editReserva.cliente} onChange={e => setEditReserva({ ...editReserva, cliente: e.target.value })} /></div>
            <div><Label>Destino</Label><Input value={editReserva.destino} onChange={e => setEditReserva({ ...editReserva, destino: e.target.value })} /></div>
            <div><Label>Fecha</Label><Input value={editReserva.fecha} onChange={e => setEditReserva({ ...editReserva, fecha: e.target.value })} /></div>
            <div><Label>Personas</Label><Input type="number" value={editReserva.personas} onChange={e => setEditReserva({ ...editReserva, personas: Number(e.target.value) })} /></div>
            <div><Label>Total ($)</Label><Input type="number" value={editReserva.total} onChange={e => setEditReserva({ ...editReserva, total: Number(e.target.value) })} /></div>
            <div><Label>Estado</Label>
              <select className="w-full border rounded-md p-2 mt-1" value={editReserva.estado} onChange={e => setEditReserva({ ...editReserva, estado: e.target.value })}>
                {["Confirmada", "Pendiente", "Cancelada"].map(s => <option key={s}>{s}</option>)}
              </select>
            </div>
            <div className="flex gap-3 pt-2">
              <Button className="flex-1 bg-[#E91E8C] hover:bg-[#C2185B]" onClick={guardarReserva}><Save className="w-4 h-4 mr-2" />Guardar</Button>
              <Button variant="outline" className="flex-1" onClick={() => setEditReserva(null)}>Cancelar</Button>
            </div>
          </div>
        </Modal>
      )}

      {editUsuario && (
        <Modal title="Editar Usuario" onClose={() => setEditUsuario(null)}>
          <div className="space-y-4">
            <div><Label>Nombre</Label><Input value={editUsuario.nombre} onChange={e => setEditUsuario({ ...editUsuario, nombre: e.target.value })} /></div>
            <div><Label>Email</Label><Input value={editUsuario.email} onChange={e => setEditUsuario({ ...editUsuario, email: e.target.value })} /></div>
            <div><Label>Membresía</Label>
              <select className="w-full border rounded-md p-2 mt-1" value={editUsuario.membresia} onChange={e => setEditUsuario({ ...editUsuario, membresia: e.target.value })}>
                {["Sin membresía", "Silver", "Gold", "Premium"].map(m => <option key={m}>{m}</option>)}
              </select>
            </div>
            <div><Label>Puntos</Label><Input type="number" value={editUsuario.puntos} onChange={e => setEditUsuario({ ...editUsuario, puntos: Number(e.target.value) })} /></div>
            <div><Label>Estado</Label>
              <select className="w-full border rounded-md p-2 mt-1" value={editUsuario.estado} onChange={e => setEditUsuario({ ...editUsuario, estado: e.target.value })}>
                {["Activo", "Inactivo"].map(s => <option key={s}>{s}</option>)}
              </select>
            </div>
            <div className="flex gap-3 pt-2">
              <Button className="flex-1 bg-[#E91E8C] hover:bg-[#C2185B]" onClick={guardarUsuario}><Save className="w-4 h-4 mr-2" />Guardar</Button>
              <Button variant="outline" className="flex-1" onClick={() => setEditUsuario(null)}>Cancelar</Button>
            </div>
          </div>
        </Modal>
      )}

      {editPublicidad && (
        <Modal title="Editar Campaña" onClose={() => setEditPublicidad(null)}>
          <div className="space-y-4">
            <div><Label>Nombre</Label><Input value={editPublicidad.nombre} onChange={e => setEditPublicidad({ ...editPublicidad, nombre: e.target.value })} /></div>
            <div><Label>Plataforma</Label>
              <select className="w-full border rounded-md p-2 mt-1" value={editPublicidad.plataforma} onChange={e => setEditPublicidad({ ...editPublicidad, plataforma: e.target.value })}>
                {["Facebook", "Google", "Instagram", "TikTok", "YouTube"].map(p => <option key={p}>{p}</option>)}
              </select>
            </div>
            <div><Label>Presupuesto ($)</Label><Input type="number" value={editPublicidad.presupuesto} onChange={e => setEditPublicidad({ ...editPublicidad, presupuesto: Number(e.target.value) })} /></div>
            <div><Label>Estado</Label>
              <select className="w-full border rounded-md p-2 mt-1" value={editPublicidad.estado} onChange={e => setEditPublicidad({ ...editPublicidad, estado: e.target.value })}>
                {["Activa", "Pausada", "Finalizada"].map(s => <option key={s}>{s}</option>)}
              </select>
            </div>
            <div className="flex gap-3 pt-2">
              <Button className="flex-1 bg-[#E91E8C] hover:bg-[#C2185B]" onClick={guardarPublicidad}><Save className="w-4 h-4 mr-2" />Guardar</Button>
              <Button variant="outline" className="flex-1" onClick={() => setEditPublicidad(null)}>Cancelar</Button>
            </div>
          </div>
        </Modal>
      )}

      {editOferta && (
        <Modal title="Editar Oferta / Cupón" onClose={() => setEditOferta(null)}>
          <div className="space-y-4">
            <div><Label>Código</Label><Input value={editOferta.codigo} onChange={e => setEditOferta({ ...editOferta, codigo: e.target.value.toUpperCase() })} /></div>
            <div><Label>Descuento (%)</Label><Input type="number" value={editOferta.descuento} onChange={e => setEditOferta({ ...editOferta, descuento: Number(e.target.value) })} /></div>
            <div><Label>Límite de usos</Label><Input type="number" value={editOferta.limite} onChange={e => setEditOferta({ ...editOferta, limite: Number(e.target.value) })} /></div>
            <div><Label>Vigencia</Label><Input value={editOferta.vigencia} onChange={e => setEditOferta({ ...editOferta, vigencia: e.target.value })} /></div>
            <div><Label>Estado</Label>
              <select className="w-full border rounded-md p-2 mt-1" value={editOferta.estado} onChange={e => setEditOferta({ ...editOferta, estado: e.target.value })}>
                {["Activo", "Inactivo"].map(s => <option key={s}>{s}</option>)}
              </select>
            </div>
            <div className="flex gap-3 pt-2">
              <Button className="flex-1 bg-[#E91E8C] hover:bg-[#C2185B]" onClick={guardarOferta}><Save className="w-4 h-4 mr-2" />Guardar</Button>
              <Button variant="outline" className="flex-1" onClick={() => setEditOferta(null)}>Cancelar</Button>
            </div>
          </div>
        </Modal>
      )}

      {editPrecio && (
        <Modal title="Editar Precio" onClose={() => setEditPrecio(null)}>
          <div className="space-y-4">
            <div><Label>Destino</Label><Input value={editPrecio.destino} disabled className="bg-slate-50" /></div>
            <div><Label>Precio Base ($)</Label><Input type="number" value={editPrecio.precioBase} onChange={e => setEditPrecio({ ...editPrecio, precioBase: Number(e.target.value) })} /></div>
            <div><Label>Margen (%)</Label><Input type="number" value={editPrecio.margen} onChange={e => setEditPrecio({ ...editPrecio, margen: Number(e.target.value) })} /></div>
            <div><Label>Temporada</Label>
              <select className="w-full border rounded-md p-2 mt-1" value={editPrecio.temporada} onChange={e => setEditPrecio({ ...editPrecio, temporada: e.target.value })}>
                {["Alta", "Media", "Baja"].map(s => <option key={s}>{s}</option>)}
              </select>
            </div>
            <div className="p-3 bg-slate-50 rounded-lg text-sm text-slate-600">
              Precio final calculado: <strong className="text-[#E91E8C]">${formatNum(Math.round(editPrecio.precioBase * (1 + editPrecio.margen / 100)))}</strong>
            </div>
            <div className="flex gap-3 pt-2">
              <Button className="flex-1 bg-[#E91E8C] hover:bg-[#C2185B]" onClick={guardarPrecio}><Save className="w-4 h-4 mr-2" />Guardar</Button>
              <Button variant="outline" className="flex-1" onClick={() => setEditPrecio(null)}>Cancelar</Button>
            </div>
          </div>
        </Modal>
      )}

      {editDestino && (
        <Modal title="Editar Destino" onClose={() => setEditDestino(null)}>
          <div className="space-y-4">
            <div><Label>Nombre</Label><Input value={editDestino.nombre} onChange={e => setEditDestino({ ...editDestino, nombre: e.target.value })} /></div>
            <div><Label>País</Label><Input value={editDestino.pais} onChange={e => setEditDestino({ ...editDestino, pais: e.target.value })} /></div>
            <div><Label>Precio ($)</Label><Input type="number" value={editDestino.precio} onChange={e => setEditDestino({ ...editDestino, precio: Number(e.target.value) })} /></div>
            <div><Label>Duración</Label><Input value={editDestino.duracion} onChange={e => setEditDestino({ ...editDestino, duracion: e.target.value })} /></div>
            <div><Label>Rating</Label><Input type="number" step="0.1" min="1" max="5" value={editDestino.rating} onChange={e => setEditDestino({ ...editDestino, rating: Number(e.target.value) })} /></div>
            <div className="flex gap-3 pt-2">
              <Button className="flex-1 bg-[#E91E8C] hover:bg-[#C2185B]" onClick={guardarDestino}><Save className="w-4 h-4 mr-2" />Guardar</Button>
              <Button variant="outline" className="flex-1" onClick={() => setEditDestino(null)}>Cancelar</Button>
            </div>
          </div>
        </Modal>
      )}

      {nuevoDestino && (
        <Modal title="Agregar Nuevo Destino" onClose={() => setNuevoDestino(false)}>
          <div className="space-y-4">
            <div><Label>Nombre *</Label><Input value={newDestinoForm.nombre} onChange={e => setNewDestinoForm({ ...newDestinoForm, nombre: e.target.value })} placeholder="Ej: Tokio" /></div>
            <div><Label>País *</Label><Input value={newDestinoForm.pais} onChange={e => setNewDestinoForm({ ...newDestinoForm, pais: e.target.value })} placeholder="Ej: Japón" /></div>
            <div><Label>Precio ($) *</Label><Input type="number" value={newDestinoForm.precio || ""} onChange={e => setNewDestinoForm({ ...newDestinoForm, precio: Number(e.target.value) })} placeholder="25000" /></div>
            <div><Label>Duración *</Label><Input value={newDestinoForm.duracion} onChange={e => setNewDestinoForm({ ...newDestinoForm, duracion: e.target.value })} placeholder="7 días / 6 noches" /></div>
            <div><Label>Rating (1-5)</Label><Input type="number" step="0.1" min="1" max="5" value={newDestinoForm.rating} onChange={e => setNewDestinoForm({ ...newDestinoForm, rating: Number(e.target.value) })} /></div>
            <div className="flex gap-3 pt-2">
              <Button className="flex-1 bg-[#E91E8C] hover:bg-[#C2185B]" onClick={agregarDestino} disabled={!newDestinoForm.nombre || !newDestinoForm.pais}>
                <Plus className="w-4 h-4 mr-2" />Agregar
              </Button>
              <Button variant="outline" className="flex-1" onClick={() => setNuevoDestino(false)}>Cancelar</Button>
            </div>
          </div>
        </Modal>
      )}

      {/* ===== LAYOUT PRINCIPAL ===== */}
      <div className="flex min-h-screen">

        {/* ---- OVERLAY móvil (cierra el drawer al tocar fuera) ---- */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 z-30 bg-black/50 md:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* ---- SIDEBAR ---- */}
        {/* En desktop: fijo a la izquierda (w-56).
            En móvil: drawer deslizable desde la izquierda, z-40 sobre el contenido */}
        <aside
          className={`
            fixed inset-y-0 left-0 z-40 w-64 bg-slate-900 text-white flex flex-col
            transform transition-transform duration-300 ease-in-out
            md:relative md:translate-x-0 md:w-56 md:shrink-0
            ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
          `}
        >
          {/* Encabezado del sidebar */}
          <div className="flex items-center justify-between p-5 border-b border-slate-700">
            <div>
              <p className="text-xs text-slate-400 uppercase tracking-widest mb-0.5">Panel Admin</p>
              <p className="font-bold text-white text-sm">Mundo Travel</p>
            </div>
            {/* Botón cerrar solo en móvil */}
            <button
              className="md:hidden text-slate-400 hover:text-white p-1 rounded"
              onClick={() => setSidebarOpen(false)}
              aria-label="Cerrar menú"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navegación */}
          <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
            {tabs.map(t => (
              <button
                key={t.id}
                onClick={() => { setTab(t.id); setSidebarOpen(false) }}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  tab === t.id
                    ? "bg-[#E91E8C] text-white"
                    : "text-slate-400 hover:bg-slate-800 hover:text-white"
                }`}
              >
                <t.icon className="w-4 h-4 shrink-0" />
                <span>{t.label}</span>
              </button>
            ))}
          </nav>

          {/* Botón cerrar sesión */}
          {onLogout && (
            <div className="p-3 border-t border-slate-700">
              <button
                onClick={onLogout}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-red-400 hover:bg-red-900/30 hover:text-red-300 transition-colors"
              >
                <LogOut className="w-4 h-4 shrink-0" />
                <span>Cerrar Sesión</span>
              </button>
            </div>
          )}
        </aside>

        {/* ---- COLUMNA DERECHA ---- */}
        <div className="flex-1 flex flex-col min-w-0">

          {/* Barra superior móvil con botón hamburguesa */}
          <header className="md:hidden flex items-center gap-3 px-4 py-3 bg-slate-900 text-white sticky top-0 z-20 shadow">
            <button
              onClick={() => setSidebarOpen(true)}
              className="p-2 rounded-lg hover:bg-slate-800 transition-colors"
              aria-label="Abrir menú"
            >
              <Menu className="w-5 h-5" />
            </button>
            {/* Tab activo como breadcrumb */}
            <div className="flex items-center gap-2 min-w-0">
              {(() => {
                const t = tabs.find(t => t.id === tab)
                return t ? (
                  <>
                    <t.icon className="w-4 h-4 text-[#E91E8C] shrink-0" />
                    <span className="font-semibold text-sm truncate">{t.label}</span>
                  </>
                ) : null
              })()}
            </div>
            {/* Logo compacto */}
            <span className="ml-auto text-xs text-slate-400 shrink-0">Mundo Travel</span>
          </header>

          {/* Contenido principal */}
          <main className="flex-1 p-4 md:p-6 overflow-auto">
          {/* DASHBOARD */}
          {tab === "dashboard" && (() => {
            const ventasTotales = reservas.reduce((acc, r) => acc + r.total, 0)
            const mesActual = new Date().getMonth()
            const reservasMes = reservas.filter(r => {
              const partes = r.fecha.split("/")
              return partes.length === 3 && Number(partes[1]) - 1 === mesActual
            }).length
            const tramitesPendientes = tramitesLive.filter(t => t.estado === "recibido").length
            return (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-slate-800">Dashboard General</h2>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { label: "Ventas Totales", valor: `$${formatNum(ventasTotales)}`, icono: DollarSign, color: "from-pink-500 to-rose-500", sub: `${reservas.length} reservas en total`, up: true },
                  { label: "Reservas del Mes", valor: String(reservasMes), icono: Clock, color: "from-purple-500 to-violet-500", sub: `${reservas.length} acumuladas`, up: true },
                  { label: "Usuarios Registrados", valor: `${usuarios.length}`, icono: Users, color: "from-cyan-500 to-blue-500", sub: "Clientes activos", up: true },
                  { label: "Trámites Pendientes", valor: `${tramitesPendientes}`, icono: FileText, color: "from-emerald-500 to-green-500", sub: `${tramitesLive.length} en total`, up: tramitesPendientes === 0 },
                ].map((m, i) => (
                  <Card key={i} className={`bg-gradient-to-br ${m.color} text-white`}>
                    <CardContent className="p-5">
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="text-white/80 text-xs mb-1">{m.label}</p>
                          <p className="text-3xl font-bold">{m.valor}</p>
                          <p className="text-xs text-white/70 mt-2 flex items-center gap-1">
                            {m.up ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                            {m.sub}
                          </p>
                        </div>
                        <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                          <m.icono className="w-5 h-5" />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader><CardTitle className="text-base flex items-center gap-2"><BarChart3 className="w-4 h-4 text-[#E91E8C]" />Ventas Mensuales 2025</CardTitle></CardHeader>
                  <CardContent>
                    <div className="h-48 flex items-end justify-around gap-1 pt-4">
                      {[
                        { mes: "Ene", v: 180 }, { mes: "Feb", v: 220 }, { mes: "Mar", v: 150 },
                        { mes: "Abr", v: 280 }, { mes: "May", v: 320 }, { mes: "Jun", v: 250 },
                        { mes: "Jul", v: 380 }, { mes: "Ago", v: 420 }, { mes: "Sep", v: 350 },
                        { mes: "Oct", v: 480 }, { mes: "Nov", v: 520 }, { mes: "Dic", v: 600 },
                      ].map((item, i) => (
                        <div key={i} className="flex flex-col items-center gap-1 flex-1">
                          <div className="w-full bg-gradient-to-t from-[#E91E8C] to-[#8E44AD] rounded-t transition-all hover:opacity-80" style={{ height: `${item.v / 3.5}px` }} title={`$${item.v}K`} />
                          <span className="text-xs text-slate-500">{item.mes}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader><CardTitle className="text-base flex items-center gap-2"><Star className="w-4 h-4 text-[#E91E8C]" />Reservas Recientes</CardTitle></CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {reservas.length === 0 && (
                        <p className="text-sm text-slate-400 text-center py-4">Aún no hay reservas registradas.</p>
                      )}
                      {reservas.slice(0, 4).map(r => (
                        <div key={String(r.id)} className="flex items-center justify-between p-2 bg-slate-50 rounded-lg">
                          <div>
                            <p className="text-sm font-medium text-slate-800">{r.cliente}</p>
                            <p className="text-xs text-slate-500">{r.destino} — {r.fecha}</p>
                          </div>
                          <EstadoBadge estado={r.estado} />
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
            )
          })()}

          {/* ANALITICAS */}
          {tab === "analiticas" && (() => {
            // Calcular destinos mas/menos vendidos desde reservas
            const conteoDestinos = reservas.reduce<Record<string, { count: number; total: number }>>((acc, r) => {
              if (!acc[r.destino]) acc[r.destino] = { count: 0, total: 0 }
              acc[r.destino].count++
              acc[r.destino].total += r.total
              return acc
            }, {})
            const destinosOrdenados = Object.entries(conteoDestinos).sort((a, b) => b[1].count - a[1].count)

            // Mes con mayor venta (simulado desde datos de reservas + datos historicos)
            const ventasMensuales = [
              { mes: "Ene", v: 180000 }, { mes: "Feb", v: 220000 }, { mes: "Mar", v: 150000 },
              { mes: "Abr", v: 280000 }, { mes: "May", v: 320000 }, { mes: "Jun", v: 250000 },
              { mes: "Jul", v: 380000 }, { mes: "Ago", v: 420000 }, { mes: "Sep", v: 350000 },
              { mes: "Oct", v: 480000 }, { mes: "Nov", v: 520000 }, { mes: "Dic", v: 600000 },
            ]
            const mesMayor = ventasMensuales.reduce((a, b) => a.v > b.v ? a : b)
            const maxVenta = mesMayor.v

            // Top usuarios por total de compras
            const topUsuarios = [...usuarios].sort((a, b) => b.puntos - a.puntos).slice(0, 5)

            return (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-slate-800">Analiticas de Ventas</h2>

                {/* KPIs analiticos */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Card className="border-l-4 border-l-[#E91E8C]">
                    <CardContent className="pt-5">
                      <p className="text-xs text-slate-500 uppercase tracking-wide">Destino mas vendido</p>
                      <p className="text-2xl font-bold text-slate-800 mt-1">{destinosOrdenados[0]?.[0] ?? "N/A"}</p>
                      <p className="text-sm text-slate-500 mt-1">{destinosOrdenados[0]?.[1].count ?? 0} reservas</p>
                    </CardContent>
                  </Card>
                  <Card className="border-l-4 border-l-slate-300">
                    <CardContent className="pt-5">
                      <p className="text-xs text-slate-500 uppercase tracking-wide">Destino menos vendido</p>
                      <p className="text-2xl font-bold text-slate-800 mt-1">{destinosOrdenados[destinosOrdenados.length - 1]?.[0] ?? "N/A"}</p>
                      <p className="text-sm text-slate-500 mt-1">{destinosOrdenados[destinosOrdenados.length - 1]?.[1].count ?? 0} reservas</p>
                    </CardContent>
                  </Card>
                  <Card className="border-l-4 border-l-[#00BCD4]">
                    <CardContent className="pt-5">
                      <p className="text-xs text-slate-500 uppercase tracking-wide">Mes con mayor volumen</p>
                      <p className="text-2xl font-bold text-slate-800 mt-1">{mesMayor.mes} 2025</p>
                      <p className="text-sm text-slate-500 mt-1">${mesMayor.v.toLocaleString("en-US")} MXN</p>
                    </CardContent>
                  </Card>
                </div>

                {/* Grafica de ventas por mes */}
                <Card>
                  <CardHeader><CardTitle className="text-base flex items-center gap-2"><BarChart3 className="w-4 h-4 text-[#E91E8C]" />Ventas Mensuales 2025</CardTitle></CardHeader>
                  <CardContent>
                    <div className="h-56 flex items-end justify-around gap-1 pt-4">
                      {ventasMensuales.map((item, i) => (
                        <div key={i} className="flex flex-col items-center gap-1 flex-1">
                          <span className="text-[10px] text-slate-500 font-medium">${(item.v / 1000).toFixed(0)}K</span>
                          <div
                            className="w-full rounded-t transition-all hover:opacity-80"
                            style={{
                              height: `${(item.v / maxVenta) * 160}px`,
                              background: item.mes === mesMayor.mes
                                ? "linear-gradient(to top, #E91E8C, #8E44AD)"
                                : "linear-gradient(to top, #cbd5e1, #94a3b8)"
                            }}
                            title={`$${item.v.toLocaleString("en-US")}`}
                          />
                          <span className="text-[10px] text-slate-500">{item.mes}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Destinos por volumen */}
                  <Card>
                    <CardHeader><CardTitle className="text-base flex items-center gap-2"><MapPin className="w-4 h-4 text-[#E91E8C]" />Destinos por Volumen de Reservas</CardTitle></CardHeader>
                    <CardContent className="space-y-3">
                      {destinosOrdenados.map(([nombre, data], i) => (
                        <div key={nombre}>
                          <div className="flex justify-between text-sm mb-1">
                            <span className="font-medium text-slate-700">{i + 1}. {nombre}</span>
                            <span className="text-slate-500">{data.count} reservas · ${formatNum(data.total)}</span>
                          </div>
                          <div className="w-full bg-slate-100 rounded-full h-2">
                            <div
                              className="h-2 rounded-full"
                              style={{
                                width: `${(data.count / (destinosOrdenados[0]?.[1].count || 1)) * 100}%`,
                                background: i === 0 ? "#E91E8C" : i === destinosOrdenados.length - 1 ? "#94a3b8" : "#8E44AD"
                              }}
                            />
                          </div>
                        </div>
                      ))}
                    </CardContent>
                  </Card>

                  {/* Top usuarios */}
                  <Card>
                    <CardHeader><CardTitle className="text-base flex items-center gap-2"><Users className="w-4 h-4 text-[#E91E8C]" />Top Usuarios por Puntos</CardTitle></CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {topUsuarios.map((u, i) => (
                          <div key={u.id} className="flex items-center gap-3 p-2 bg-slate-50 rounded-lg">
                            <div className={`w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-bold ${i === 0 ? "bg-yellow-400" : i === 1 ? "bg-slate-400" : i === 2 ? "bg-amber-600" : "bg-slate-300"}`}>
                              {i + 1}
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-medium text-slate-800 truncate">{u.nombre}</p>
                              <p className="text-xs text-slate-500">{u.membresia} · {u.email}</p>
                            </div>
                            <div className="text-right">
                              <p className="text-sm font-bold text-[#E91E8C]">{u.puntos} pts</p>
                              <p className="text-xs text-slate-400">{u.ultimaCompra}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            )
          })()}

          {/* DESTINOS */}
          {tab === "destinos" && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-slate-800">Gestión de Destinos</h2>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" onClick={() => exportCSV(destinos.map(d => ({ id: d.id, nombre: d.nombre, pais: d.pais, precio: d.precio, duracion: d.duracion, rating: d.rating })), "destinos")}><Download className="w-4 h-4 mr-2" />CSV</Button>
                  <Button className="bg-[#E91E8C] hover:bg-[#C2185B]" size="sm" onClick={() => setNuevoDestino(true)}><Plus className="w-4 h-4 mr-2" />Agregar</Button>
                </div>
              </div>
              <Card>
                <CardContent className="p-0">
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead className="bg-slate-50 border-b">
                        <tr>{["ID", "Nombre", "País", "Precio", "Duración", "Rating", "Acciones"].map(h => <th key={h} className="text-left p-3 font-semibold text-slate-600">{h}</th>)}</tr>
                      </thead>
                      <tbody>
                        {destinos.map(d => (
                          <tr key={d.id} className="border-b hover:bg-slate-50 transition-colors">
                            <td className="p-3 text-slate-400 text-xs">{d.id}</td>
                            <td className="p-3 font-medium text-slate-800">{d.nombre}</td>
                            <td className="p-3 text-slate-600">{d.pais}</td>
                            <td className="p-3 font-semibold text-[#E91E8C]">${formatNum(d.precio)}</td>
                            <td className="p-3 text-slate-600">{d.duracion}</td>
                            <td className="p-3"><span className="flex items-center gap-1"><Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />{d.rating}</span></td>
                            <td className="p-3">
                              <div className="flex gap-2">
                                <button onClick={() => setEditDestino(d)} className="p-1.5 bg-blue-50 hover:bg-blue-100 text-blue-600 rounded-lg transition-colors"><Edit className="w-3.5 h-3.5" /></button>
                                <button onClick={() => eliminarDestino(d.id)} className="p-1.5 bg-red-50 hover:bg-red-100 text-red-600 rounded-lg transition-colors"><Trash2 className="w-3.5 h-3.5" /></button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {/* RESERVAS */}
          {tab === "reservas" && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-slate-800">Gestión de Reservas</h2>
                <Button variant="outline" size="sm" onClick={() => exportCSV(reservas as unknown as Record<string, unknown>[], "reservas")}><Download className="w-4 h-4 mr-2" />Exportar CSV</Button>
              </div>
              <Card>
                <CardContent className="p-0">
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead className="bg-slate-50 border-b">
                        <tr>{["ID", "Cliente", "Destino", "Fecha", "Personas", "Total", "Estado", "Acciones"].map(h => <th key={h} className="text-left p-3 font-semibold text-slate-600">{h}</th>)}</tr>
                      </thead>
                      <tbody>
                        {reservas.map(r => (
                          <tr key={r.id} className="border-b hover:bg-slate-50 transition-colors">
                            <td className="p-3 text-slate-400 text-xs">{r.id}</td>
                            <td className="p-3 font-medium text-slate-800">{r.cliente}</td>
                            <td className="p-3 text-slate-600">{r.destino}</td>
                            <td className="p-3 text-slate-600">{r.fecha}</td>
                            <td className="p-3 text-center">{r.personas}</td>
                            <td className="p-3 font-semibold text-[#E91E8C]">${formatNum(r.total)}</td>
                            <td className="p-3"><EstadoBadge estado={r.estado} /></td>
                            <td className="p-3">
                              <div className="flex gap-2">
                                <button onClick={() => setEditReserva(r)} className="p-1.5 bg-blue-50 hover:bg-blue-100 text-blue-600 rounded-lg transition-colors"><Edit className="w-3.5 h-3.5" /></button>
                                <button onClick={() => eliminarReserva(r.id)} className="p-1.5 bg-red-50 hover:bg-red-100 text-red-600 rounded-lg transition-colors"><Trash2 className="w-3.5 h-3.5" /></button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {/* USUARIOS */}
          {tab === "usuarios" && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-slate-800">Gestión de Usuarios</h2>
                <Button variant="outline" size="sm" onClick={() => exportCSV(usuarios as unknown as Record<string, unknown>[], "usuarios")}><Download className="w-4 h-4 mr-2" />Exportar CSV</Button>
              </div>
              <Card>
                <CardContent className="p-0">
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead className="bg-slate-50 border-b">
                        <tr>{["Nombre", "Email", "Membresía", "Puntos", "Última Compra", "Estado", "Acciones"].map(h => <th key={h} className="text-left p-3 font-semibold text-slate-600">{h}</th>)}</tr>
                      </thead>
                      <tbody>
                        {usuarios.map(u => (
                          <tr key={u.id} className="border-b hover:bg-slate-50 transition-colors">
                            <td className="p-3 font-medium text-slate-800">{u.nombre}</td>
                            <td className="p-3 text-slate-600">{u.email}</td>
                            <td className="p-3"><span className={`px-2 py-1 rounded-full text-xs font-semibold ${u.membresia === "Premium" ? "bg-purple-100 text-purple-700" : u.membresia === "Gold" ? "bg-yellow-100 text-yellow-700" : u.membresia === "Silver" ? "bg-slate-100 text-slate-600" : "bg-gray-100 text-gray-500"}`}>{u.membresia}</span></td>
                            <td className="p-3 font-medium text-[#E91E8C]">{u.puntos} pts</td>
                            <td className="p-3 text-slate-600">{u.ultimaCompra}</td>
                            <td className="p-3"><EstadoBadge estado={u.estado} /></td>
                            <td className="p-3">
                              <div className="flex gap-2">
                                <button onClick={() => setEditUsuario(u)} className="p-1.5 bg-blue-50 hover:bg-blue-100 text-blue-600 rounded-lg transition-colors"><Edit className="w-3.5 h-3.5" /></button>
                                <button onClick={() => eliminarUsuario(u.id)} className="p-1.5 bg-red-50 hover:bg-red-100 text-red-600 rounded-lg transition-colors"><Trash2 className="w-3.5 h-3.5" /></button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {/* PUBLICIDAD */}
          {tab === "publicidad" && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-slate-800">Gestión de Publicidad</h2>
                <Button variant="outline" size="sm" onClick={() => exportCSV(publicidad as unknown as Record<string, unknown>[], "campanas")}><Download className="w-4 h-4 mr-2" />Exportar CSV</Button>
              </div>
              <div className="grid grid-cols-1 gap-4">
                {publicidad.map(p => (
                  <Card key={p.id} className="hover:shadow-md transition-shadow">
                    <CardContent className="p-5">
                      <div className="flex items-center justify-between flex-wrap gap-3">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 bg-gradient-to-br from-[#E91E8C] to-[#8E44AD] rounded-lg flex items-center justify-center">
                            <TrendingUp className="w-5 h-5 text-white" />
                          </div>
                          <div>
                            <p className="font-bold text-slate-800">{p.nombre}</p>
                            <p className="text-sm text-slate-500">{p.plataforma} — ${formatNum(p.presupuesto)}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-6 text-sm text-slate-600">
                          <div className="text-center"><p className="font-semibold text-slate-800">{formatNum(p.impresiones)}</p><p className="text-xs">Impresiones</p></div>
                          <div className="text-center"><p className="font-semibold text-slate-800">{formatNum(p.clicks)}</p><p className="text-xs">Clicks</p></div>
                          <div className="text-center"><p className="font-semibold text-[#E91E8C]">{p.conversiones}</p><p className="text-xs">Conversiones</p></div>
                          <EstadoBadge estado={p.estado} />
                        </div>
                        <div className="flex gap-2">
                          <button onClick={() => setEditPublicidad(p)} className="p-1.5 bg-blue-50 hover:bg-blue-100 text-blue-600 rounded-lg transition-colors"><Edit className="w-4 h-4" /></button>
                          <button onClick={() => eliminarPublicidad(p.id)} className="p-1.5 bg-red-50 hover:bg-red-100 text-red-600 rounded-lg transition-colors"><Trash2 className="w-4 h-4" /></button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {/* PRECIOS */}
          {tab === "precios" && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-slate-800">Gestión de Precios</h2>
                <Button variant="outline" size="sm" onClick={() => exportCSV(precios as unknown as Record<string, unknown>[], "precios")}><Download className="w-4 h-4 mr-2" />Exportar CSV</Button>
              </div>
              <Card>
                <CardContent className="p-0">
                  <table className="w-full text-sm">
                    <thead className="bg-slate-50 border-b">
                      <tr>{["Destino", "Precio Base", "Margen %", "Precio Final", "Temporada", "Acciones"].map(h => <th key={h} className="text-left p-3 font-semibold text-slate-600">{h}</th>)}</tr>
                    </thead>
                    <tbody>
                      {precios.map(p => (
                        <tr key={p.id} className="border-b hover:bg-slate-50 transition-colors">
                          <td className="p-3 font-medium text-slate-800">{p.destino}</td>
                          <td className="p-3 text-slate-600">${formatNum(p.precioBase)}</td>
                          <td className="p-3 text-slate-600">{p.margen}%</td>
                          <td className="p-3 font-bold text-[#E91E8C]">${formatNum(p.precioFinal)}</td>
                          <td className="p-3"><span className={`px-2 py-1 rounded-full text-xs font-semibold ${p.temporada === "Alta" ? "bg-red-100 text-red-700" : p.temporada === "Media" ? "bg-yellow-100 text-yellow-700" : "bg-green-100 text-green-700"}`}>{p.temporada}</span></td>
                          <td className="p-3"><button onClick={() => setEditPrecio(p)} className="p-1.5 bg-blue-50 hover:bg-blue-100 text-blue-600 rounded-lg transition-colors"><Edit className="w-3.5 h-3.5" /></button></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </CardContent>
              </Card>
            </div>
          )}

          {/* OFERTAS */}
          {tab === "ofertas" && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-slate-800">Ofertas y Cupones</h2>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" onClick={() => exportCSV(ofertas as unknown as Record<string, unknown>[], "cupones")}><Download className="w-4 h-4 mr-2" />CSV</Button>
                  <Button className="bg-[#E91E8C] hover:bg-[#C2185B]" size="sm" onClick={agregarOferta}><Plus className="w-4 h-4 mr-2" />Nuevo Cupón</Button>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {ofertas.map(o => (
                  <Card key={o.id} className="hover:shadow-md transition-shadow">
                    <CardContent className="p-5">
                      <div className="flex justify-between items-start mb-3">
                        <div className="bg-gradient-to-r from-[#E91E8C] to-[#8E44AD] text-white px-4 py-2 rounded-xl font-mono font-bold tracking-widest text-lg">{o.codigo}</div>
                        <div className="flex gap-2">
                          <button onClick={() => setEditOferta(o)} className="p-1.5 bg-blue-50 hover:bg-blue-100 text-blue-600 rounded-lg transition-colors"><Edit className="w-4 h-4" /></button>
                          <button onClick={() => eliminarOferta(o.id)} className="p-1.5 bg-red-50 hover:bg-red-100 text-red-600 rounded-lg transition-colors"><Trash2 className="w-4 h-4" /></button>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-2 text-sm">
                        <div><p className="text-slate-500">Descuento</p><p className="font-bold text-[#E91E8C]">{o.descuento}%</p></div>
                        <div><p className="text-slate-500">Usos</p><p className="font-semibold">{o.usos} / {o.limite}</p></div>
                        <div><p className="text-slate-500">Vigencia</p><p className="font-semibold">{o.vigencia}</p></div>
                        <div><EstadoBadge estado={o.estado} /></div>
                      </div>
                      <div className="mt-3 bg-slate-100 rounded-full overflow-hidden h-1.5">
                        <div className="h-full bg-gradient-to-r from-[#E91E8C] to-[#8E44AD] transition-all" style={{ width: `${Math.min((o.usos / o.limite) * 100, 100)}%` }} />
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {/* PAGOS */}
          {tab === "pagos" && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-slate-800">Historial de Pagos</h2>
                <Button variant="outline" size="sm" onClick={() => exportCSV(reservas.map(r => ({ cliente: r.cliente, destino: r.destino, fecha: r.fecha, monto: r.total, estado: r.estado })), "pagos")}><Download className="w-4 h-4 mr-2" />Exportar CSV</Button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                {[
                  { label: "Ingresos Totales", valor: `$${formatNum(reservas.filter(r => r.estado === "Confirmada").reduce((s, r) => s + r.total, 0))}`, color: "text-green-600" },
                  { label: "Pagos Pendientes", valor: `${reservas.filter(r => r.estado === "Pendiente").length}`, color: "text-yellow-600" },
                  { label: "Cancelados", valor: `${reservas.filter(r => r.estado === "Cancelada").length}`, color: "text-red-600" },
                ].map((m, i) => (
                  <Card key={i}><CardContent className="p-5 text-center"><p className="text-sm text-slate-500">{m.label}</p><p className={`text-3xl font-bold mt-1 ${m.color}`}>{m.valor}</p></CardContent></Card>
                ))}
              </div>
              <Card>
                <CardContent className="p-0">
                  <table className="w-full text-sm">
                    <thead className="bg-slate-50 border-b">
                      <tr>{["Cliente", "Destino", "Fecha", "Monto", "Estado"].map(h => <th key={h} className="text-left p-3 font-semibold text-slate-600">{h}</th>)}</tr>
                    </thead>
                    <tbody>
                      {reservas.map(r => (
                        <tr key={r.id} className="border-b hover:bg-slate-50 transition-colors">
                          <td className="p-3 font-medium text-slate-800">{r.cliente}</td>
                          <td className="p-3 text-slate-600">{r.destino}</td>
                          <td className="p-3 text-slate-600">{r.fecha}</td>
                          <td className="p-3 font-bold text-[#E91E8C]">${formatNum(r.total)}</td>
                          <td className="p-3"><EstadoBadge estado={r.estado} /></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </CardContent>
              </Card>
            </div>
          )}

          {/* REPORTES */}
          {tab === "reportes" && (
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-slate-800">Reportes y Exportaciones</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { title: "Reporte de Reservas", desc: "Todas las reservas con estado, fechas y montos", data: reservas as unknown as Record<string, unknown>[], file: "reporte_reservas", icon: Clock },
                  { title: "Reporte de Usuarios", desc: "Lista de clientes con membresía y puntos", data: usuarios as unknown as Record<string, unknown>[], file: "reporte_usuarios", icon: Users },
                  { title: "Reporte de Destinos", desc: "Catálogo completo de destinos con precios", data: destinos.map(d => ({ nombre: d.nombre, pais: d.pais, precio: d.precio, duracion: d.duracion, rating: d.rating })), file: "reporte_destinos", icon: MapPin },
                  { title: "Reporte de Campañas", desc: "Rendimiento de campañas publicitarias", data: publicidad as unknown as Record<string, unknown>[], file: "reporte_campanas", icon: TrendingUp },
                  { title: "Reporte Financiero", desc: "Ingresos y pagos por período", data: reservas.map(r => ({ cliente: r.cliente, destino: r.destino, fecha: r.fecha, total: r.total, estado: r.estado })), file: "reporte_financiero", icon: DollarSign },
                  { title: "Reporte de Cupones", desc: "Códigos, usos y vigencia de ofertas", data: ofertas as unknown as Record<string, unknown>[], file: "reporte_cupones", icon: Percent },
                ].map((rep, i) => (
                  <Card key={i} className="hover:shadow-md transition-shadow">
                    <CardContent className="p-5">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-[#E91E8C] to-[#8E44AD] rounded-lg flex items-center justify-center">
                          <rep.icon className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <p className="font-bold text-slate-800">{rep.title}</p>
                          <p className="text-xs text-slate-500">{rep.desc}</p>
                        </div>
                      </div>
                      <Button className="w-full bg-[#E91E8C] hover:bg-[#C2185B]" size="sm" onClick={() => exportCSV(rep.data, rep.file)}>
                        <Download className="w-4 h-4 mr-2" />Descargar CSV
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
              <Card className="bg-amber-50 border-amber-200">
                <CardContent className="p-4 flex gap-3">
                  <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                  <p className="text-sm text-amber-800">Los reportes en PDF requieren integración con una librería como <strong>jsPDF</strong>. Por ahora están disponibles en formato CSV listo para importar en Excel.</p>
                </CardContent>
              </Card>
            </div>
          )}
        </main>
        </div>{/* fin columna derecha */}
      </div>{/* fin layout principal */}
    </div>
  )
}
