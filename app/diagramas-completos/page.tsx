"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { 
  Shield, Database, Brain, BarChart3, MessageSquare, 
  Users, FileText, Lock, Plane, Hotel, ArrowRight,
  ArrowDown, CheckCircle, XCircle, Clock, Zap, CreditCard,
  Star, Gift, ShoppingCart, MapPin, Briefcase, Settings,
  Award, TrendingUp, DollarSign, Phone, Mail, Globe
} from "lucide-react"
import Link from "next/link"

export default function DiagramasCompletosPage() {
  const [vistaActiva, setVistaActiva] = useState("flujo-compra")

  const vistas = [
    { id: "flujo-compra", label: "Flujo de Compra/Reserva", icon: ShoppingCart },
    { id: "flujo-visas", label: "Flujo de Visas", icon: FileText },
    { id: "flujo-puntos", label: "Logica de Puntos", icon: Award },
    { id: "clases-reservas", label: "Clases: Reservas/Pagos", icon: CreditCard },
    { id: "clases-soporte", label: "Clases: Soporte", icon: MessageSquare },
    { id: "secuencia-compra", label: "Secuencia: Compra", icon: ArrowRight },
    { id: "secuencia-visa", label: "Secuencia: Visa", icon: Globe },
    { id: "admin-panel", label: "Panel Admin", icon: Briefcase },
    { id: "archivos", label: "Archivos del Proyecto", icon: Database },
  ]

  // ==================== FLUJO DE COMPRA/RESERVA ====================
  const FlujoCompra = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-center text-slate-800">Diagrama de Flujo: Proceso de Compra/Reserva</h2>
      
      <div className="bg-white rounded-xl shadow-lg p-6 overflow-x-auto">
        <svg viewBox="0 0 900 1400" className="min-w-[800px] w-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <marker id="arrow" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
              <polygon points="0 0, 10 3.5, 0 7" fill="#475569"/>
            </marker>
            <linearGradient id="gradPink" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#E91E8C"/>
              <stop offset="100%" stopColor="#8E44AD"/>
            </linearGradient>
          </defs>
          
          <rect width="900" height="1400" fill="#f8fafc" rx="8"/>
          
          {/* Titulo */}
          <text x="450" y="35" fill="#1e293b" fontSize="18" fontWeight="bold" textAnchor="middle">PROCESO DE COMPRA/RESERVA - MUNDO TRAVEL</text>
          
          {/* INICIO */}
          <ellipse cx="450" cy="80" rx="60" ry="25" fill="#10b981"/>
          <text x="450" y="85" fill="white" fontSize="12" fontWeight="bold" textAnchor="middle">INICIO</text>
          <line x1="450" y1="105" x2="450" y2="135" stroke="#475569" strokeWidth="2" markerEnd="url(#arrow)"/>
          
          {/* Paso 1: Explorar catalogo */}
          <rect x="300" y="140" width="300" height="50" rx="8" fill="#3b82f6"/>
          <text x="450" y="170" fill="white" fontSize="12" fontWeight="bold" textAnchor="middle">1. Usuario explora catalogo</text>
          <line x1="450" y1="190" x2="450" y2="220" stroke="#475569" strokeWidth="2" markerEnd="url(#arrow)"/>
          
          {/* Decision: Destino o Experiencia */}
          <polygon points="450,225 550,275 450,325 350,275" fill="#fbbf24" stroke="#f59e0b" strokeWidth="2"/>
          <text x="450" y="270" fill="#1e293b" fontSize="11" fontWeight="bold" textAnchor="middle">Destino o</text>
          <text x="450" y="285" fill="#1e293b" fontSize="11" fontWeight="bold" textAnchor="middle">Experiencia?</text>
          
          {/* Rama Destino */}
          <line x1="350" y1="275" x2="200" y2="275" stroke="#475569" strokeWidth="2"/>
          <line x1="200" y1="275" x2="200" y2="350" stroke="#475569" strokeWidth="2" markerEnd="url(#arrow)"/>
          <text x="270" y="265" fill="#64748b" fontSize="10">Destino</text>
          
          <rect x="100" y="355" width="200" height="45" rx="8" fill="#00BCD4"/>
          <text x="200" y="382" fill="white" fontSize="11" fontWeight="bold" textAnchor="middle">Ver detalle destino</text>
          
          {/* Rama Experiencia */}
          <line x1="550" y1="275" x2="700" y2="275" stroke="#475569" strokeWidth="2"/>
          <line x1="700" y1="275" x2="700" y2="350" stroke="#475569" strokeWidth="2" markerEnd="url(#arrow)"/>
          <text x="620" y="265" fill="#64748b" fontSize="10">Experiencia</text>
          
          <rect x="600" y="355" width="200" height="45" rx="8" fill="#8E44AD"/>
          <text x="700" y="382" fill="white" fontSize="11" fontWeight="bold" textAnchor="middle">Ver detalle experiencia</text>
          
          {/* Unir ambas ramas */}
          <line x1="200" y1="400" x2="200" y2="430" stroke="#475569" strokeWidth="2"/>
          <line x1="700" y1="400" x2="700" y2="430" stroke="#475569" strokeWidth="2"/>
          <line x1="200" y1="430" x2="700" y2="430" stroke="#475569" strokeWidth="2"/>
          <line x1="450" y1="430" x2="450" y2="460" stroke="#475569" strokeWidth="2" markerEnd="url(#arrow)"/>
          
          {/* Paso 2: Seleccionar opciones */}
          <rect x="300" y="465" width="300" height="50" rx="8" fill="#3b82f6"/>
          <text x="450" y="485" fill="white" fontSize="11" fontWeight="bold" textAnchor="middle">2. Seleccionar fecha, personas,</text>
          <text x="450" y="500" fill="white" fontSize="11" fontWeight="bold" textAnchor="middle">habitacion/paquete</text>
          <line x1="450" y1="515" x2="450" y2="545" stroke="#475569" strokeWidth="2" markerEnd="url(#arrow)"/>
          
          {/* Paso 3: Agregar al carrito */}
          <rect x="300" y="550" width="300" height="50" rx="8" fill="url(#gradPink)"/>
          <text x="450" y="580" fill="white" fontSize="12" fontWeight="bold" textAnchor="middle">3. Agregar al carrito</text>
          <line x1="450" y1="600" x2="450" y2="630" stroke="#475569" strokeWidth="2" markerEnd="url(#arrow)"/>
          
          {/* Decision: Seguir comprando */}
          <polygon points="450,635 550,685 450,735 350,685" fill="#fbbf24" stroke="#f59e0b" strokeWidth="2"/>
          <text x="450" y="680" fill="#1e293b" fontSize="11" fontWeight="bold" textAnchor="middle">Seguir</text>
          <text x="450" y="695" fill="#1e293b" fontSize="11" fontWeight="bold" textAnchor="middle">comprando?</text>
          
          {/* Loop: Si */}
          <line x1="350" y1="685" x2="150" y2="685" stroke="#475569" strokeWidth="2"/>
          <line x1="150" y1="685" x2="150" y2="165" stroke="#475569" strokeWidth="2"/>
          <line x1="150" y1="165" x2="300" y2="165" stroke="#475569" strokeWidth="2" markerEnd="url(#arrow)"/>
          <text x="160" y="420" fill="#10b981" fontSize="10" fontWeight="bold">Si</text>
          
          {/* No: Continuar */}
          <line x1="450" y1="735" x2="450" y2="765" stroke="#475569" strokeWidth="2" markerEnd="url(#arrow)"/>
          <text x="465" y="755" fill="#ef4444" fontSize="10">No</text>
          
          {/* Paso 4: Revisar carrito */}
          <rect x="300" y="770" width="300" height="50" rx="8" fill="#3b82f6"/>
          <text x="450" y="800" fill="white" fontSize="12" fontWeight="bold" textAnchor="middle">4. Revisar carrito</text>
          <line x1="450" y1="820" x2="450" y2="850" stroke="#475569" strokeWidth="2" markerEnd="url(#arrow)"/>
          
          {/* Decision: Tiene cupon */}
          <polygon points="450,855 530,895 450,935 370,895" fill="#fbbf24" stroke="#f59e0b" strokeWidth="2"/>
          <text x="450" y="895" fill="#1e293b" fontSize="10" fontWeight="bold" textAnchor="middle">Cupon?</text>
          
          {/* Si tiene cupon */}
          <line x1="530" y1="895" x2="650" y2="895" stroke="#475569" strokeWidth="2" markerEnd="url(#arrow)"/>
          <text x="580" y="885" fill="#10b981" fontSize="10">Si</text>
          <rect x="650" y="870" width="150" height="50" rx="8" fill="#22c55e"/>
          <text x="725" y="895" fill="white" fontSize="10" fontWeight="bold" textAnchor="middle">Aplicar cupon</text>
          <text x="725" y="910" fill="white" fontSize="9" textAnchor="middle">Descuento 10-20%</text>
          <line x1="725" y1="920" x2="725" y2="960" stroke="#475569" strokeWidth="2"/>
          <line x1="725" y1="960" x2="450" y2="960" stroke="#475569" strokeWidth="2"/>
          
          {/* No tiene cupon */}
          <line x1="450" y1="935" x2="450" y2="960" stroke="#475569" strokeWidth="2"/>
          <text x="465" y="950" fill="#ef4444" fontSize="10">No</text>
          
          <line x1="450" y1="960" x2="450" y2="990" stroke="#475569" strokeWidth="2" markerEnd="url(#arrow)"/>
          
          {/* Decision: Usar puntos */}
          <polygon points="450,995 530,1035 450,1075 370,1035" fill="#fbbf24" stroke="#f59e0b" strokeWidth="2"/>
          <text x="450" y="1030" fill="#1e293b" fontSize="10" fontWeight="bold" textAnchor="middle">Puntos?</text>
          <text x="450" y="1045" fill="#1e293b" fontSize="9" textAnchor="middle">(min 10)</text>
          
          {/* Si usa puntos */}
          <line x1="530" y1="1035" x2="650" y2="1035" stroke="#475569" strokeWidth="2" markerEnd="url(#arrow)"/>
          <text x="580" y="1025" fill="#10b981" fontSize="10">Si</text>
          <rect x="650" y="1010" width="150" height="50" rx="8" fill="#f59e0b"/>
          <text x="725" y="1035" fill="white" fontSize="10" fontWeight="bold" textAnchor="middle">Canjear puntos</text>
          <text x="725" y="1050" fill="white" fontSize="9" textAnchor="middle">1 pto = $100 MXN</text>
          <line x1="725" y1="1060" x2="725" y2="1100" stroke="#475569" strokeWidth="2"/>
          <line x1="725" y1="1100" x2="450" y2="1100" stroke="#475569" strokeWidth="2"/>
          
          {/* No usa puntos */}
          <line x1="450" y1="1075" x2="450" y2="1100" stroke="#475569" strokeWidth="2"/>
          <text x="465" y="1090" fill="#ef4444" fontSize="10">No</text>
          
          <line x1="450" y1="1100" x2="450" y2="1130" stroke="#475569" strokeWidth="2" markerEnd="url(#arrow)"/>
          
          {/* Paso 5: Procesar pago */}
          <rect x="300" y="1135" width="300" height="50" rx="8" fill="#ef4444"/>
          <text x="450" y="1155" fill="white" fontSize="11" fontWeight="bold" textAnchor="middle">5. Procesar pago</text>
          <text x="450" y="1172" fill="white" fontSize="10" textAnchor="middle">(Tarjeta/PayPal/Transferencia)</text>
          <line x1="450" y1="1185" x2="450" y2="1215" stroke="#475569" strokeWidth="2" markerEnd="url(#arrow)"/>
          
          {/* Paso 6: Confirmar reserva */}
          <rect x="300" y="1220" width="300" height="50" rx="8" fill="#10b981"/>
          <text x="450" y="1240" fill="white" fontSize="11" fontWeight="bold" textAnchor="middle">6. Confirmar reserva</text>
          <text x="450" y="1257" fill="white" fontSize="10" textAnchor="middle">+ Acumular puntos nuevos</text>
          <line x1="450" y1="1270" x2="450" y2="1300" stroke="#475569" strokeWidth="2" markerEnd="url(#arrow)"/>
          
          {/* FIN */}
          <ellipse cx="450" cy="1330" rx="60" ry="25" fill="#ef4444"/>
          <text x="450" y="1335" fill="white" fontSize="12" fontWeight="bold" textAnchor="middle">FIN</text>
          
          {/* Leyenda */}
          <rect x="30" y="1350" width="840" height="40" fill="#f1f5f9" rx="4"/>
          <text x="50" y="1375" fill="#64748b" fontSize="10">Leyenda:</text>
          <ellipse cx="130" cy="1370" rx="20" ry="10" fill="#10b981"/>
          <text x="160" y="1375" fill="#64748b" fontSize="10">Inicio/Fin</text>
          <rect x="220" y="1360" width="40" height="20" rx="4" fill="#3b82f6"/>
          <text x="270" y="1375" fill="#64748b" fontSize="10">Proceso</text>
          <polygon points="360,1370 380,1360 400,1370 380,1380" fill="#fbbf24"/>
          <text x="410" y="1375" fill="#64748b" fontSize="10">Decision</text>
        </svg>
      </div>
    </div>
  )

  // ==================== FLUJO DE VISAS ====================
  const FlujoVisas = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-center text-slate-800">Diagrama de Flujo: Tramite de Visas</h2>
      
      <div className="bg-white rounded-xl shadow-lg p-6 overflow-x-auto">
        <svg viewBox="0 0 900 1200" className="min-w-[800px] w-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <marker id="arrow2" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
              <polygon points="0 0, 10 3.5, 0 7" fill="#475569"/>
            </marker>
          </defs>
          
          <rect width="900" height="1200" fill="#f8fafc" rx="8"/>
          
          <text x="450" y="35" fill="#1e293b" fontSize="18" fontWeight="bold" textAnchor="middle">PROCESO DE TRAMITE DE VISAS</text>
          
          {/* INICIO */}
          <ellipse cx="450" cy="80" rx="60" ry="25" fill="#10b981"/>
          <text x="450" y="85" fill="white" fontSize="12" fontWeight="bold" textAnchor="middle">INICIO</text>
          <line x1="450" y1="105" x2="450" y2="135" stroke="#475569" strokeWidth="2" markerEnd="url(#arrow2)"/>
          
          {/* Paso 1: Seleccionar tipo de visa */}
          <rect x="300" y="140" width="300" height="50" rx="8" fill="#3b82f6"/>
          <text x="450" y="165" fill="white" fontSize="11" fontWeight="bold" textAnchor="middle">1. Seleccionar tipo de visa</text>
          <text x="450" y="180" fill="white" fontSize="9" textAnchor="middle">(USA, Canada, UK, Schengen, Australia, Japon)</text>
          <line x1="450" y1="190" x2="450" y2="220" stroke="#475569" strokeWidth="2" markerEnd="url(#arrow2)"/>
          
          {/* Decision: Visa USA */}
          <polygon points="450,225 550,275 450,325 350,275" fill="#fbbf24" stroke="#f59e0b" strokeWidth="2"/>
          <text x="450" y="275" fill="#1e293b" fontSize="11" fontWeight="bold" textAnchor="middle">Tipo?</text>
          
          {/* Rama USA */}
          <line x1="350" y1="275" x2="150" y2="275" stroke="#475569" strokeWidth="2" markerEnd="url(#arrow2)"/>
          <text x="240" y="265" fill="#64748b" fontSize="10">USA</text>
          <rect x="50" y="285" width="200" height="60" rx="8" fill="#ef4444"/>
          <text x="150" y="305" fill="white" fontSize="10" fontWeight="bold" textAnchor="middle">Visa USA (B1/B2)</text>
          <text x="150" y="320" fill="white" fontSize="9" textAnchor="middle">Costo: $5,500 MXN</text>
          <text x="150" y="335" fill="white" fontSize="9" textAnchor="middle">+ Cita DS-160</text>
          
          {/* Rama Canada */}
          <line x1="550" y1="275" x2="750" y2="275" stroke="#475569" strokeWidth="2" markerEnd="url(#arrow2)"/>
          <text x="640" y="265" fill="#64748b" fontSize="10">Canada/Otros</text>
          <rect x="650" y="285" width="200" height="60" rx="8" fill="#3b82f6"/>
          <text x="750" y="305" fill="white" fontSize="10" fontWeight="bold" textAnchor="middle">Otras Visas</text>
          <text x="750" y="320" fill="white" fontSize="9" textAnchor="middle">Canada: $4,800 MXN</text>
          <text x="750" y="335" fill="white" fontSize="9" textAnchor="middle">Schengen: $4,200 MXN</text>
          
          {/* Unir ramas */}
          <line x1="150" y1="345" x2="150" y2="380" stroke="#475569" strokeWidth="2"/>
          <line x1="750" y1="345" x2="750" y2="380" stroke="#475569" strokeWidth="2"/>
          <line x1="150" y1="380" x2="750" y2="380" stroke="#475569" strokeWidth="2"/>
          <line x1="450" y1="380" x2="450" y2="410" stroke="#475569" strokeWidth="2" markerEnd="url(#arrow2)"/>
          
          {/* Paso 2: Llenar formulario */}
          <rect x="300" y="415" width="300" height="50" rx="8" fill="#3b82f6"/>
          <text x="450" y="435" fill="white" fontSize="11" fontWeight="bold" textAnchor="middle">2. Llenar formulario de solicitud</text>
          <text x="450" y="452" fill="white" fontSize="9" textAnchor="middle">Datos personales, viaje, empleo</text>
          <line x1="450" y1="465" x2="450" y2="495" stroke="#475569" strokeWidth="2" markerEnd="url(#arrow2)"/>
          
          {/* Paso 3: Subir documentos */}
          <rect x="300" y="500" width="300" height="70" rx="8" fill="#8E44AD"/>
          <text x="450" y="520" fill="white" fontSize="11" fontWeight="bold" textAnchor="middle">3. Subir documentos</text>
          <text x="450" y="537" fill="white" fontSize="9" textAnchor="middle">Pasaporte, foto, comprobantes</text>
          <text x="450" y="552" fill="white" fontSize="9" textAnchor="middle">Cifrado AES-256, max 5MB</text>
          <line x1="450" y1="570" x2="450" y2="600" stroke="#475569" strokeWidth="2" markerEnd="url(#arrow2)"/>
          
          {/* Decision: Documentos completos */}
          <polygon points="450,605 550,655 450,705 350,655" fill="#fbbf24" stroke="#f59e0b" strokeWidth="2"/>
          <text x="450" y="650" fill="#1e293b" fontSize="10" fontWeight="bold" textAnchor="middle">Docs</text>
          <text x="450" y="665" fill="#1e293b" fontSize="10" fontWeight="bold" textAnchor="middle">completos?</text>
          
          {/* No completos - loop */}
          <line x1="350" y1="655" x2="200" y2="655" stroke="#475569" strokeWidth="2"/>
          <line x1="200" y1="655" x2="200" y2="535" stroke="#475569" strokeWidth="2"/>
          <line x1="200" y1="535" x2="300" y2="535" stroke="#475569" strokeWidth="2" markerEnd="url(#arrow2)"/>
          <text x="210" y="595" fill="#ef4444" fontSize="10">No</text>
          
          {/* Si completos */}
          <line x1="450" y1="705" x2="450" y2="735" stroke="#475569" strokeWidth="2" markerEnd="url(#arrow2)"/>
          <text x="465" y="720" fill="#10b981" fontSize="10">Si</text>
          
          {/* Paso 4: Pagar tramite */}
          <rect x="300" y="740" width="300" height="50" rx="8" fill="#ef4444"/>
          <text x="450" y="765" fill="white" fontSize="11" fontWeight="bold" textAnchor="middle">4. Pagar tramite</text>
          <text x="450" y="780" fill="white" fontSize="9" textAnchor="middle">Tarjeta/PayPal/Transferencia</text>
          <line x1="450" y1="790" x2="450" y2="820" stroke="#475569" strokeWidth="2" markerEnd="url(#arrow2)"/>
          
          {/* Paso 5: Asignar asesor */}
          <rect x="300" y="825" width="300" height="50" rx="8" fill="#00BCD4"/>
          <text x="450" y="850" fill="white" fontSize="11" fontWeight="bold" textAnchor="middle">5. Asignar asesor personalizado</text>
          <text x="450" y="865" fill="white" fontSize="9" textAnchor="middle">RBAC: Solo asesor asignado ve docs</text>
          <line x1="450" y1="875" x2="450" y2="905" stroke="#475569" strokeWidth="2" markerEnd="url(#arrow2)"/>
          
          {/* Paso 6: Revision de documentos */}
          <rect x="300" y="910" width="300" height="50" rx="8" fill="#3b82f6"/>
          <text x="450" y="935" fill="white" fontSize="11" fontWeight="bold" textAnchor="middle">6. Asesor revisa documentos</text>
          <text x="450" y="950" fill="white" fontSize="9" textAnchor="middle">Validacion y preparacion</text>
          <line x1="450" y1="960" x2="450" y2="990" stroke="#475569" strokeWidth="2" markerEnd="url(#arrow2)"/>
          
          {/* Decision: Aprobado */}
          <polygon points="450,995 550,1035 450,1075 350,1035" fill="#fbbf24" stroke="#f59e0b" strokeWidth="2"/>
          <text x="450" y="1035" fill="#1e293b" fontSize="10" fontWeight="bold" textAnchor="middle">Aprobado?</text>
          
          {/* No aprobado */}
          <line x1="350" y1="1035" x2="150" y2="1035" stroke="#475569" strokeWidth="2" markerEnd="url(#arrow2)"/>
          <text x="240" y="1025" fill="#ef4444" fontSize="10">No</text>
          <rect x="50" y="1010" width="200" height="50" rx="8" fill="#ef4444"/>
          <text x="150" y="1035" fill="white" fontSize="10" fontWeight="bold" textAnchor="middle">Solicitar correccion</text>
          <text x="150" y="1050" fill="white" fontSize="9" textAnchor="middle">Notificar al cliente</text>
          <line x1="150" y1="1060" x2="150" y2="1090" stroke="#475569" strokeWidth="2"/>
          <line x1="150" y1="1090" x2="150" y2="535" stroke="#475569" strokeWidth="2" strokeDasharray="5"/>
          <line x1="150" y1="535" x2="300" y2="535" stroke="#475569" strokeWidth="2" markerEnd="url(#arrow2)"/>
          
          {/* Si aprobado */}
          <line x1="450" y1="1075" x2="450" y2="1105" stroke="#475569" strokeWidth="2" markerEnd="url(#arrow2)"/>
          <text x="465" y="1095" fill="#10b981" fontSize="10">Si</text>
          
          {/* Paso 7: Agendar cita */}
          <rect x="300" y="1110" width="300" height="50" rx="8" fill="#10b981"/>
          <text x="450" y="1130" fill="white" fontSize="11" fontWeight="bold" textAnchor="middle">7. Agendar cita en embajada</text>
          <text x="450" y="1147" fill="white" fontSize="9" textAnchor="middle">Enviar confirmacion al cliente</text>
          <line x1="450" y1="1160" x2="450" y2="1180" stroke="#475569" strokeWidth="2" markerEnd="url(#arrow2)"/>
          
          {/* FIN */}
          <ellipse cx="450" cy="1200" rx="60" ry="25" fill="#ef4444"/>
          <text x="450" y="1205" fill="white" fontSize="12" fontWeight="bold" textAnchor="middle">FIN</text>
        </svg>
      </div>
    </div>
  )

  // ==================== LOGICA DE PUNTOS ====================
  const FlujoPuntos = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-center text-slate-800">Diagrama de Flujo: Logica de Acumulacion de Puntos</h2>
      
      <div className="bg-white rounded-xl shadow-lg p-6 overflow-x-auto">
        <svg viewBox="0 0 900 1100" className="min-w-[800px] w-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <marker id="arrow3" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
              <polygon points="0 0, 10 3.5, 0 7" fill="#475569"/>
            </marker>
            <linearGradient id="gradGold" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#f59e0b"/>
              <stop offset="100%" stopColor="#d97706"/>
            </linearGradient>
          </defs>
          
          <rect width="900" height="1100" fill="#f8fafc" rx="8"/>
          
          <text x="450" y="35" fill="#1e293b" fontSize="18" fontWeight="bold" textAnchor="middle">SISTEMA DE MEMBRESIAS Y PUNTOS</text>
          
          {/* INICIO */}
          <ellipse cx="450" cy="80" rx="60" ry="25" fill="#10b981"/>
          <text x="450" y="85" fill="white" fontSize="12" fontWeight="bold" textAnchor="middle">INICIO</text>
          <line x1="450" y1="105" x2="450" y2="135" stroke="#475569" strokeWidth="2" markerEnd="url(#arrow3)"/>
          
          {/* Paso 1: Compra completada */}
          <rect x="300" y="140" width="300" height="50" rx="8" fill="#3b82f6"/>
          <text x="450" y="165" fill="white" fontSize="11" fontWeight="bold" textAnchor="middle">1. Cliente completa una compra</text>
          <text x="450" y="180" fill="white" fontSize="9" textAnchor="middle">Total: $X MXN</text>
          <line x1="450" y1="190" x2="450" y2="220" stroke="#475569" strokeWidth="2" markerEnd="url(#arrow3)"/>
          
          {/* Paso 2: Calcular puntos */}
          <rect x="300" y="225" width="300" height="60" rx="8" fill="#8E44AD"/>
          <text x="450" y="250" fill="white" fontSize="11" fontWeight="bold" textAnchor="middle">2. Calcular puntos ganados</text>
          <text x="450" y="267" fill="white" fontSize="10" textAnchor="middle">Formula: $1,000 MXN = 1 punto</text>
          <text x="450" y="280" fill="white" fontSize="9" textAnchor="middle">puntos = Math.floor(total / 1000)</text>
          <line x1="450" y1="285" x2="450" y2="315" stroke="#475569" strokeWidth="2" markerEnd="url(#arrow3)"/>
          
          {/* Paso 3: Sumar a acumulado */}
          <rect x="300" y="320" width="300" height="50" rx="8" fill="#3b82f6"/>
          <text x="450" y="345" fill="white" fontSize="11" fontWeight="bold" textAnchor="middle">3. Sumar a puntos acumulados</text>
          <text x="450" y="360" fill="white" fontSize="9" textAnchor="middle">puntosTotal = puntosAnteriores + puntosNuevos</text>
          <line x1="450" y1="370" x2="450" y2="400" stroke="#475569" strokeWidth="2" markerEnd="url(#arrow3)"/>
          
          {/* Decision: Nivel de membresia */}
          <polygon points="450,405 580,470 450,535 320,470" fill="#fbbf24" stroke="#f59e0b" strokeWidth="2"/>
          <text x="450" y="460" fill="#1e293b" fontSize="11" fontWeight="bold" textAnchor="middle">Evaluar</text>
          <text x="450" y="478" fill="#1e293b" fontSize="11" fontWeight="bold" textAnchor="middle">puntos totales</text>
          
          {/* Rama Silver */}
          <line x1="320" y1="470" x2="100" y2="470" stroke="#475569" strokeWidth="2" markerEnd="url(#arrow3)"/>
          <text x="200" y="460" fill="#64748b" fontSize="9">15-49 pts</text>
          <rect x="30" y="490" width="140" height="70" rx="8" fill="#9ca3af"/>
          <text x="100" y="515" fill="white" fontSize="11" fontWeight="bold" textAnchor="middle">SILVER</text>
          <text x="100" y="532" fill="white" fontSize="9" textAnchor="middle">5% descuento</text>
          <text x="100" y="548" fill="white" fontSize="9" textAnchor="middle">Ofertas exclusivas</text>
          
          {/* Rama Gold */}
          <line x1="450" y1="535" x2="450" y2="560" stroke="#475569" strokeWidth="2" markerEnd="url(#arrow3)"/>
          <text x="465" y="550" fill="#64748b" fontSize="9">50-109 pts</text>
          <rect x="380" y="565" width="140" height="70" rx="8" fill="url(#gradGold)"/>
          <text x="450" y="590" fill="white" fontSize="11" fontWeight="bold" textAnchor="middle">GOLD</text>
          <text x="450" y="607" fill="white" fontSize="9" textAnchor="middle">10% descuento</text>
          <text x="450" y="623" fill="white" fontSize="9" textAnchor="middle">+ Upgrade gratis</text>
          
          {/* Rama Premium */}
          <line x1="580" y1="470" x2="800" y2="470" stroke="#475569" strokeWidth="2" markerEnd="url(#arrow3)"/>
          <text x="680" y="460" fill="#64748b" fontSize="9">110+ pts</text>
          <rect x="730" y="490" width="140" height="70" rx="8" fill="#E91E8C"/>
          <text x="800" y="515" fill="white" fontSize="11" fontWeight="bold" textAnchor="middle">PREMIUM</text>
          <text x="800" y="532" fill="white" fontSize="9" textAnchor="middle">15% descuento</text>
          <text x="800" y="548" fill="white" fontSize="9" textAnchor="middle">+ VIP + Priority</text>
          
          {/* Sin membresia */}
          <rect x="30" y="580" width="140" height="50" rx="8" fill="#e2e8f0" stroke="#94a3b8"/>
          <text x="100" y="605" fill="#64748b" fontSize="10" fontWeight="bold" textAnchor="middle">Sin membresia</text>
          <text x="100" y="620" fill="#94a3b8" fontSize="9" textAnchor="middle">0-14 puntos</text>
          
          {/* Unir todas las ramas */}
          <line x1="100" y1="560" x2="100" y2="680" stroke="#475569" strokeWidth="2"/>
          <line x1="450" y1="635" x2="450" y2="680" stroke="#475569" strokeWidth="2"/>
          <line x1="800" y1="560" x2="800" y2="680" stroke="#475569" strokeWidth="2"/>
          <line x1="100" y1="680" x2="800" y2="680" stroke="#475569" strokeWidth="2"/>
          <line x1="450" y1="680" x2="450" y2="710" stroke="#475569" strokeWidth="2" markerEnd="url(#arrow3)"/>
          
          {/* Paso 4: Actualizar perfil */}
          <rect x="300" y="715" width="300" height="50" rx="8" fill="#10b981"/>
          <text x="450" y="740" fill="white" fontSize="11" fontWeight="bold" textAnchor="middle">4. Actualizar perfil de usuario</text>
          <text x="450" y="755" fill="white" fontSize="9" textAnchor="middle">Guardar puntos y nivel en BD</text>
          <line x1="450" y1="765" x2="450" y2="795" stroke="#475569" strokeWidth="2" markerEnd="url(#arrow3)"/>
          
          {/* Decision: Canjear puntos */}
          <polygon points="450,800 550,850 450,900 350,850" fill="#fbbf24" stroke="#f59e0b" strokeWidth="2"/>
          <text x="450" y="845" fill="#1e293b" fontSize="10" fontWeight="bold" textAnchor="middle">Cliente quiere</text>
          <text x="450" y="860" fill="#1e293b" fontSize="10" fontWeight="bold" textAnchor="middle">canjear?</text>
          
          {/* Si canjea */}
          <line x1="550" y1="850" x2="700" y2="850" stroke="#475569" strokeWidth="2" markerEnd="url(#arrow3)"/>
          <text x="620" y="840" fill="#10b981" fontSize="10">Si (min 10 pts)</text>
          <rect x="700" y="820" width="170" height="60" rx="8" fill="#f59e0b"/>
          <text x="785" y="845" fill="white" fontSize="10" fontWeight="bold" textAnchor="middle">Canjear puntos</text>
          <text x="785" y="862" fill="white" fontSize="9" textAnchor="middle">1 punto = $100 MXN</text>
          <text x="785" y="875" fill="white" fontSize="8" textAnchor="middle">descuento en compra</text>
          <line x1="785" y1="880" x2="785" y2="930" stroke="#475569" strokeWidth="2"/>
          <line x1="785" y1="930" x2="450" y2="930" stroke="#475569" strokeWidth="2"/>
          
          {/* No canjea */}
          <line x1="450" y1="900" x2="450" y2="930" stroke="#475569" strokeWidth="2"/>
          <text x="465" y="920" fill="#ef4444" fontSize="10">No</text>
          
          <line x1="450" y1="930" x2="450" y2="960" stroke="#475569" strokeWidth="2" markerEnd="url(#arrow3)"/>
          
          {/* Paso 5: Enviar notificacion */}
          <rect x="300" y="965" width="300" height="50" rx="8" fill="#3b82f6"/>
          <text x="450" y="990" fill="white" fontSize="11" fontWeight="bold" textAnchor="middle">5. Enviar notificacion</text>
          <text x="450" y="1005" fill="white" fontSize="9" textAnchor="middle">Email con resumen de puntos</text>
          <line x1="450" y1="1015" x2="450" y2="1045" stroke="#475569" strokeWidth="2" markerEnd="url(#arrow3)"/>
          
          {/* FIN */}
          <ellipse cx="450" cy="1070" rx="60" ry="25" fill="#ef4444"/>
          <text x="450" y="1075" fill="white" fontSize="12" fontWeight="bold" textAnchor="middle">FIN</text>
        </svg>
      </div>
      
      {/* Tabla de niveles */}
      <Card>
        <CardHeader className="bg-gradient-to-r from-[#E91E8C] to-[#8E44AD] text-white">
          <CardTitle>Tabla de Niveles de Membresia</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <table className="w-full">
            <thead className="bg-slate-100">
              <tr>
                <th className="p-3 text-left">Nivel</th>
                <th className="p-3 text-left">Puntos Requeridos</th>
                <th className="p-3 text-left">Descuento</th>
                <th className="p-3 text-left">Beneficios</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b">
                <td className="p-3"><span className="px-2 py-1 bg-slate-200 rounded text-sm">Sin membresia</span></td>
                <td className="p-3">0 - 14 puntos</td>
                <td className="p-3">0%</td>
                <td className="p-3">Acumulacion de puntos</td>
              </tr>
              <tr className="border-b bg-slate-50">
                <td className="p-3"><span className="px-2 py-1 bg-gray-400 text-white rounded text-sm">Silver</span></td>
                <td className="p-3">15 - 49 puntos</td>
                <td className="p-3">5%</td>
                <td className="p-3">Ofertas exclusivas, acceso anticipado</td>
              </tr>
              <tr className="border-b">
                <td className="p-3"><span className="px-2 py-1 bg-yellow-500 text-white rounded text-sm">Gold</span></td>
                <td className="p-3">50 - 109 puntos</td>
                <td className="p-3">10%</td>
                <td className="p-3">Upgrade de habitacion gratis, soporte prioritario</td>
              </tr>
              <tr>
                <td className="p-3"><span className="px-2 py-1 bg-[#E91E8C] text-white rounded text-sm">Premium</span></td>
                <td className="p-3">110+ puntos</td>
                <td className="p-3">15%</td>
                <td className="p-3">VIP en aeropuertos, concierge 24/7, experiencias exclusivas</td>
              </tr>
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  )

  // ==================== DIAGRAMA DE CLASES: RESERVAS Y PAGOS ====================
  const ClasesReservas = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-center text-slate-800">Diagrama de Clases: Modulo de Reservas y Pagos</h2>
      
      <div className="bg-white rounded-xl shadow-lg p-6 overflow-x-auto">
        <svg viewBox="0 0 1000 800" className="min-w-[900px] w-full" xmlns="http://www.w3.org/2000/svg">
          <rect width="1000" height="800" fill="#f8fafc" rx="8"/>
          
          {/* Clase Usuario */}
          <rect x="30" y="30" width="200" height="180" fill="white" stroke="#3b82f6" strokeWidth="2" rx="4"/>
          <rect x="30" y="30" width="200" height="30" fill="#3b82f6" rx="4"/>
          <text x="130" y="50" fill="white" fontSize="12" fontWeight="bold" textAnchor="middle">Usuario</text>
          <line x1="30" y1="60" x2="230" y2="60" stroke="#3b82f6"/>
          <text x="40" y="80" fill="#1e293b" fontSize="10">- id: UUID</text>
          <text x="40" y="95" fill="#1e293b" fontSize="10">- email: String</text>
          <text x="40" y="110" fill="#1e293b" fontSize="10">- nombre: String</text>
          <text x="40" y="125" fill="#1e293b" fontSize="10">- puntos: Integer</text>
          <text x="40" y="140" fill="#1e293b" fontSize="10">- membresia: Enum</text>
          <line x1="30" y1="150" x2="230" y2="150" stroke="#3b82f6"/>
          <text x="40" y="170" fill="#1e293b" fontSize="10">+ getDescuento(): Float</text>
          <text x="40" y="185" fill="#1e293b" fontSize="10">+ acumularPuntos(monto)</text>
          <text x="40" y="200" fill="#1e293b" fontSize="10">+ canjearPuntos(cant)</text>
          
          {/* Clase Reserva */}
          <rect x="400" y="30" width="220" height="220" fill="white" stroke="#10b981" strokeWidth="2" rx="4"/>
          <rect x="400" y="30" width="220" height="30" fill="#10b981" rx="4"/>
          <text x="510" y="50" fill="white" fontSize="12" fontWeight="bold" textAnchor="middle">Reserva</text>
          <line x1="400" y1="60" x2="620" y2="60" stroke="#10b981"/>
          <text x="410" y="80" fill="#1e293b" fontSize="10">- id: UUID</text>
          <text x="410" y="95" fill="#1e293b" fontSize="10">- usuario_id: UUID (FK)</text>
          <text x="410" y="110" fill="#1e293b" fontSize="10">- tipo: Enum (destino/exp)</text>
          <text x="410" y="125" fill="#1e293b" fontSize="10">- item_id: UUID</text>
          <text x="410" y="140" fill="#1e293b" fontSize="10">- fecha_inicio: Date</text>
          <text x="410" y="155" fill="#1e293b" fontSize="10">- fecha_fin: Date</text>
          <text x="410" y="170" fill="#1e293b" fontSize="10">- personas: Integer</text>
          <text x="410" y="185" fill="#1e293b" fontSize="10">- total: Decimal</text>
          <text x="410" y="200" fill="#1e293b" fontSize="10">- estado: Enum</text>
          <line x1="400" y1="210" x2="620" y2="210" stroke="#10b981"/>
          <text x="410" y="230" fill="#1e293b" fontSize="10">+ calcularTotal(): Decimal</text>
          <text x="410" y="245" fill="#1e293b" fontSize="10">+ confirmar(): void</text>
          
          {/* Clase Pago */}
          <rect x="750" y="30" width="220" height="200" fill="white" stroke="#ef4444" strokeWidth="2" rx="4"/>
          <rect x="750" y="30" width="220" height="30" fill="#ef4444" rx="4"/>
          <text x="860" y="50" fill="white" fontSize="12" fontWeight="bold" textAnchor="middle">Pago</text>
          <line x1="750" y1="60" x2="970" y2="60" stroke="#ef4444"/>
          <text x="760" y="80" fill="#1e293b" fontSize="10">- id: UUID</text>
          <text x="760" y="95" fill="#1e293b" fontSize="10">- reserva_id: UUID (FK)</text>
          <text x="760" y="110" fill="#1e293b" fontSize="10">- monto: Decimal</text>
          <text x="760" y="125" fill="#1e293b" fontSize="10">- metodo: Enum</text>
          <text x="760" y="140" fill="#1e293b" fontSize="10">- estado: Enum</text>
          <text x="760" y="155" fill="#1e293b" fontSize="10">- transaccion_id: String</text>
          <text x="760" y="170" fill="#1e293b" fontSize="10">- fecha: DateTime</text>
          <line x1="750" y1="185" x2="970" y2="185" stroke="#ef4444"/>
          <text x="760" y="205" fill="#1e293b" fontSize="10">+ procesar(): Boolean</text>
          <text x="760" y="220" fill="#1e293b" fontSize="10">+ reembolsar(): Boolean</text>
          
          {/* Clase Carrito */}
          <rect x="30" y="280" width="200" height="160" fill="white" stroke="#f59e0b" strokeWidth="2" rx="4"/>
          <rect x="30" y="280" width="200" height="30" fill="#f59e0b" rx="4"/>
          <text x="130" y="300" fill="white" fontSize="12" fontWeight="bold" textAnchor="middle">Carrito</text>
          <line x1="30" y1="310" x2="230" y2="310" stroke="#f59e0b"/>
          <text x="40" y="330" fill="#1e293b" fontSize="10">- id: UUID</text>
          <text x="40" y="345" fill="#1e293b" fontSize="10">- usuario_id: UUID (FK)</text>
          <text x="40" y="360" fill="#1e293b" fontSize="10">- items: CarritoItem[]</text>
          <text x="40" y="375" fill="#1e293b" fontSize="10">- cupon_id: UUID</text>
          <line x1="30" y1="390" x2="230" y2="390" stroke="#f59e0b"/>
          <text x="40" y="410" fill="#1e293b" fontSize="10">+ agregarItem(item): void</text>
          <text x="40" y="425" fill="#1e293b" fontSize="10">+ calcularTotal(): Decimal</text>
          
          {/* Clase CarritoItem */}
          <rect x="30" y="480" width="200" height="140" fill="white" stroke="#8E44AD" strokeWidth="2" rx="4"/>
          <rect x="30" y="480" width="200" height="30" fill="#8E44AD" rx="4"/>
          <text x="130" y="500" fill="white" fontSize="12" fontWeight="bold" textAnchor="middle">CarritoItem</text>
          <line x1="30" y1="510" x2="230" y2="510" stroke="#8E44AD"/>
          <text x="40" y="530" fill="#1e293b" fontSize="10">- id: UUID</text>
          <text x="40" y="545" fill="#1e293b" fontSize="10">- carrito_id: UUID (FK)</text>
          <text x="40" y="560" fill="#1e293b" fontSize="10">- tipo: Enum</text>
          <text x="40" y="575" fill="#1e293b" fontSize="10">- item_id: UUID</text>
          <text x="40" y="590" fill="#1e293b" fontSize="10">- cantidad: Integer</text>
          <text x="40" y="605" fill="#1e293b" fontSize="10">- precio: Decimal</text>
          
          {/* Clase Cupon */}
          <rect x="280" y="350" width="200" height="160" fill="white" stroke="#E91E8C" strokeWidth="2" rx="4"/>
          <rect x="280" y="350" width="200" height="30" fill="#E91E8C" rx="4"/>
          <text x="380" y="370" fill="white" fontSize="12" fontWeight="bold" textAnchor="middle">Cupon</text>
          <line x1="280" y1="380" x2="480" y2="380" stroke="#E91E8C"/>
          <text x="290" y="400" fill="#1e293b" fontSize="10">- id: UUID</text>
          <text x="290" y="415" fill="#1e293b" fontSize="10">- codigo: String</text>
          <text x="290" y="430" fill="#1e293b" fontSize="10">- descuento: Float</text>
          <text x="290" y="445" fill="#1e293b" fontSize="10">- tipo: Enum (%/fijo)</text>
          <text x="290" y="460" fill="#1e293b" fontSize="10">- fecha_expira: Date</text>
          <text x="290" y="475" fill="#1e293b" fontSize="10">- usos_max: Integer</text>
          <line x1="280" y1="485" x2="480" y2="485" stroke="#E91E8C"/>
          <text x="290" y="505" fill="#1e293b" fontSize="10">+ validar(): Boolean</text>
          
          {/* Clase Destino */}
          <rect x="550" y="350" width="200" height="160" fill="white" stroke="#00BCD4" strokeWidth="2" rx="4"/>
          <rect x="550" y="350" width="200" height="30" fill="#00BCD4" rx="4"/>
          <text x="650" y="370" fill="white" fontSize="12" fontWeight="bold" textAnchor="middle">Destino</text>
          <line x1="550" y1="380" x2="750" y2="380" stroke="#00BCD4"/>
          <text x="560" y="400" fill="#1e293b" fontSize="10">- id: UUID</text>
          <text x="560" y="415" fill="#1e293b" fontSize="10">- nombre: String</text>
          <text x="560" y="430" fill="#1e293b" fontSize="10">- pais: String</text>
          <text x="560" y="445" fill="#1e293b" fontSize="10">- precio: Decimal</text>
          <text x="560" y="460" fill="#1e293b" fontSize="10">- imagen: String</text>
          <text x="560" y="475" fill="#1e293b" fontSize="10">- calificacion: Float</text>
          <line x1="550" y1="485" x2="750" y2="485" stroke="#00BCD4"/>
          <text x="560" y="505" fill="#1e293b" fontSize="10">+ getDisponibilidad(): Bool</text>
          
          {/* Clase Experiencia */}
          <rect x="780" y="350" width="200" height="160" fill="white" stroke="#22c55e" strokeWidth="2" rx="4"/>
          <rect x="780" y="350" width="200" height="30" fill="#22c55e" rx="4"/>
          <text x="880" y="370" fill="white" fontSize="12" fontWeight="bold" textAnchor="middle">Experiencia</text>
          <line x1="780" y1="380" x2="980" y2="380" stroke="#22c55e"/>
          <text x="790" y="400" fill="#1e293b" fontSize="10">- id: UUID</text>
          <text x="790" y="415" fill="#1e293b" fontSize="10">- nombre: String</text>
          <text x="790" y="430" fill="#1e293b" fontSize="10">- categoria: Enum</text>
          <text x="790" y="445" fill="#1e293b" fontSize="10">- precio: Decimal</text>
          <text x="790" y="460" fill="#1e293b" fontSize="10">- duracion: String</text>
          <text x="790" y="475" fill="#1e293b" fontSize="10">- ubicacion: String</text>
          <line x1="780" y1="485" x2="980" y2="485" stroke="#22c55e"/>
          <text x="790" y="505" fill="#1e293b" fontSize="10">+ getDisponibilidad(): Bool</text>
          
          {/* Relaciones */}
          {/* Usuario - Carrito (1:1) */}
          <line x1="130" y1="210" x2="130" y2="280" stroke="#475569" strokeWidth="1.5"/>
          <text x="140" y="245" fill="#64748b" fontSize="9">1:1</text>
          
          {/* Usuario - Reserva (1:N) */}
          <line x1="230" y1="120" x2="400" y2="120" stroke="#475569" strokeWidth="1.5"/>
          <text x="310" y="110" fill="#64748b" fontSize="9">1:N</text>
          <polygon points="395,115 405,120 395,125" fill="#475569"/>
          
          {/* Reserva - Pago (1:1) */}
          <line x1="620" y1="120" x2="750" y2="120" stroke="#475569" strokeWidth="1.5"/>
          <text x="680" y="110" fill="#64748b" fontSize="9">1:1</text>
          
          {/* Carrito - CarritoItem (1:N) */}
          <line x1="130" y1="440" x2="130" y2="480" stroke="#475569" strokeWidth="1.5"/>
          <text x="140" y="460" fill="#64748b" fontSize="9">1:N</text>
          <polygon points="125,475 135,475 130,485" fill="#475569"/>
          
          {/* Carrito - Cupon (N:1) */}
          <line x1="230" y1="360" x2="280" y2="400" stroke="#475569" strokeWidth="1.5" strokeDasharray="5"/>
          <text x="250" y="370" fill="#64748b" fontSize="9">0:1</text>
          
          {/* Reserva - Destino/Experiencia */}
          <line x1="510" y1="250" x2="510" y2="320" stroke="#475569" strokeWidth="1.5" strokeDasharray="5"/>
          <line x1="510" y1="320" x2="650" y2="350" stroke="#475569" strokeWidth="1.5" strokeDasharray="5"/>
          <line x1="510" y1="320" x2="880" y2="350" stroke="#475569" strokeWidth="1.5" strokeDasharray="5"/>
          <text x="520" y="300" fill="#64748b" fontSize="9">N:1</text>
          
          {/* Leyenda */}
          <rect x="30" y="650" width="940" height="130" fill="#f1f5f9" rx="8"/>
          <text x="50" y="680" fill="#1e293b" fontSize="12" fontWeight="bold">Leyenda:</text>
          <line x1="50" y1="700" x2="100" y2="700" stroke="#475569" strokeWidth="2"/>
          <text x="110" y="705" fill="#64748b" fontSize="10">Asociacion</text>
          <line x1="200" y1="700" x2="250" y2="700" stroke="#475569" strokeWidth="2" strokeDasharray="5"/>
          <text x="260" y="705" fill="#64748b" fontSize="10">Asociacion opcional</text>
          <polygon points="390,695 400,700 390,705" fill="#475569"/>
          <text x="410" y="705" fill="#64748b" fontSize="10">Cardinalidad N</text>
          
          <text x="50" y="740" fill="#1e293b" fontSize="11" fontWeight="bold">Enums utilizados:</text>
          <text x="50" y="760" fill="#64748b" fontSize="10">EstadoReserva: PENDIENTE, CONFIRMADA, CANCELADA, COMPLETADA</text>
          <text x="50" y="775" fill="#64748b" fontSize="10">MetodoPago: TARJETA, PAYPAL, TRANSFERENCIA | EstadoPago: PENDIENTE, COMPLETADO, FALLIDO, REEMBOLSADO</text>
        </svg>
      </div>
    </div>
  )

  // ==================== DIAGRAMA DE CLASES: SOPORTE ====================
  const ClasesSoporte = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-center text-slate-800">Diagrama de Clases: Modulo de Soporte y Comunicacion</h2>
      
      <div className="bg-white rounded-xl shadow-lg p-6 overflow-x-auto">
        <svg viewBox="0 0 900 600" className="min-w-[800px] w-full" xmlns="http://www.w3.org/2000/svg">
          <rect width="900" height="600" fill="#f8fafc" rx="8"/>
          
          {/* Clase ChatRoom */}
          <rect x="350" y="30" width="200" height="160" fill="white" stroke="#3b82f6" strokeWidth="2" rx="4"/>
          <rect x="350" y="30" width="200" height="30" fill="#3b82f6" rx="4"/>
          <text x="450" y="50" fill="white" fontSize="12" fontWeight="bold" textAnchor="middle">ChatRoom</text>
          <line x1="350" y1="60" x2="550" y2="60" stroke="#3b82f6"/>
          <text x="360" y="80" fill="#1e293b" fontSize="10">- id: UUID</text>
          <text x="360" y="95" fill="#1e293b" fontSize="10">- cliente_id: UUID (FK)</text>
          <text x="360" y="110" fill="#1e293b" fontSize="10">- asesor_id: UUID (FK)</text>
          <text x="360" y="125" fill="#1e293b" fontSize="10">- estado: Enum</text>
          <text x="360" y="140" fill="#1e293b" fontSize="10">- creado_at: DateTime</text>
          <line x1="350" y1="155" x2="550" y2="155" stroke="#3b82f6"/>
          <text x="360" y="175" fill="#1e293b" fontSize="10">+ enviarMensaje(): void</text>
          
          {/* Clase Mensaje */}
          <rect x="350" y="250" width="200" height="160" fill="white" stroke="#10b981" strokeWidth="2" rx="4"/>
          <rect x="350" y="250" width="200" height="30" fill="#10b981" rx="4"/>
          <text x="450" y="270" fill="white" fontSize="12" fontWeight="bold" textAnchor="middle">Mensaje</text>
          <line x1="350" y1="280" x2="550" y2="280" stroke="#10b981"/>
          <text x="360" y="300" fill="#1e293b" fontSize="10">- id: UUID</text>
          <text x="360" y="315" fill="#1e293b" fontSize="10">- chat_id: UUID (FK)</text>
          <text x="360" y="330" fill="#1e293b" fontSize="10">- emisor_id: UUID (FK)</text>
          <text x="360" y="345" fill="#1e293b" fontSize="10">- contenido: Text</text>
          <text x="360" y="360" fill="#1e293b" fontSize="10">- enviado_at: DateTime</text>
          <text x="360" y="375" fill="#1e293b" fontSize="10">- leido: Boolean</text>
          <line x1="350" y1="390" x2="550" y2="390" stroke="#10b981"/>
          <text x="360" y="405" fill="#1e293b" fontSize="10">+ marcarLeido(): void</text>
          
          {/* Clase TicketSoporte */}
          <rect x="30" y="140" width="200" height="180" fill="white" stroke="#f59e0b" strokeWidth="2" rx="4"/>
          <rect x="30" y="140" width="200" height="30" fill="#f59e0b" rx="4"/>
          <text x="130" y="160" fill="white" fontSize="12" fontWeight="bold" textAnchor="middle">TicketSoporte</text>
          <line x1="30" y1="170" x2="230" y2="170" stroke="#f59e0b"/>
          <text x="40" y="190" fill="#1e293b" fontSize="10">- id: UUID</text>
          <text x="40" y="205" fill="#1e293b" fontSize="10">- cliente_id: UUID (FK)</text>
          <text x="40" y="220" fill="#1e293b" fontSize="10">- asunto: String</text>
          <text x="40" y="235" fill="#1e293b" fontSize="10">- descripcion: Text</text>
          <text x="40" y="250" fill="#1e293b" fontSize="10">- prioridad: Enum</text>
          <text x="40" y="265" fill="#1e293b" fontSize="10">- estado: Enum</text>
          <text x="40" y="280" fill="#1e293b" fontSize="10">- creado_at: DateTime</text>
          <line x1="30" y1="295" x2="230" y2="295" stroke="#f59e0b"/>
          <text x="40" y="315" fill="#1e293b" fontSize="10">+ asignarAsesor(): void</text>
          
          {/* Clase WebSocketConnection */}
          <rect x="670" y="30" width="200" height="160" fill="white" stroke="#ef4444" strokeWidth="2" rx="4"/>
          <rect x="670" y="30" width="200" height="30" fill="#ef4444" rx="4"/>
          <text x="770" y="50" fill="white" fontSize="12" fontWeight="bold" textAnchor="middle">WebSocketConn</text>
          <line x1="670" y1="60" x2="870" y2="60" stroke="#ef4444"/>
          <text x="680" y="80" fill="#1e293b" fontSize="10">- socket_id: String</text>
          <text x="680" y="95" fill="#1e293b" fontSize="10">- usuario_id: UUID</text>
          <text x="680" y="110" fill="#1e293b" fontSize="10">- chat_id: UUID</text>
          <text x="680" y="125" fill="#1e293b" fontSize="10">- conectado_at: DateTime</text>
          <text x="680" y="140" fill="#1e293b" fontSize="10">- latencia: Integer (ms)</text>
          <line x1="670" y1="155" x2="870" y2="155" stroke="#ef4444"/>
          <text x="680" y="175" fill="#1e293b" fontSize="10">+ broadcast(): void</text>
          
          {/* Clase Asesor (hereda Usuario) */}
          <rect x="670" y="250" width="200" height="140" fill="white" stroke="#8E44AD" strokeWidth="2" rx="4"/>
          <rect x="670" y="250" width="200" height="30" fill="#8E44AD" rx="4"/>
          <text x="770" y="270" fill="white" fontSize="12" fontWeight="bold" textAnchor="middle">Asesor</text>
          <line x1="670" y1="280" x2="870" y2="280" stroke="#8E44AD"/>
          <text x="680" y="300" fill="#1e293b" fontSize="10">- id: UUID</text>
          <text x="680" y="315" fill="#1e293b" fontSize="10">- especialidad: String</text>
          <text x="680" y="330" fill="#1e293b" fontSize="10">- chats_activos: Integer</text>
          <text x="680" y="345" fill="#1e293b" fontSize="10">- disponible: Boolean</text>
          <line x1="670" y1="360" x2="870" y2="360" stroke="#8E44AD"/>
          <text x="680" y="380" fill="#1e293b" fontSize="10">+ tomarChat(): void</text>
          
          {/* Relaciones */}
          {/* ChatRoom - Mensaje (1:N) */}
          <line x1="450" y1="190" x2="450" y2="250" stroke="#475569" strokeWidth="1.5"/>
          <text x="460" y="220" fill="#64748b" fontSize="9">1:N</text>
          <polygon points="445,245 455,245 450,255" fill="#475569"/>
          
          {/* ChatRoom - WebSocket (1:N) */}
          <line x1="550" y1="110" x2="670" y2="110" stroke="#475569" strokeWidth="1.5"/>
          <text x="600" y="100" fill="#64748b" fontSize="9">1:N</text>
          
          {/* ChatRoom - Asesor (N:1) */}
          <line x1="550" y1="150" x2="620" y2="150" stroke="#475569" strokeWidth="1.5"/>
          <line x1="620" y1="150" x2="620" y2="320" stroke="#475569" strokeWidth="1.5"/>
          <line x1="620" y1="320" x2="670" y2="320" stroke="#475569" strokeWidth="1.5"/>
          <text x="630" y="235" fill="#64748b" fontSize="9">N:1</text>
          
          {/* TicketSoporte - ChatRoom (1:1) */}
          <line x1="230" y1="230" x2="350" y2="110" stroke="#475569" strokeWidth="1.5" strokeDasharray="5"/>
          <text x="280" y="160" fill="#64748b" fontSize="9">0:1</text>
          
          {/* Metricas */}
          <rect x="30" y="420" width="840" height="80" fill="#fef3c7" stroke="#f59e0b" rx="8"/>
          <text x="50" y="445" fill="#1e293b" fontSize="12" fontWeight="bold">Metricas de Rendimiento WebSocket:</text>
          <text x="50" y="465" fill="#64748b" fontSize="10">Latencia maxima: 200ms | Protocolo: WSS (WebSocket Secure)</text>
          <text x="50" y="485" fill="#64748b" fontSize="10">Heartbeat: cada 30s | Reconexion automatica: 3 intentos | Compresion: permessage-deflate</text>
          
          {/* Leyenda */}
          <rect x="30" y="520" width="840" height="60" fill="#f1f5f9" rx="8"/>
          <text x="50" y="545" fill="#1e293b" fontSize="11" fontWeight="bold">Estados:</text>
          <text x="120" y="545" fill="#64748b" fontSize="10">ChatRoom: ACTIVO, CERRADO, EN_ESPERA</text>
          <text x="350" y="545" fill="#64748b" fontSize="10">Ticket: ABIERTO, EN_PROGRESO, RESUELTO, CERRADO</text>
          <text x="620" y="545" fill="#64748b" fontSize="10">Prioridad: BAJA, MEDIA, ALTA, URGENTE</text>
        </svg>
      </div>
    </div>
  )

  // ==================== DIAGRAMA DE SECUENCIA: COMPRA ====================
  const SecuenciaCompra = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-center text-slate-800">Diagrama de Secuencia: Proceso de Compra</h2>
      
      <div className="bg-white rounded-xl shadow-lg p-6 overflow-x-auto">
        <svg viewBox="0 0 1000 700" className="min-w-[900px] w-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <marker id="arrowSeq" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
              <polygon points="0 0, 10 3.5, 0 7" fill="#1e293b"/>
            </marker>
            <marker id="arrowSeqDash" markerWidth="10" markerHeight="7" refX="0" refY="3.5" orient="auto">
              <polygon points="10 0, 0 3.5, 10 7" fill="#10b981"/>
            </marker>
          </defs>
          
          <rect width="1000" height="700" fill="#f8fafc" rx="8"/>
          
          {/* Actores */}
          <rect x="50" y="20" width="80" height="40" fill="#3b82f6" rx="4"/>
          <text x="90" y="45" fill="white" fontSize="11" fontWeight="bold" textAnchor="middle">Cliente</text>
          
          <rect x="200" y="20" width="80" height="40" fill="#10b981" rx="4"/>
          <text x="240" y="45" fill="white" fontSize="11" fontWeight="bold" textAnchor="middle">Frontend</text>
          
          <rect x="350" y="20" width="80" height="40" fill="#8E44AD" rx="4"/>
          <text x="390" y="45" fill="white" fontSize="11" fontWeight="bold" textAnchor="middle">API</text>
          
          <rect x="500" y="20" width="80" height="40" fill="#f59e0b" rx="4"/>
          <text x="540" y="45" fill="white" fontSize="11" fontWeight="bold" textAnchor="middle">Carrito</text>
          
          <rect x="650" y="20" width="80" height="40" fill="#ef4444" rx="4"/>
          <text x="690" y="45" fill="white" fontSize="11" fontWeight="bold" textAnchor="middle">Pago</text>
          
          <rect x="800" y="20" width="80" height="40" fill="#00BCD4" rx="4"/>
          <text x="840" y="45" fill="white" fontSize="11" fontWeight="bold" textAnchor="middle">BD</text>
          
          {/* Lineas de vida */}
          <line x1="90" y1="60" x2="90" y2="650" stroke="#94a3b8" strokeWidth="1" strokeDasharray="5"/>
          <line x1="240" y1="60" x2="240" y2="650" stroke="#94a3b8" strokeWidth="1" strokeDasharray="5"/>
          <line x1="390" y1="60" x2="390" y2="650" stroke="#94a3b8" strokeWidth="1" strokeDasharray="5"/>
          <line x1="540" y1="60" x2="540" y2="650" stroke="#94a3b8" strokeWidth="1" strokeDasharray="5"/>
          <line x1="690" y1="60" x2="690" y2="650" stroke="#94a3b8" strokeWidth="1" strokeDasharray="5"/>
          <line x1="840" y1="60" x2="840" y2="650" stroke="#94a3b8" strokeWidth="1" strokeDasharray="5"/>
          
          {/* Mensaje 1: Agregar al carrito */}
          <line x1="90" y1="100" x2="240" y2="100" stroke="#1e293b" strokeWidth="1.5" markerEnd="url(#arrowSeq)"/>
          <text x="165" y="95" fill="#1e293b" fontSize="9" textAnchor="middle">1. agregarAlCarrito(item)</text>
          
          <line x1="240" y1="120" x2="390" y2="120" stroke="#1e293b" strokeWidth="1.5" markerEnd="url(#arrowSeq)"/>
          <text x="315" y="115" fill="#1e293b" fontSize="9" textAnchor="middle">2. POST /api/carrito</text>
          
          <line x1="390" y1="140" x2="540" y2="140" stroke="#1e293b" strokeWidth="1.5" markerEnd="url(#arrowSeq)"/>
          <text x="465" y="135" fill="#1e293b" fontSize="9" textAnchor="middle">3. agregarItem()</text>
          
          <line x1="540" y1="160" x2="840" y2="160" stroke="#1e293b" strokeWidth="1.5" markerEnd="url(#arrowSeq)"/>
          <text x="690" y="155" fill="#1e293b" fontSize="9" textAnchor="middle">4. INSERT carrito_items</text>
          
          {/* Respuesta */}
          <line x1="840" y1="180" x2="540" y2="180" stroke="#10b981" strokeWidth="1.5" strokeDasharray="3" markerEnd="url(#arrowSeqDash)"/>
          <text x="690" y="195" fill="#10b981" fontSize="9" textAnchor="middle">OK</text>
          
          <line x1="540" y1="200" x2="240" y2="200" stroke="#10b981" strokeWidth="1.5" strokeDasharray="3" markerEnd="url(#arrowSeqDash)"/>
          <text x="390" y="215" fill="#10b981" fontSize="9" textAnchor="middle">carritoActualizado</text>
          
          {/* Mensaje 5: Aplicar cupon */}
          <rect x="70" y="240" width="860" height="80" fill="#fef3c7" fillOpacity="0.5" stroke="#f59e0b" rx="4"/>
          <text x="80" y="255" fill="#f59e0b" fontSize="9" fontWeight="bold">opt [tiene cupon]</text>
          
          <line x1="90" y1="270" x2="240" y2="270" stroke="#1e293b" strokeWidth="1.5" markerEnd="url(#arrowSeq)"/>
          <text x="165" y="265" fill="#1e293b" fontSize="9" textAnchor="middle">5. aplicarCupon(codigo)</text>
          
          <line x1="240" y1="290" x2="390" y2="290" stroke="#1e293b" strokeWidth="1.5" markerEnd="url(#arrowSeq)"/>
          <text x="315" y="285" fill="#1e293b" fontSize="9" textAnchor="middle">6. validarCupon()</text>
          
          <line x1="390" y1="310" x2="240" y2="310" stroke="#10b981" strokeWidth="1.5" strokeDasharray="3" markerEnd="url(#arrowSeqDash)"/>
          <text x="315" y="325" fill="#10b981" fontSize="9" textAnchor="middle">descuento aplicado</text>
          
          {/* Mensaje 7: Procesar pago */}
          <line x1="90" y1="360" x2="240" y2="360" stroke="#1e293b" strokeWidth="1.5" markerEnd="url(#arrowSeq)"/>
          <text x="165" y="355" fill="#1e293b" fontSize="9" textAnchor="middle">7. procesarPago()</text>
          
          <line x1="240" y1="380" x2="390" y2="380" stroke="#1e293b" strokeWidth="1.5" markerEnd="url(#arrowSeq)"/>
          <text x="315" y="375" fill="#1e293b" fontSize="9" textAnchor="middle">8. POST /api/pago</text>
          
          <line x1="390" y1="400" x2="690" y2="400" stroke="#1e293b" strokeWidth="1.5" markerEnd="url(#arrowSeq)"/>
          <text x="540" y="395" fill="#1e293b" fontSize="9" textAnchor="middle">9. procesarTransaccion()</text>
          
          {/* Activacion Pago */}
          <rect x="685" y="400" width="10" height="80" fill="#ef4444"/>
          
          <line x1="690" y1="420" x2="840" y2="420" stroke="#1e293b" strokeWidth="1.5" markerEnd="url(#arrowSeq)"/>
          <text x="765" y="415" fill="#1e293b" fontSize="9" textAnchor="middle">10. INSERT pagos</text>
          
          <line x1="840" y1="440" x2="690" y2="440" stroke="#10b981" strokeWidth="1.5" strokeDasharray="3" markerEnd="url(#arrowSeqDash)"/>
          <text x="765" y="455" fill="#10b981" fontSize="9" textAnchor="middle">pago_id</text>
          
          <line x1="690" y1="480" x2="390" y2="480" stroke="#10b981" strokeWidth="1.5" strokeDasharray="3" markerEnd="url(#arrowSeqDash)"/>
          <text x="540" y="495" fill="#10b981" fontSize="9" textAnchor="middle">pagoCompletado</text>
          
          {/* Mensaje 11: Crear reserva */}
          <line x1="390" y1="520" x2="840" y2="520" stroke="#1e293b" strokeWidth="1.5" markerEnd="url(#arrowSeq)"/>
          <text x="615" y="515" fill="#1e293b" fontSize="9" textAnchor="middle">11. INSERT reservas</text>
          
          <line x1="840" y1="540" x2="390" y2="540" stroke="#10b981" strokeWidth="1.5" strokeDasharray="3" markerEnd="url(#arrowSeqDash)"/>
          <text x="615" y="555" fill="#10b981" fontSize="9" textAnchor="middle">reserva_id</text>
          
          {/* Mensaje 12: Acumular puntos */}
          <line x1="390" y1="570" x2="840" y2="570" stroke="#1e293b" strokeWidth="1.5" markerEnd="url(#arrowSeq)"/>
          <text x="615" y="565" fill="#1e293b" fontSize="9" textAnchor="middle">12. UPDATE usuarios SET puntos</text>
          
          {/* Respuesta final */}
          <line x1="390" y1="600" x2="240" y2="600" stroke="#10b981" strokeWidth="1.5" strokeDasharray="3" markerEnd="url(#arrowSeqDash)"/>
          <text x="315" y="615" fill="#10b981" fontSize="9" textAnchor="middle">reservaConfirmada</text>
          
          <line x1="240" y1="630" x2="90" y2="630" stroke="#10b981" strokeWidth="1.5" strokeDasharray="3" markerEnd="url(#arrowSeqDash)"/>
          <text x="165" y="645" fill="#10b981" fontSize="9" textAnchor="middle">mostrarConfirmacion</text>
        </svg>
      </div>
    </div>
  )

  // ==================== DIAGRAMA DE SECUENCIA: VISA ====================
  const SecuenciaVisa = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-center text-slate-800">Diagrama de Secuencia: Tramite de Visa</h2>
      
      <div className="bg-white rounded-xl shadow-lg p-6 overflow-x-auto">
        <svg viewBox="0 0 1000 650" className="min-w-[900px] w-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <marker id="arrowVisa" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
              <polygon points="0 0, 10 3.5, 0 7" fill="#1e293b"/>
            </marker>
            <marker id="arrowVisaBack" markerWidth="10" markerHeight="7" refX="0" refY="3.5" orient="auto">
              <polygon points="10 0, 0 3.5, 10 7" fill="#10b981"/>
            </marker>
          </defs>
          
          <rect width="1000" height="650" fill="#f8fafc" rx="8"/>
          
          {/* Actores */}
          <rect x="50" y="20" width="80" height="40" fill="#3b82f6" rx="4"/>
          <text x="90" y="45" fill="white" fontSize="11" fontWeight="bold" textAnchor="middle">Cliente</text>
          
          <rect x="200" y="20" width="80" height="40" fill="#10b981" rx="4"/>
          <text x="240" y="45" fill="white" fontSize="11" fontWeight="bold" textAnchor="middle">Sistema</text>
          
          <rect x="350" y="20" width="80" height="40" fill="#ef4444" rx="4"/>
          <text x="390" y="45" fill="white" fontSize="11" fontWeight="bold" textAnchor="middle">Cifrado</text>
          
          <rect x="500" y="20" width="80" height="40" fill="#8E44AD" rx="4"/>
          <text x="540" y="45" fill="white" fontSize="11" fontWeight="bold" textAnchor="middle">Asesor</text>
          
          <rect x="650" y="20" width="100" height="40" fill="#f59e0b" rx="4"/>
          <text x="700" y="45" fill="white" fontSize="11" fontWeight="bold" textAnchor="middle">Notificacion</text>
          
          <rect x="820" y="20" width="80" height="40" fill="#00BCD4" rx="4"/>
          <text x="860" y="45" fill="white" fontSize="11" fontWeight="bold" textAnchor="middle">BD</text>
          
          {/* Lineas de vida */}
          <line x1="90" y1="60" x2="90" y2="620" stroke="#94a3b8" strokeWidth="1" strokeDasharray="5"/>
          <line x1="240" y1="60" x2="240" y2="620" stroke="#94a3b8" strokeWidth="1" strokeDasharray="5"/>
          <line x1="390" y1="60" x2="390" y2="620" stroke="#94a3b8" strokeWidth="1" strokeDasharray="5"/>
          <line x1="540" y1="60" x2="540" y2="620" stroke="#94a3b8" strokeWidth="1" strokeDasharray="5"/>
          <line x1="700" y1="60" x2="700" y2="620" stroke="#94a3b8" strokeWidth="1" strokeDasharray="5"/>
          <line x1="860" y1="60" x2="860" y2="620" stroke="#94a3b8" strokeWidth="1" strokeDasharray="5"/>
          
          {/* 1. Seleccionar visa */}
          <line x1="90" y1="100" x2="240" y2="100" stroke="#1e293b" strokeWidth="1.5" markerEnd="url(#arrowVisa)"/>
          <text x="165" y="95" fill="#1e293b" fontSize="9" textAnchor="middle">1. seleccionarVisa(tipo)</text>
          
          {/* 2. Llenar formulario */}
          <line x1="90" y1="130" x2="240" y2="130" stroke="#1e293b" strokeWidth="1.5" markerEnd="url(#arrowVisa)"/>
          <text x="165" y="125" fill="#1e293b" fontSize="9" textAnchor="middle">2. enviarFormulario(datos)</text>
          
          {/* 3. Subir documentos */}
          <line x1="90" y1="170" x2="240" y2="170" stroke="#1e293b" strokeWidth="1.5" markerEnd="url(#arrowVisa)"/>
          <text x="165" y="165" fill="#1e293b" fontSize="9" textAnchor="middle">3. subirDocumentos(archivos)</text>
          
          {/* Nota de validacion */}
          <rect x="250" y="180" width="120" height="30" fill="#fef3c7" stroke="#f59e0b" rx="4"/>
          <text x="310" y="195" fill="#1e293b" fontSize="8" textAnchor="middle">Validar: max 5MB</text>
          <text x="310" y="205" fill="#1e293b" fontSize="8" textAnchor="middle">PDF, JPG, PNG</text>
          
          {/* 4. Cifrar documentos */}
          <line x1="240" y1="230" x2="390" y2="230" stroke="#1e293b" strokeWidth="1.5" markerEnd="url(#arrowVisa)"/>
          <text x="315" y="225" fill="#1e293b" fontSize="9" textAnchor="middle">4. cifrarAES256(docs)</text>
          
          {/* Activacion cifrado */}
          <rect x="385" y="230" width="10" height="50" fill="#ef4444"/>
          
          <line x1="390" y1="280" x2="240" y2="280" stroke="#10b981" strokeWidth="1.5" strokeDasharray="3" markerEnd="url(#arrowVisaBack)"/>
          <text x="315" y="295" fill="#10b981" fontSize="9" textAnchor="middle">docsCifrados</text>
          
          {/* 5. Guardar en BD */}
          <line x1="240" y1="320" x2="860" y2="320" stroke="#1e293b" strokeWidth="1.5" markerEnd="url(#arrowVisa)"/>
          <text x="550" y="315" fill="#1e293b" fontSize="9" textAnchor="middle">5. INSERT tramites_visa, documentos_cifrados</text>
          
          <line x1="860" y1="340" x2="240" y2="340" stroke="#10b981" strokeWidth="1.5" strokeDasharray="3" markerEnd="url(#arrowVisaBack)"/>
          <text x="550" y="355" fill="#10b981" fontSize="9" textAnchor="middle">tramite_id</text>
          
          {/* 6. Asignar asesor (RBAC) */}
          <line x1="240" y1="380" x2="540" y2="380" stroke="#1e293b" strokeWidth="1.5" markerEnd="url(#arrowVisa)"/>
          <text x="390" y="375" fill="#1e293b" fontSize="9" textAnchor="middle">6. asignarAsesor(RBAC)</text>
          
          {/* Nota RBAC */}
          <rect x="550" y="365" width="130" height="30" fill="#ddd6fe" stroke="#8E44AD" rx="4"/>
          <text x="615" y="380" fill="#1e293b" fontSize="8" textAnchor="middle">Solo asesor asignado</text>
          <text x="615" y="390" fill="#1e293b" fontSize="8" textAnchor="middle">puede ver documentos</text>
          
          {/* 7. Notificar asesor */}
          <line x1="540" y1="420" x2="700" y2="420" stroke="#1e293b" strokeWidth="1.5" markerEnd="url(#arrowVisa)"/>
          <text x="620" y="415" fill="#1e293b" fontSize="9" textAnchor="middle">7. notificar(email)</text>
          
          {/* 8. Revisar documentos */}
          <line x1="540" y1="460" x2="860" y2="460" stroke="#1e293b" strokeWidth="1.5" markerEnd="url(#arrowVisa)"/>
          <text x="700" y="455" fill="#1e293b" fontSize="9" textAnchor="middle">8. SELECT documentos WHERE asesor_id</text>
          
          <line x1="860" y1="480" x2="540" y2="480" stroke="#10b981" strokeWidth="1.5" strokeDasharray="3" markerEnd="url(#arrowVisaBack)"/>
          <text x="700" y="495" fill="#10b981" fontSize="9" textAnchor="middle">documentos descifrados</text>
          
          {/* 9. Aprobar/Rechazar */}
          <rect x="70" y="510" width="780" height="60" fill="#dcfce7" fillOpacity="0.5" stroke="#10b981" rx="4"/>
          <text x="80" y="525" fill="#10b981" fontSize="9" fontWeight="bold">alt [aprobado]</text>
          
          <line x1="540" y1="540" x2="240" y2="540" stroke="#10b981" strokeWidth="1.5" strokeDasharray="3" markerEnd="url(#arrowVisaBack)"/>
          <text x="390" y="535" fill="#10b981" fontSize="9" textAnchor="middle">9. aprobarTramite()</text>
          
          <line x1="240" y1="560" x2="700" y2="560" stroke="#1e293b" strokeWidth="1.5" markerEnd="url(#arrowVisa)"/>
          <text x="470" y="555" fill="#1e293b" fontSize="9" textAnchor="middle">10. notificarCliente(aprobado)</text>
          
          {/* Respuesta al cliente */}
          <line x1="240" y1="590" x2="90" y2="590" stroke="#10b981" strokeWidth="1.5" strokeDasharray="3" markerEnd="url(#arrowVisaBack)"/>
          <text x="165" y="605" fill="#10b981" fontSize="9" textAnchor="middle">citaAgendada</text>
        </svg>
      </div>
    </div>
  )

  // ==================== PANEL ADMIN ====================
  const AdminPanel = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-center text-slate-800">Diagrama: Panel de Administrador</h2>
      
      <div className="bg-white rounded-xl shadow-lg p-6 overflow-x-auto">
        <svg viewBox="0 0 900 700" className="min-w-[800px] w-full" xmlns="http://www.w3.org/2000/svg">
          <rect width="900" height="700" fill="#f8fafc" rx="8"/>
          
          {/* Admin central */}
          <circle cx="450" cy="100" r="50" fill="#1e293b"/>
          <text x="450" y="95" fill="white" fontSize="11" fontWeight="bold" textAnchor="middle">ADMIN</text>
          <text x="450" y="110" fill="#94a3b8" fontSize="9" textAnchor="middle">Panel</text>
          
          {/* Modulos */}
          {/* Dashboard */}
          <rect x="50" y="180" width="140" height="80" fill="#E91E8C" rx="8"/>
          <text x="120" y="215" fill="white" fontSize="11" fontWeight="bold" textAnchor="middle">Dashboard</text>
          <text x="120" y="235" fill="white" fontSize="9" textAnchor="middle">KPIs, Graficas</text>
          <text x="120" y="250" fill="white" fontSize="8" textAnchor="middle">Ventas en tiempo real</text>
          <line x1="120" y1="180" x2="400" y2="120" stroke="#475569" strokeWidth="1.5"/>
          
          {/* Destinos */}
          <rect x="220" y="180" width="140" height="80" fill="#00BCD4" rx="8"/>
          <text x="290" y="215" fill="white" fontSize="11" fontWeight="bold" textAnchor="middle">Destinos</text>
          <text x="290" y="235" fill="white" fontSize="9" textAnchor="middle">CRUD 15+ destinos</text>
          <text x="290" y="250" fill="white" fontSize="8" textAnchor="middle">Precios, imagenes</text>
          <line x1="290" y1="180" x2="430" y2="130" stroke="#475569" strokeWidth="1.5"/>
          
          {/* Experiencias */}
          <rect x="390" y="180" width="140" height="80" fill="#8E44AD" rx="8"/>
          <text x="460" y="215" fill="white" fontSize="11" fontWeight="bold" textAnchor="middle">Experiencias</text>
          <text x="460" y="235" fill="white" fontSize="9" textAnchor="middle">CRUD 9+ exp</text>
          <text x="460" y="250" fill="white" fontSize="8" textAnchor="middle">Categorias, duracion</text>
          <line x1="460" y1="180" x2="460" y2="150" stroke="#475569" strokeWidth="1.5"/>
          
          {/* Reservas */}
          <rect x="560" y="180" width="140" height="80" fill="#f59e0b" rx="8"/>
          <text x="630" y="215" fill="white" fontSize="11" fontWeight="bold" textAnchor="middle">Reservas</text>
          <text x="630" y="235" fill="white" fontSize="9" textAnchor="middle">Gestionar estados</text>
          <text x="630" y="250" fill="white" fontSize="8" textAnchor="middle">Confirmar, cancelar</text>
          <line x1="630" y1="180" x2="490" y2="130" stroke="#475569" strokeWidth="1.5"/>
          
          {/* Usuarios */}
          <rect x="730" y="180" width="140" height="80" fill="#3b82f6" rx="8"/>
          <text x="800" y="215" fill="white" fontSize="11" fontWeight="bold" textAnchor="middle">Usuarios</text>
          <text x="800" y="235" fill="white" fontSize="9" textAnchor="middle">Clientes, membresias</text>
          <text x="800" y="250" fill="white" fontSize="8" textAnchor="middle">Puntos, historial</text>
          <line x1="800" y1="180" x2="500" y2="120" stroke="#475569" strokeWidth="1.5"/>
          
          {/* Segunda fila */}
          {/* Publicidad */}
          <rect x="50" y="320" width="140" height="80" fill="#22c55e" rx="8"/>
          <text x="120" y="355" fill="white" fontSize="11" fontWeight="bold" textAnchor="middle">Publicidad</text>
          <text x="120" y="375" fill="white" fontSize="9" textAnchor="middle">Campanas, anuncios</text>
          <text x="120" y="390" fill="white" fontSize="8" textAnchor="middle">Presupuestos</text>
          
          {/* Precios */}
          <rect x="220" y="320" width="140" height="80" fill="#ef4444" rx="8"/>
          <text x="290" y="355" fill="white" fontSize="11" fontWeight="bold" textAnchor="middle">Precios</text>
          <text x="290" y="375" fill="white" fontSize="9" textAnchor="middle">Tarifas, temporadas</text>
          <text x="290" y="390" fill="white" fontSize="8" textAnchor="middle">Margenes</text>
          
          {/* Ofertas */}
          <rect x="390" y="320" width="140" height="80" fill="#ec4899" rx="8"/>
          <text x="460" y="355" fill="white" fontSize="11" fontWeight="bold" textAnchor="middle">Ofertas</text>
          <text x="460" y="375" fill="white" fontSize="9" textAnchor="middle">Cupones descuento</text>
          <text x="460" y="390" fill="white" fontSize="8" textAnchor="middle">MUNDOTRAVEL20</text>
          
          {/* Pagos */}
          <rect x="560" y="320" width="140" height="80" fill="#6366f1" rx="8"/>
          <text x="630" y="355" fill="white" fontSize="11" fontWeight="bold" textAnchor="middle">Pagos</text>
          <text x="630" y="375" fill="white" fontSize="9" textAnchor="middle">Transacciones</text>
          <text x="630" y="390" fill="white" fontSize="8" textAnchor="middle">Reembolsos</text>
          
          {/* Reportes */}
          <rect x="730" y="320" width="140" height="80" fill="#0ea5e9" rx="8"/>
          <text x="800" y="355" fill="white" fontSize="11" fontWeight="bold" textAnchor="middle">Reportes</text>
          <text x="800" y="375" fill="white" fontSize="9" textAnchor="middle">BI Dashboard</text>
          <text x="800" y="390" fill="white" fontSize="8" textAnchor="middle">Exportar datos</text>
          
          {/* Lineas segunda fila */}
          <line x1="120" y1="320" x2="400" y2="150" stroke="#475569" strokeWidth="1" strokeDasharray="3"/>
          <line x1="290" y1="320" x2="420" y2="150" stroke="#475569" strokeWidth="1" strokeDasharray="3"/>
          <line x1="460" y1="320" x2="450" y2="150" stroke="#475569" strokeWidth="1" strokeDasharray="3"/>
          <line x1="630" y1="320" x2="480" y2="150" stroke="#475569" strokeWidth="1" strokeDasharray="3"/>
          <line x1="800" y1="320" x2="500" y2="150" stroke="#475569" strokeWidth="1" strokeDasharray="3"/>
          
          {/* Funcionalidades adicionales */}
          <rect x="50" y="450" width="400" height="220" fill="#f1f5f9" stroke="#e2e8f0" rx="8"/>
          <text x="70" y="475" fill="#1e293b" fontSize="12" fontWeight="bold">Funcionalidades del Admin:</text>
          <text x="70" y="500" fill="#64748b" fontSize="10">- Ver metricas en tiempo real (ventas, reservas, usuarios)</text>
          <text x="70" y="520" fill="#64748b" fontSize="10">- CRUD completo de destinos y experiencias</text>
          <text x="70" y="540" fill="#64748b" fontSize="10">- Gestionar estados de reservas</text>
          <text x="70" y="560" fill="#64748b" fontSize="10">- Ver y editar perfiles de usuarios</text>
          <text x="70" y="580" fill="#64748b" fontSize="10">- Crear y gestionar campanas publicitarias</text>
          <text x="70" y="600" fill="#64748b" fontSize="10">- Ajustar precios y crear cupones</text>
          <text x="70" y="620" fill="#64748b" fontSize="10">- Ver historial de pagos y procesar reembolsos</text>
          <text x="70" y="640" fill="#64748b" fontSize="10">- Generar reportes de BI y exportar datos</text>
          
          {/* Permisos RBAC */}
          <rect x="480" y="450" width="390" height="220" fill="#fef3c7" stroke="#f59e0b" rx="8"/>
          <text x="500" y="475" fill="#1e293b" fontSize="12" fontWeight="bold">Control de Acceso (RBAC):</text>
          <text x="500" y="500" fill="#64748b" fontSize="10">Rol ADMIN:</text>
          <text x="520" y="520" fill="#64748b" fontSize="10">- Acceso total a todos los modulos</text>
          <text x="520" y="540" fill="#64748b" fontSize="10">- Crear/editar/eliminar cualquier registro</text>
          <text x="520" y="560" fill="#64748b" fontSize="10">- Ver documentos sensibles de visas</text>
          <text x="500" y="590" fill="#64748b" fontSize="10">Rol ASESOR:</text>
          <text x="520" y="610" fill="#64748b" fontSize="10">- Solo ve tramites asignados</text>
          <text x="520" y="630" fill="#64748b" fontSize="10">- No puede modificar precios ni ofertas</text>
          <text x="500" y="660" fill="#64748b" fontSize="10">Rol CLIENTE: Solo acceso a su perfil y reservas</text>
        </svg>
      </div>
    </div>
  )

  // ==================== ARCHIVOS DEL PROYECTO ====================
  const ArchivosProyecto = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-center text-slate-800">Archivos Principales del Proyecto</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Frontend */}
        <Card>
          <CardHeader className="bg-gradient-to-r from-[#E91E8C] to-[#8E44AD] text-white">
            <CardTitle className="flex items-center gap-2">
              <Globe className="w-5 h-5" />
              Frontend (Next.js + React)
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4 font-mono text-sm">
            <div className="space-y-2">
              <div className="font-bold text-slate-700">Paginas principales:</div>
              <ul className="space-y-1 text-slate-600">
                <li>app/page.tsx - Pagina de inicio/bienvenida</li>
                <li>app/mundo-travel/page.tsx - App principal completa</li>
                <li>app/diagramas/page.tsx - Diagramas UML</li>
                <li>app/diagramas-completos/page.tsx - Diagramas adicionales</li>
                <li>app/procesos/page.tsx - Mapas de procesos</li>
                <li>app/requerimientos/page.tsx - Requerimientos</li>
                <li>app/mapas/page.tsx - Mapas de navegacion</li>
                <li>app/layout.tsx - Layout principal</li>
                <li>app/globals.css - Estilos globales</li>
              </ul>
              <div className="font-bold text-slate-700 mt-4">Componentes:</div>
              <ul className="space-y-1 text-slate-600">
                <li>components/navigation-map.tsx - Mapas de navegacion</li>
                <li>components/business-process-map.tsx - Procesos de negocio</li>
                <li>components/ui/*.tsx - 40+ componentes shadcn/ui</li>
              </ul>
            </div>
          </CardContent>
        </Card>
        
        {/* Backend/API */}
        <Card>
          <CardHeader className="bg-gradient-to-r from-[#3b82f6] to-[#00BCD4] text-white">
            <CardTitle className="flex items-center gap-2">
              <Database className="w-5 h-5" />
              Backend / API (Next.js API Routes)
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4 font-mono text-sm">
            <div className="space-y-2">
              <div className="font-bold text-slate-700">API Routes (por implementar):</div>
              <ul className="space-y-1 text-slate-600">
                <li>app/api/auth/login/route.ts - Login con MFA</li>
                <li>app/api/auth/register/route.ts - Registro</li>
                <li>app/api/auth/mfa/route.ts - Verificacion MFA</li>
                <li>app/api/destinos/route.ts - CRUD destinos</li>
                <li>app/api/experiencias/route.ts - CRUD experiencias</li>
                <li>app/api/reservas/route.ts - Gestion reservas</li>
                <li>app/api/carrito/route.ts - Carrito de compras</li>
                <li>app/api/pagos/route.ts - Procesamiento pagos</li>
                <li>app/api/visas/route.ts - Tramites de visa</li>
                <li>app/api/documentos/route.ts - Upload cifrado</li>
                <li>app/api/chat/route.ts - WebSocket chat</li>
                <li>app/api/ia/recomendaciones/route.ts - IA</li>
                <li>app/api/reportes/route.ts - BI Dashboard</li>
              </ul>
            </div>
          </CardContent>
        </Card>
        
        {/* Base de datos */}
        <Card>
          <CardHeader className="bg-gradient-to-r from-[#10b981] to-[#22c55e] text-white">
            <CardTitle className="flex items-center gap-2">
              <Database className="w-5 h-5" />
              Base de Datos (Supabase/PostgreSQL)
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4 font-mono text-sm">
            <div className="space-y-2">
              <div className="font-bold text-slate-700">Scripts SQL:</div>
              <ul className="space-y-1 text-slate-600">
                <li>scripts/001_usuarios.sql - Tabla usuarios + auth</li>
                <li>scripts/002_destinos.sql - Catalogo destinos</li>
                <li>scripts/003_experiencias.sql - Experiencias</li>
                <li>scripts/004_reservas.sql - Reservas</li>
                <li>scripts/005_carrito.sql - Carrito items</li>
                <li>scripts/006_pagos.sql - Transacciones</li>
                <li>scripts/007_cupones.sql - Codigos descuento</li>
                <li>scripts/008_visas.sql - Tramites visa</li>
                <li>scripts/009_documentos.sql - Docs cifrados</li>
                <li>scripts/010_chat.sql - Mensajes soporte</li>
                <li>scripts/011_tickets.sql - Tickets soporte</li>
                <li>scripts/012_mfa.sql - Tokens MFA</li>
                <li>scripts/013_sesiones.sql - Sesiones activas</li>
                <li>scripts/014_auditoria.sql - Logs auditoria</li>
              </ul>
            </div>
          </CardContent>
        </Card>
        
        {/* Librerias/Utilidades */}
        <Card>
          <CardHeader className="bg-gradient-to-r from-[#f59e0b] to-[#ef4444] text-white">
            <CardTitle className="flex items-center gap-2">
              <Settings className="w-5 h-5" />
              Librerias y Utilidades
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4 font-mono text-sm">
            <div className="space-y-2">
              <div className="font-bold text-slate-700">Utilidades (por implementar):</div>
              <ul className="space-y-1 text-slate-600">
                <li>lib/supabase/client.ts - Cliente Supabase</li>
                <li>lib/supabase/server.ts - Server client</li>
                <li>lib/auth/bcrypt.ts - Hash passwords</li>
                <li>lib/auth/mfa.ts - TOTP generator</li>
                <li>lib/auth/rbac.ts - Control acceso</li>
                <li>lib/crypto/aes256.ts - Cifrado docs</li>
                <li>lib/websocket/chat.ts - WebSocket</li>
                <li>lib/ia/recomendador.ts - Logica difusa</li>
                <li>lib/pagos/stripe.ts - Integracion Stripe</li>
                <li>lib/email/notificaciones.ts - Emails</li>
                <li>lib/utils.ts - Utilidades generales</li>
              </ul>
              <div className="font-bold text-slate-700 mt-4">Hooks:</div>
              <ul className="space-y-1 text-slate-600">
                <li>hooks/use-auth.ts - Hook autenticacion</li>
                <li>hooks/use-carrito.ts - Hook carrito</li>
                <li>hooks/use-chat.ts - Hook WebSocket</li>
                <li>hooks/use-toast.ts - Notificaciones</li>
              </ul>
            </div>
          </CardContent>
        </Card>
        
        {/* Documentacion */}
        <Card>
          <CardHeader className="bg-gradient-to-r from-[#8E44AD] to-[#6366f1] text-white">
            <CardTitle className="flex items-center gap-2">
              <FileText className="w-5 h-5" />
              Documentacion
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4 font-mono text-sm">
            <div className="space-y-2">
              <div className="font-bold text-slate-700">Archivos de documentacion:</div>
              <ul className="space-y-1 text-slate-600">
                <li>docs/requerimientos-funcionales-no-funcionales.md</li>
                <li>docs/documentacion-tecnica-modulos.md</li>
                <li>docs/diagrama-casos-uso.md</li>
                <li>docs/diagrama-clases.md</li>
                <li>docs/diagrama-actividades.md</li>
                <li>docs/diagrama-secuencia.md</li>
                <li>docs/modelo-relacional-bd.md</li>
                <li>docs/arquitectura-sistema.md</li>
                <li>docs/manual-usuario.md</li>
                <li>docs/manual-administrador.md</li>
                <li>README.md - Documentacion principal</li>
              </ul>
            </div>
          </CardContent>
        </Card>
        
        {/* Configuracion */}
        <Card>
          <CardHeader className="bg-slate-700 text-white">
            <CardTitle className="flex items-center gap-2">
              <Settings className="w-5 h-5" />
              Configuracion
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4 font-mono text-sm">
            <div className="space-y-2">
              <div className="font-bold text-slate-700">Archivos de configuracion:</div>
              <ul className="space-y-1 text-slate-600">
                <li>package.json - Dependencias npm</li>
                <li>next.config.ts - Config Next.js</li>
                <li>tsconfig.json - Config TypeScript</li>
                <li>tailwind.config.ts - Config Tailwind</li>
                <li>components.json - Config shadcn/ui</li>
                <li>.env.local - Variables de entorno</li>
                <li>middleware.ts - Middleware auth</li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </div>
      
      {/* Resumen tecnologias */}
      <Card>
        <CardHeader className="bg-gradient-to-r from-slate-800 to-slate-900 text-white">
          <CardTitle>Stack Tecnologico Completo</CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div className="p-4 bg-slate-100 rounded-lg">
              <div className="font-bold text-slate-800">Frontend</div>
              <div className="text-sm text-slate-600">Next.js 16, React 19</div>
              <div className="text-sm text-slate-600">TypeScript, Tailwind</div>
            </div>
            <div className="p-4 bg-slate-100 rounded-lg">
              <div className="font-bold text-slate-800">Backend</div>
              <div className="text-sm text-slate-600">Next.js API Routes</div>
              <div className="text-sm text-slate-600">Supabase, PostgreSQL</div>
            </div>
            <div className="p-4 bg-slate-100 rounded-lg">
              <div className="font-bold text-slate-800">Seguridad</div>
              <div className="text-sm text-slate-600">BCrypt, MFA/TOTP</div>
              <div className="text-sm text-slate-600">AES-256, RBAC</div>
            </div>
            <div className="p-4 bg-slate-100 rounded-lg">
              <div className="font-bold text-slate-800">Tiempo Real</div>
              <div className="text-sm text-slate-600">WebSockets</div>
              <div className="text-sm text-slate-600">Latencia &lt; 200ms</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <header className="bg-gradient-to-r from-[#E91E8C] to-[#8E44AD] text-white py-8 px-4">
        <div className="max-w-6xl mx-auto">
          <Link href="/" className="text-white/80 hover:text-white text-sm mb-4 inline-block">&larr; Volver al inicio</Link>
          <h1 className="text-3xl md:text-4xl font-bold">Diagramas Completos - Mundo Travel</h1>
          <p className="mt-2 text-white/80">Diagramas de flujo, clases, secuencia y arquitectura del sistema</p>
        </div>
      </header>
      
      {/* Navegacion */}
      <div className="sticky top-0 bg-white shadow-md z-40">
        <div className="max-w-6xl mx-auto px-4 py-3">
          <div className="flex flex-wrap gap-2">
            {vistas.map((vista) => (
              <Button
                key={vista.id}
                onClick={() => setVistaActiva(vista.id)}
                variant={vistaActiva === vista.id ? "default" : "outline"}
                size="sm"
                className={vistaActiva === vista.id ? "bg-[#E91E8C] hover:bg-[#d11a7d]" : ""}
              >
                <vista.icon className="w-4 h-4 mr-1" />
                <span className="hidden md:inline">{vista.label}</span>
              </Button>
            ))}
          </div>
        </div>
      </div>
      
      {/* Contenido */}
      <main className="max-w-6xl mx-auto px-4 py-8">
        {vistaActiva === "flujo-compra" && <FlujoCompra />}
        {vistaActiva === "flujo-visas" && <FlujoVisas />}
        {vistaActiva === "flujo-puntos" && <FlujoPuntos />}
        {vistaActiva === "clases-reservas" && <ClasesReservas />}
        {vistaActiva === "clases-soporte" && <ClasesSoporte />}
        {vistaActiva === "secuencia-compra" && <SecuenciaCompra />}
        {vistaActiva === "secuencia-visa" && <SecuenciaVisa />}
        {vistaActiva === "admin-panel" && <AdminPanel />}
        {vistaActiva === "archivos" && <ArchivosProyecto />}
      </main>
    </div>
  )
}
