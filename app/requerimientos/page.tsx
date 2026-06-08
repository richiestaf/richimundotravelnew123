"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import {
  Bot,
  MapPin,
  Star,
  FileText,
  CreditCard,
  Award,
  Settings,
  BarChart3,
  Users,
  TrendingUp,
  DollarSign,
  Gift,
  Calendar,
  ArrowLeft,
  CheckCircle,
  Shield,
  Clock,
  Database,
  Lock,
  Zap,
} from "lucide-react"

export default function RequerimientosPage() {
  const [moduloActivo, setModuloActivo] = useState("ai")

  const modulos = [
    { id: "ai", nombre: "Asesor de IA", icon: Bot, color: "from-blue-500 to-cyan-500" },
    { id: "destinos", nombre: "Destinos", icon: MapPin, color: "from-[#00BCD4] to-teal-500" },
    { id: "experiencias", nombre: "Experiencias", icon: Star, color: "from-yellow-500 to-orange-500" },
    { id: "tramites", nombre: "Visas y Pasaportes", icon: FileText, color: "from-red-500 to-pink-500" },
    { id: "pagos", nombre: "Sistema de Pagos", icon: CreditCard, color: "from-green-500 to-emerald-500" },
    { id: "membresias", nombre: "Membresías", icon: Award, color: "from-[#E91E8C] to-[#8E44AD]" },
    { id: "admin", nombre: "Panel Admin", icon: Settings, color: "from-slate-600 to-slate-800" },
  ]

  const requerimientos: Record<string, { funcionales: Array<{ id: string; req: string; desc: string; prioridad: string }>; noFuncionales: Array<{ id: string; req: string; desc: string; metrica: string }> }> = {
    ai: {
      funcionales: [
        { id: "RF-AI-001", req: "Chat interactivo", desc: "Interacción en tiempo real con el asesor de IA", prioridad: "Alta" },
        { id: "RF-AI-002", req: "Análisis de preferencias", desc: "Analizar presupuesto, tipo de viaje, fechas, número de personas", prioridad: "Alta" },
        { id: "RF-AI-003", req: "Recomendaciones personalizadas", desc: "Generar recomendaciones basadas en el perfil del usuario", prioridad: "Alta" },
        { id: "RF-AI-004", req: "Filtrado inteligente", desc: "Filtrar por clima, temporada, actividades disponibles", prioridad: "Media" },
        { id: "RF-AI-005", req: "Comparación de opciones", desc: "Mostrar comparativas entre destinos sugeridos", prioridad: "Media" },
        { id: "RF-AI-006", req: "Historial de conversaciones", desc: "Guardar historial para referencia futura", prioridad: "Baja" },
        { id: "RF-AI-007", req: "Sugerencias proactivas", desc: "Ofrecer seguros, trámites, experiencias complementarias", prioridad: "Media" },
        { id: "RF-AI-008", req: "Integración con catálogo", desc: "Vincular recomendaciones con productos para agregar al carrito", prioridad: "Alta" },
        { id: "RF-AI-009", req: "Respuestas contextuales", desc: "Recordar contexto para respuestas coherentes", prioridad: "Alta" },
        { id: "RF-AI-010", req: "Soporte multiidioma", desc: "Comunicación en español e inglés", prioridad: "Baja" },
      ],
      noFuncionales: [
        { id: "RNF-AI-001", req: "Tiempo de respuesta", desc: "Responder en menos de 3 segundos", metrica: "< 3 seg" },
        { id: "RNF-AI-002", req: "Disponibilidad", desc: "Servicio disponible 24/7", metrica: "99.5% uptime" },
        { id: "RNF-AI-003", req: "Precisión", desc: "Recomendaciones con al menos 85% de relevancia", metrica: ">= 85%" },
        { id: "RNF-AI-004", req: "Escalabilidad", desc: "Soportar 100 conversaciones simultáneas", metrica: "100 usuarios" },
        { id: "RNF-AI-005", req: "Seguridad", desc: "Conversaciones encriptadas", metrica: "SSL/TLS" },
        { id: "RNF-AI-006", req: "Usabilidad", desc: "Interfaz intuitiva y accesible en móviles", metrica: "WCAG 2.1 AA" },
      ],
    },
    destinos: {
      funcionales: [
        { id: "RF-DEST-001", req: "Catálogo de destinos", desc: "Mostrar destinos con imágenes, descripción y precios", prioridad: "Alta" },
        { id: "RF-DEST-002", req: "Búsqueda de destinos", desc: "Buscar por nombre, país, continente o precio", prioridad: "Alta" },
        { id: "RF-DEST-003", req: "Filtros avanzados", desc: "Filtrar por tipo, precio, duración, calificación", prioridad: "Alta" },
        { id: "RF-DEST-004", req: "Detalle de destino", desc: "Mostrar galería, descripción, itinerario, precio", prioridad: "Alta" },
        { id: "RF-DEST-005", req: "Calificaciones y reseñas", desc: "Mostrar calificaciones y reseñas de viajeros", prioridad: "Media" },
        { id: "RF-DEST-006", req: "Disponibilidad", desc: "Mostrar disponibilidad de fechas", prioridad: "Alta" },
        { id: "RF-DEST-007", req: "Agregar al carrito", desc: "Agregar destinos con fecha y número de personas", prioridad: "Alta" },
        { id: "RF-DEST-008", req: "Destinos destacados", desc: "Sección de destinos populares en página principal", prioridad: "Media" },
        { id: "RF-DEST-009", req: "Destinos relacionados", desc: "Sugerir destinos similares o complementarios", prioridad: "Baja" },
        { id: "RF-DEST-010", req: "Compartir destino", desc: "Compartir en redes sociales o por enlace", prioridad: "Baja" },
      ],
      noFuncionales: [
        { id: "RNF-DEST-001", req: "Carga de imágenes", desc: "Imágenes cargan en menos de 2 segundos", metrica: "< 2 seg" },
        { id: "RNF-DEST-002", req: "Optimización SEO", desc: "Metadatos optimizados para buscadores", metrica: "Meta tags" },
        { id: "RNF-DEST-003", req: "Responsive", desc: "Visualización correcta en todos los dispositivos", metrica: "100%" },
        { id: "RNF-DEST-004", req: "Paginación", desc: "Máximo 12 destinos por página", metrica: "12 items" },
        { id: "RNF-DEST-005", req: "Cache", desc: "Imágenes y datos en caché", metrica: "24h" },
      ],
    },
    experiencias: {
      funcionales: [
        { id: "RF-EXP-001", req: "Catálogo de experiencias", desc: "Experiencias por categoría (Aventura, Naturaleza, Cultural)", prioridad: "Alta" },
        { id: "RF-EXP-002", req: "Búsqueda de experiencias", desc: "Buscar por nombre, tipo o destino asociado", prioridad: "Alta" },
        { id: "RF-EXP-003", req: "Filtros por categoría", desc: "Filtrar por tipo, duración, dificultad, precio", prioridad: "Alta" },
        { id: "RF-EXP-004", req: "Detalle de experiencia", desc: "Descripción, duración, qué incluye, requisitos, precio", prioridad: "Alta" },
        { id: "RF-EXP-005", req: "Experiencias por destino", desc: "Mostrar experiencias disponibles por ubicación", prioridad: "Media" },
        { id: "RF-EXP-006", req: "Paquetes combinados", desc: "Ofrecer destino + experiencias con descuento", prioridad: "Media" },
        { id: "RF-EXP-007", req: "Agregar al carrito", desc: "Agregar con fecha y número de participantes", prioridad: "Alta" },
        { id: "RF-EXP-008", req: "Experiencias destacadas", desc: "Mostrar experiencias populares o de temporada", prioridad: "Media" },
        { id: "RF-EXP-009", req: "Requisitos físicos", desc: "Mostrar requisitos y restricciones claramente", prioridad: "Alta" },
        { id: "RF-EXP-010", req: "Calendario de disponibilidad", desc: "Calendario con fechas disponibles", prioridad: "Media" },
      ],
      noFuncionales: [
        { id: "RNF-EXP-001", req: "Categorización clara", desc: "Experiencias categorizadas con iconos", metrica: "100%" },
        { id: "RNF-EXP-002", req: "Tiempo de carga", desc: "Página carga en menos de 3 segundos", metrica: "< 3 seg" },
        { id: "RNF-EXP-003", req: "Accesibilidad", desc: "Información de requisitos visible y legible", metrica: "WCAG 2.1" },
        { id: "RNF-EXP-004", req: "Actualización en tiempo real", desc: "Disponibilidad se actualiza al reservar", metrica: "Real-time" },
      ],
    },
    tramites: {
      funcionales: [
        { id: "RF-VISA-001", req: "Catálogo de visas", desc: "Visas por país (USA, Canadá, UK, Australia, Schengen, Japón)", prioridad: "Alta" },
        { id: "RF-VISA-002", req: "Información de requisitos", desc: "Requisitos específicos para cada tipo de visa", prioridad: "Alta" },
        { id: "RF-VISA-003", req: "Calculadora de costos", desc: "Desglose: tarifa consular + servicio de asesoría", prioridad: "Alta" },
        { id: "RF-VISA-004", req: "Solicitud de trámite", desc: "Iniciar solicitud de visa desde la plataforma", prioridad: "Alta" },
        { id: "RF-VISA-005", req: "Formulario de datos", desc: "Recopilar datos del solicitante mediante formulario", prioridad: "Alta" },
        { id: "RF-VISA-006", req: "Carga de documentos", desc: "Subir pasaporte, fotos, comprobantes", prioridad: "Alta" },
        { id: "RF-VISA-007", req: "Seguimiento de trámite", desc: "Consultar estado del trámite en tiempo real", prioridad: "Alta" },
        { id: "RF-VISA-008", req: "Notificaciones", desc: "Notificaciones por email sobre avances", prioridad: "Media" },
        { id: "RF-PASS-001", req: "Tipos de trámite pasaporte", desc: "Primera vez, Renovación, Reposición", prioridad: "Alta" },
        { id: "RF-PASS-002", req: "Precios SRE", desc: "Precios oficiales SRE + cargo por asesoría", prioridad: "Alta" },
        { id: "RF-PASS-003", req: "Requisitos por tipo", desc: "Requisitos según tipo de trámite", prioridad: "Alta" },
        { id: "RF-PASS-004", req: "Checklist de documentos", desc: "Lista de verificación de documentos", prioridad: "Alta" },
      ],
      noFuncionales: [
        { id: "RNF-TRAM-001", req: "Seguridad de documentos", desc: "Documentos encriptados y almacenados seguros", metrica: "AES-256" },
        { id: "RNF-TRAM-002", req: "Privacidad", desc: "Cumplir con LFPDPPP", metrica: "100%" },
        { id: "RNF-TRAM-003", req: "Respaldo", desc: "Backup automático diario", metrica: "Diario" },
        { id: "RNF-TRAM-004", req: "Notificaciones", desc: "Cambio de estado en menos de 5 minutos", metrica: "< 5 min" },
        { id: "RNF-TRAM-005", req: "Disponibilidad", desc: "Módulo disponible 24/7", metrica: "99.9%" },
        { id: "RNF-TRAM-006", req: "Auditoría", desc: "Registro de acciones sobre documentos", metrica: "Log completo" },
      ],
    },
    pagos: {
      funcionales: [
        { id: "RF-PAG-001", req: "Carrito de compras", desc: "Mantener carrito con items seleccionados", prioridad: "Alta" },
        { id: "RF-PAG-002", req: "Resumen de compra", desc: "Resumen detallado antes del pago", prioridad: "Alta" },
        { id: "RF-PAG-003", req: "Aplicar cupones", desc: "Aplicar códigos de descuento", prioridad: "Alta" },
        { id: "RF-PAG-004", req: "Canjear puntos", desc: "Usar puntos de membresía como descuento", prioridad: "Alta" },
        { id: "RF-PAG-005", req: "Métodos de pago", desc: "Tarjeta, transferencia, PayPal", prioridad: "Alta" },
        { id: "RF-PAG-006", req: "Procesamiento seguro", desc: "Pasarela de pagos certificada", prioridad: "Alta" },
        { id: "RF-PAG-007", req: "Confirmación de pago", desc: "Confirmación inmediata y comprobante por email", prioridad: "Alta" },
        { id: "RF-PAG-008", req: "Facturación", desc: "Solicitar factura con datos fiscales", prioridad: "Media" },
        { id: "RF-PAG-009", req: "Meses sin intereses", desc: "Opción de pago en parcialidades", prioridad: "Media" },
        { id: "RF-PAG-010", req: "Historial de pagos", desc: "Consultar historial y descargar comprobantes", prioridad: "Media" },
        { id: "RF-PAG-011", req: "Reembolsos", desc: "Solicitar reembolsos según políticas", prioridad: "Alta" },
        { id: "RF-PAG-012", req: "Acumulación de puntos", desc: "Acreditar puntos al completar compra", prioridad: "Alta" },
      ],
      noFuncionales: [
        { id: "RNF-PAG-001", req: "Seguridad PCI-DSS", desc: "Cumplir estándar PCI-DSS", metrica: "Certificado" },
        { id: "RNF-PAG-002", req: "Encriptación", desc: "Datos con SSL/TLS", metrica: "TLS 1.3" },
        { id: "RNF-PAG-003", req: "Tiempo de procesamiento", desc: "Procesar en menos de 10 segundos", metrica: "< 10 seg" },
        { id: "RNF-PAG-004", req: "Disponibilidad", desc: "Sistema disponible 99.99%", metrica: "99.99%" },
        { id: "RNF-PAG-005", req: "Concurrencia", desc: "50 transacciones por segundo", metrica: "50 tx/s" },
        { id: "RNF-PAG-006", req: "Auditoría", desc: "Transacciones registradas", metrica: "Log inmutable" },
        { id: "RNF-PAG-007", req: "Recuperación", desc: "Sin cobros duplicados en fallos", metrica: "0%" },
      ],
    },
    membresias: {
      funcionales: [
        { id: "RF-MEM-001", req: "Niveles de membresía", desc: "Silver (15+ pts), Gold (50+ pts), Premium (110+ pts)", prioridad: "Alta" },
        { id: "RF-MEM-002", req: "Acumulación de puntos", desc: "1 punto por cada $1,000 MXN", prioridad: "Alta" },
        { id: "RF-MEM-003", req: "Visualización de puntos", desc: "Ver saldo y nivel de membresía", prioridad: "Alta" },
        { id: "RF-MEM-004", req: "Beneficios por nivel", desc: "Aplicar descuentos (5%, 10%, 15%)", prioridad: "Alta" },
        { id: "RF-MEM-005", req: "Canje de puntos", desc: "Canjear puntos por descuentos", prioridad: "Alta" },
        { id: "RF-MEM-006", req: "Historial de puntos", desc: "Ver acumulación y canje de puntos", prioridad: "Media" },
        { id: "RF-MEM-007", req: "Notificación de nivel", desc: "Notificar cuando sube de nivel", prioridad: "Media" },
        { id: "RF-MEM-008", req: "Beneficios exclusivos", desc: "Ofertas exclusivas para Premium", prioridad: "Media" },
        { id: "RF-MEM-009", req: "Expiración de puntos", desc: "Puntos expiran después de 12 meses sin actividad", prioridad: "Baja" },
        { id: "RF-MEM-010", req: "Progreso visual", desc: "Ver progreso hacia siguiente nivel", prioridad: "Media" },
      ],
      noFuncionales: [
        { id: "RNF-MEM-001", req: "Actualización en tiempo real", desc: "Puntos se actualizan inmediatamente", metrica: "< 5 seg" },
        { id: "RNF-MEM-002", req: "Precisión", desc: "Cálculo de puntos 100% preciso", metrica: "100%" },
        { id: "RNF-MEM-003", req: "Consistencia", desc: "Nivel consistente en toda la plataforma", metrica: "100%" },
        { id: "RNF-MEM-004", req: "Historial inmutable", desc: "Historial no modificable manualmente", metrica: "Inmutable" },
      ],
    },
    admin: {
      funcionales: [
        { id: "RF-DASH-001", req: "Dashboard - Métricas", desc: "Ventas totales, reservas, usuarios activos", prioridad: "Alta" },
        { id: "RF-DASH-002", req: "Dashboard - Gráficas", desc: "Gráficas de ventas vs meta, destinos más vendidos", prioridad: "Alta" },
        { id: "RF-ADEST-001", req: "CRUD Destinos", desc: "Crear, leer, actualizar y eliminar destinos", prioridad: "Alta" },
        { id: "RF-ADEST-002", req: "Gestión de imágenes", desc: "Subir y gestionar galería de destinos", prioridad: "Alta" },
        { id: "RF-AEXP-001", req: "CRUD Experiencias", desc: "Crear, leer, actualizar y eliminar experiencias", prioridad: "Alta" },
        { id: "RF-ARES-001", req: "Gestión de Reservas", desc: "Ver y gestionar todas las reservas", prioridad: "Alta" },
        { id: "RF-ARES-003", req: "Cambio de estado", desc: "Cambiar estado: Pendiente, Confirmada, Cancelada", prioridad: "Alta" },
        { id: "RF-AUSR-001", req: "Gestión de Usuarios", desc: "Ver usuarios con membresía y puntos", prioridad: "Alta" },
        { id: "RF-APUB-001", req: "Publicidad", desc: "Crear y gestionar campañas publicitarias", prioridad: "Alta" },
        { id: "RF-APRE-001", req: "Gestión de Precios", desc: "Ver y modificar precios de productos", prioridad: "Alta" },
        { id: "RF-AOFE-001", req: "Ofertas y Cupones", desc: "Crear códigos de descuento", prioridad: "Alta" },
        { id: "RF-APAG-001", req: "Gestión de Pagos", desc: "Ver historial de transacciones", prioridad: "Alta" },
        { id: "RF-AREP-001", req: "Reportes", desc: "Generar reportes de ventas y usuarios", prioridad: "Alta" },
      ],
      noFuncionales: [
        { id: "RNF-ADM-001", req: "Autenticación segura", desc: "Credenciales de administrador requeridas", metrica: "2FA opcional" },
        { id: "RNF-ADM-002", req: "Roles y permisos", desc: "Diferentes niveles de acceso", metrica: "RBAC" },
        { id: "RNF-ADM-003", req: "Auditoría", desc: "Todas las acciones registradas", metrica: "Log completo" },
        { id: "RNF-ADM-004", req: "Sesión segura", desc: "Sesiones expiran en 30 minutos", metrica: "30 min" },
        { id: "RNF-ADM-005", req: "Responsive", desc: "Funcional en tablets y desktop", metrica: ">= 768px" },
        { id: "RNF-ADM-006", req: "Rendimiento", desc: "Búsquedas responden en 2 segundos", metrica: "< 2 seg" },
        { id: "RNF-ADM-007", req: "Backup", desc: "Respaldo cada 6 horas", metrica: "6h" },
      ],
    },
  }

  const moduloActual = modulos.find((m) => m.id === moduloActivo)
  const reqs = requerimientos[moduloActivo]

  const getPrioridadColor = (prioridad: string) => {
    switch (prioridad) {
      case "Alta":
        return "bg-red-100 text-red-700 border-red-200"
      case "Media":
        return "bg-yellow-100 text-yellow-700 border-yellow-200"
      case "Baja":
        return "bg-green-100 text-green-700 border-green-200"
      default:
        return "bg-slate-100 text-slate-700 border-slate-200"
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link href="/">
                <Button variant="ghost" size="sm">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Volver
                </Button>
              </Link>
              <h1 className="text-xl font-bold bg-gradient-to-r from-[#E91E8C] to-[#8E44AD] bg-clip-text text-transparent">
                Requerimientos del Sistema
              </h1>
            </div>
            <Badge variant="outline" className="text-sm">
              121 RF + 39 RNF = 160 Requerimientos
            </Badge>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Selector de Módulos */}
        <div className="flex flex-wrap gap-2 mb-8">
          {modulos.map((modulo) => (
            <Button
              key={modulo.id}
              onClick={() => setModuloActivo(modulo.id)}
              variant={moduloActivo === modulo.id ? "default" : "outline"}
              className={moduloActivo === modulo.id ? `bg-gradient-to-r ${modulo.color} text-white border-0` : ""}
            >
              <modulo.icon className="w-4 h-4 mr-2" />
              {modulo.nombre}
            </Button>
          ))}
        </div>

        {/* Contenido del Módulo */}
        {moduloActual && (
          <div className="space-y-8">
            {/* Título del módulo */}
            <div className={`bg-gradient-to-r ${moduloActual.color} rounded-2xl p-6 text-white`}>
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-white/20 rounded-xl flex items-center justify-center">
                  <moduloActual.icon className="w-8 h-8" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold">{moduloActual.nombre}</h2>
                  <p className="text-white/80">
                    {reqs.funcionales.length} Requerimientos Funcionales | {reqs.noFuncionales.length} Requerimientos No
                    Funcionales
                  </p>
                </div>
              </div>
            </div>

            {/* Requerimientos Funcionales */}
            <Card>
              <CardHeader className="bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-t-lg">
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5" />
                  Requerimientos Funcionales (RF)
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-slate-50">
                      <tr>
                        <th className="px-4 py-3 text-left text-sm font-semibold text-slate-600">ID</th>
                        <th className="px-4 py-3 text-left text-sm font-semibold text-slate-600">Requerimiento</th>
                        <th className="px-4 py-3 text-left text-sm font-semibold text-slate-600">Descripción</th>
                        <th className="px-4 py-3 text-left text-sm font-semibold text-slate-600">Prioridad</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {reqs.funcionales.map((req) => (
                        <tr key={req.id} className="hover:bg-slate-50 transition-colors">
                          <td className="px-4 py-3 text-sm font-mono text-slate-500">{req.id}</td>
                          <td className="px-4 py-3 text-sm font-medium text-slate-800">{req.req}</td>
                          <td className="px-4 py-3 text-sm text-slate-600">{req.desc}</td>
                          <td className="px-4 py-3">
                            <Badge variant="outline" className={getPrioridadColor(req.prioridad)}>
                              {req.prioridad}
                            </Badge>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>

            {/* Requerimientos No Funcionales */}
            <Card>
              <CardHeader className="bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-t-lg">
                <CardTitle className="flex items-center gap-2">
                  <Shield className="w-5 h-5" />
                  Requerimientos No Funcionales (RNF)
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-slate-50">
                      <tr>
                        <th className="px-4 py-3 text-left text-sm font-semibold text-slate-600">ID</th>
                        <th className="px-4 py-3 text-left text-sm font-semibold text-slate-600">Requerimiento</th>
                        <th className="px-4 py-3 text-left text-sm font-semibold text-slate-600">Descripción</th>
                        <th className="px-4 py-3 text-left text-sm font-semibold text-slate-600">Métrica</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {reqs.noFuncionales.map((req) => (
                        <tr key={req.id} className="hover:bg-slate-50 transition-colors">
                          <td className="px-4 py-3 text-sm font-mono text-slate-500">{req.id}</td>
                          <td className="px-4 py-3 text-sm font-medium text-slate-800">{req.req}</td>
                          <td className="px-4 py-3 text-sm text-slate-600">{req.desc}</td>
                          <td className="px-4 py-3">
                            <Badge variant="outline" className="bg-slate-100 text-slate-700 border-slate-200">
                              {req.metrica}
                            </Badge>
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

        {/* Resumen General */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-[#E91E8C]" />
              Resumen de Requerimientos por Módulo
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {modulos.map((modulo) => {
                const reqs = requerimientos[modulo.id]
                return (
                  <div
                    key={modulo.id}
                    className={`bg-gradient-to-br ${modulo.color} rounded-xl p-4 text-white cursor-pointer transition-transform hover:scale-105`}
                    onClick={() => setModuloActivo(modulo.id)}
                  >
                    <modulo.icon className="w-8 h-8 mb-2 opacity-80" />
                    <h3 className="font-bold">{modulo.nombre}</h3>
                    <div className="flex gap-4 mt-2 text-sm">
                      <span className="flex items-center gap-1">
                        <CheckCircle className="w-3 h-3" />
                        {reqs.funcionales.length} RF
                      </span>
                      <span className="flex items-center gap-1">
                        <Shield className="w-3 h-3" />
                        {reqs.noFuncionales.length} RNF
                      </span>
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
