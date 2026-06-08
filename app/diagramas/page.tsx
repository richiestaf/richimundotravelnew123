"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { 
  Shield, Database, Brain, BarChart3, MessageSquare, 
  Users, FileText, Lock, Plane, Hotel, ArrowRight,
  ArrowDown, CheckCircle, XCircle, Clock, Zap
} from "lucide-react"
import Link from "next/link"

export default function DiagramasPage() {
  const [vistaActiva, setVistaActiva] = useState("casos-uso")

  const vistas = [
    { id: "casos-uso", label: "Casos de Uso", icon: Users },
    { id: "clases", label: "Diagrama de Clases", icon: FileText },
    { id: "actividades", label: "Diagrama de Actividades", icon: Zap },
    { id: "secuencia", label: "Diagrama de Secuencia", icon: ArrowRight },
    { id: "bd", label: "Modelo Relacional BD", icon: Database },
  ]

  // ==================== CASOS DE USO ====================
  const CasosDeUso = () => (
    <div className="space-y-8">
      <h2 className="text-2xl font-bold text-center text-slate-800">Diagramas de Casos de Uso</h2>
      
      {/* Modulo Seguridad */}
      <Card className="overflow-hidden">
        <CardHeader className="bg-gradient-to-r from-red-500 to-red-600 text-white">
          <CardTitle className="flex items-center gap-2">
            <Shield className="w-5 h-5" />
            Modulo de Ciberseguridad e Identidad
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <svg viewBox="0 0 800 400" className="w-full" xmlns="http://www.w3.org/2000/svg">
            <rect width="800" height="400" fill="#f8fafc" rx="8"/>
            
            {/* Sistema */}
            <rect x="200" y="20" width="550" height="360" fill="none" stroke="#e2e8f0" strokeWidth="2" rx="8"/>
            <text x="400" y="45" fill="#64748b" fontSize="14" fontWeight="bold">Sistema de Seguridad</text>
            
            {/* Actores */}
            <circle cx="80" cy="100" r="20" fill="#3b82f6"/>
            <text x="80" y="140" fill="#1e293b" fontSize="12" textAnchor="middle">Cliente</text>
            
            <circle cx="80" cy="220" r="20" fill="#10b981"/>
            <text x="80" y="260" fill="#1e293b" fontSize="12" textAnchor="middle">Asesor</text>
            
            <circle cx="80" cy="340" r="20" fill="#8b5cf6"/>
            <text x="80" y="365" fill="#1e293b" fontSize="12" textAnchor="middle">Admin</text>
            
            {/* Casos de uso */}
            <ellipse cx="350" cy="80" rx="90" ry="25" fill="#dbeafe" stroke="#3b82f6" strokeWidth="2"/>
            <text x="350" y="85" fill="#1e293b" fontSize="11" textAnchor="middle">Iniciar Sesion + MFA</text>
            
            <ellipse cx="550" cy="80" rx="70" ry="25" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2"/>
            <text x="550" y="85" fill="#1e293b" fontSize="11" textAnchor="middle">Validar TOTP</text>
            
            <ellipse cx="350" cy="150" rx="80" ry="25" fill="#dbeafe" stroke="#3b82f6" strokeWidth="2"/>
            <text x="350" y="155" fill="#1e293b" fontSize="11" textAnchor="middle">Registrarse</text>
            
            <ellipse cx="550" cy="150" rx="70" ry="25" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2"/>
            <text x="550" y="155" fill="#1e293b" fontSize="11" textAnchor="middle">Hash BCrypt</text>
            
            <ellipse cx="350" cy="220" rx="90" ry="25" fill="#d1fae5" stroke="#10b981" strokeWidth="2"/>
            <text x="350" y="225" fill="#1e293b" fontSize="11" textAnchor="middle">Acceder Docs Cliente</text>
            
            <ellipse cx="550" cy="220" rx="70" ry="25" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2"/>
            <text x="550" y="225" fill="#1e293b" fontSize="11" textAnchor="middle">Verificar RBAC</text>
            
            <ellipse cx="350" cy="290" rx="80" ry="25" fill="#ede9fe" stroke="#8b5cf6" strokeWidth="2"/>
            <text x="350" y="295" fill="#1e293b" fontSize="11" textAnchor="middle">Gestionar Roles</text>
            
            <ellipse cx="550" cy="290" rx="80" ry="25" fill="#ede9fe" stroke="#8b5cf6" strokeWidth="2"/>
            <text x="550" y="295" fill="#1e293b" fontSize="11" textAnchor="middle">Ver Auditoria</text>
            
            <ellipse cx="450" cy="350" rx="90" ry="25" fill="#ede9fe" stroke="#8b5cf6" strokeWidth="2"/>
            <text x="450" y="355" fill="#1e293b" fontSize="11" textAnchor="middle">Desbloquear Usuario</text>
            
            {/* Lineas */}
            <line x1="100" y1="100" x2="260" y2="80" stroke="#3b82f6" strokeWidth="1.5"/>
            <line x1="100" y1="100" x2="270" y2="150" stroke="#3b82f6" strokeWidth="1.5"/>
            <line x1="100" y1="220" x2="260" y2="220" stroke="#10b981" strokeWidth="1.5"/>
            <line x1="100" y1="340" x2="270" y2="290" stroke="#8b5cf6" strokeWidth="1.5"/>
            <line x1="100" y1="340" x2="470" y2="290" stroke="#8b5cf6" strokeWidth="1.5"/>
            <line x1="100" y1="340" x2="360" y2="350" stroke="#8b5cf6" strokeWidth="1.5"/>
            
            {/* Include */}
            <line x1="440" y1="80" x2="480" y2="80" stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="5"/>
            <line x1="430" y1="150" x2="480" y2="150" stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="5"/>
            <line x1="440" y1="220" x2="480" y2="220" stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="5"/>
            
            <text x="460" y="70" fill="#f59e0b" fontSize="9">include</text>
            <text x="460" y="140" fill="#f59e0b" fontSize="9">include</text>
            <text x="460" y="210" fill="#f59e0b" fontSize="9">include</text>
          </svg>
        </CardContent>
      </Card>

      {/* Modulo IA */}
      <Card className="overflow-hidden">
        <CardHeader className="bg-gradient-to-r from-purple-500 to-purple-600 text-white">
          <CardTitle className="flex items-center gap-2">
            <Brain className="w-5 h-5" />
            Modulo de Inteligencia Artificial
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <svg viewBox="0 0 800 350" className="w-full" xmlns="http://www.w3.org/2000/svg">
            <rect width="800" height="350" fill="#f8fafc" rx="8"/>
            
            <rect x="200" y="20" width="550" height="310" fill="none" stroke="#e2e8f0" strokeWidth="2" rx="8"/>
            <text x="400" y="45" fill="#64748b" fontSize="14" fontWeight="bold">Sistema de IA - Asesor Virtual</text>
            
            <circle cx="80" cy="150" r="20" fill="#3b82f6"/>
            <text x="80" y="190" fill="#1e293b" fontSize="12" textAnchor="middle">Cliente</text>
            
            <circle cx="80" cy="280" r="20" fill="#8b5cf6"/>
            <text x="80" y="305" fill="#1e293b" fontSize="12" textAnchor="middle">Admin</text>
            
            <rect x="680" y="130" width="60" height="40" fill="#f1f5f9" stroke="#64748b" rx="4"/>
            <text x="710" y="155" fill="#1e293b" fontSize="10" textAnchor="middle">Motor IA</text>
            
            <ellipse cx="320" cy="80" rx="80" ry="25" fill="#dbeafe" stroke="#3b82f6" strokeWidth="2"/>
            <text x="320" y="85" fill="#1e293b" fontSize="11" textAnchor="middle">Iniciar Chat IA</text>
            
            <ellipse cx="520" cy="80" rx="90" ry="25" fill="#dbeafe" stroke="#3b82f6" strokeWidth="2"/>
            <text x="520" y="85" fill="#1e293b" fontSize="11" textAnchor="middle">Ingresar Preferencias</text>
            
            <ellipse cx="320" cy="150" rx="90" ry="25" fill="#d1fae5" stroke="#10b981" strokeWidth="2"/>
            <text x="320" y="155" fill="#1e293b" fontSize="11" textAnchor="middle">Recibir Recomendaciones</text>
            
            <ellipse cx="540" cy="150" rx="70" ry="25" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2"/>
            <text x="540" y="155" fill="#1e293b" fontSize="11" textAnchor="middle">Logica Difusa</text>
            
            <ellipse cx="320" cy="220" rx="90" ry="25" fill="#dbeafe" stroke="#3b82f6" strokeWidth="2"/>
            <text x="320" y="225" fill="#1e293b" fontSize="11" textAnchor="middle">Calificar Recomendacion</text>
            
            <ellipse cx="540" cy="220" rx="80" ry="25" fill="#dbeafe" stroke="#3b82f6" strokeWidth="2"/>
            <text x="540" y="225" fill="#1e293b" fontSize="11" textAnchor="middle">Ver Historial</text>
            
            <ellipse cx="420" cy="290" rx="80" ry="25" fill="#ede9fe" stroke="#8b5cf6" strokeWidth="2"/>
            <text x="420" y="295" fill="#1e293b" fontSize="11" textAnchor="middle">Ajustar Modelo</text>
            
            <line x1="100" y1="150" x2="230" y2="80" stroke="#3b82f6" strokeWidth="1.5"/>
            <line x1="100" y1="150" x2="430" y2="80" stroke="#3b82f6" strokeWidth="1.5"/>
            <line x1="100" y1="150" x2="230" y2="150" stroke="#3b82f6" strokeWidth="1.5"/>
            <line x1="100" y1="150" x2="230" y2="220" stroke="#3b82f6" strokeWidth="1.5"/>
            <line x1="100" y1="150" x2="460" y2="220" stroke="#3b82f6" strokeWidth="1.5"/>
            <line x1="100" y1="280" x2="340" y2="290" stroke="#8b5cf6" strokeWidth="1.5"/>
            
            <line x1="410" y1="150" x2="470" y2="150" stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="5"/>
            <line x1="610" y1="150" x2="680" y2="150" stroke="#64748b" strokeWidth="1.5"/>
            
            <text x="440" y="140" fill="#f59e0b" fontSize="9">include</text>
          </svg>
        </CardContent>
      </Card>

      {/* Modulo Soporte */}
      <Card className="overflow-hidden">
        <CardHeader className="bg-gradient-to-r from-green-500 to-green-600 text-white">
          <CardTitle className="flex items-center gap-2">
            <MessageSquare className="w-5 h-5" />
            Modulo de Soporte y Comunicacion
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <svg viewBox="0 0 800 350" className="w-full" xmlns="http://www.w3.org/2000/svg">
            <rect width="800" height="350" fill="#f8fafc" rx="8"/>
            
            <rect x="200" y="20" width="550" height="310" fill="none" stroke="#e2e8f0" strokeWidth="2" rx="8"/>
            <text x="400" y="45" fill="#64748b" fontSize="14" fontWeight="bold">Sistema de Soporte - WebSocket</text>
            
            <circle cx="80" cy="120" r="20" fill="#3b82f6"/>
            <text x="80" y="160" fill="#1e293b" fontSize="12" textAnchor="middle">Cliente</text>
            
            <circle cx="80" cy="250" r="20" fill="#10b981"/>
            <text x="80" y="290" fill="#1e293b" fontSize="12" textAnchor="middle">Asesor</text>
            
            <ellipse cx="350" cy="80" rx="80" ry="25" fill="#dbeafe" stroke="#3b82f6" strokeWidth="2"/>
            <text x="350" y="85" fill="#1e293b" fontSize="11" textAnchor="middle">Iniciar Chat Vivo</text>
            
            <ellipse cx="550" cy="80" rx="70" ry="25" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2"/>
            <text x="550" y="85" fill="#1e293b" fontSize="11" textAnchor="middle">Conectar WS</text>
            
            <ellipse cx="350" cy="150" rx="80" ry="25" fill="#dbeafe" stroke="#3b82f6" strokeWidth="2"/>
            <text x="350" y="155" fill="#1e293b" fontSize="11" textAnchor="middle">Crear Ticket</text>
            
            <ellipse cx="550" cy="150" rx="80" ry="25" fill="#dbeafe" stroke="#3b82f6" strokeWidth="2"/>
            <text x="550" y="155" fill="#1e293b" fontSize="11" textAnchor="middle">Adjuntar Archivos</text>
            
            <ellipse cx="350" cy="220" rx="80" ry="25" fill="#d1fae5" stroke="#10b981" strokeWidth="2"/>
            <text x="350" y="225" fill="#1e293b" fontSize="11" textAnchor="middle">Atender Chat</text>
            
            <ellipse cx="550" cy="220" rx="90" ry="25" fill="#d1fae5" stroke="#10b981" strokeWidth="2"/>
            <text x="550" y="225" fill="#1e293b" fontSize="11" textAnchor="middle">Transferir Conversacion</text>
            
            <ellipse cx="450" cy="290" rx="90" ry="25" fill="#d1fae5" stroke="#10b981" strokeWidth="2"/>
            <text x="450" y="295" fill="#1e293b" fontSize="11" textAnchor="middle">Usar Respuestas Rapidas</text>
            
            <line x1="100" y1="120" x2="270" y2="80" stroke="#3b82f6" strokeWidth="1.5"/>
            <line x1="100" y1="120" x2="270" y2="150" stroke="#3b82f6" strokeWidth="1.5"/>
            <line x1="100" y1="120" x2="470" y2="150" stroke="#3b82f6" strokeWidth="1.5"/>
            <line x1="100" y1="250" x2="270" y2="220" stroke="#10b981" strokeWidth="1.5"/>
            <line x1="100" y1="250" x2="460" y2="220" stroke="#10b981" strokeWidth="1.5"/>
            <line x1="100" y1="250" x2="360" y2="290" stroke="#10b981" strokeWidth="1.5"/>
            
            <line x1="430" y1="80" x2="480" y2="80" stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="5"/>
            <text x="455" y="70" fill="#f59e0b" fontSize="9">include</text>
            
            <text x="620" y="315" fill="#64748b" fontSize="10">Latencia menor a 200ms</text>
          </svg>
        </CardContent>
      </Card>
    </div>
  )

  // ==================== DIAGRAMA DE CLASES ====================
  const DiagramaClases = () => (
    <div className="space-y-8">
      <h2 className="text-2xl font-bold text-center text-slate-800">Diagrama de Clases</h2>
      
      <Card className="overflow-hidden">
        <CardHeader className="bg-gradient-to-r from-slate-700 to-slate-800 text-white">
          <CardTitle>Clases del Modulo de Seguridad</CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <svg viewBox="0 0 900 450" className="w-full" xmlns="http://www.w3.org/2000/svg">
            <rect width="900" height="450" fill="#f8fafc" rx="8"/>
            
            {/* Clase Usuario */}
            <rect x="50" y="50" width="200" height="200" fill="white" stroke="#3b82f6" strokeWidth="2" rx="4"/>
            <rect x="50" y="50" width="200" height="30" fill="#3b82f6" rx="4 4 0 0"/>
            <text x="150" y="72" fill="white" fontSize="14" fontWeight="bold" textAnchor="middle">Usuario</text>
            
            <text x="60" y="100" fill="#1e293b" fontSize="10">- id: UUID</text>
            <text x="60" y="115" fill="#1e293b" fontSize="10">- email: String</text>
            <text x="60" y="130" fill="#1e293b" fontSize="10">- password_hash: String</text>
            <text x="60" y="145" fill="#1e293b" fontSize="10">- mfa_enabled: Boolean</text>
            <text x="60" y="160" fill="#1e293b" fontSize="10">- mfa_secret: String</text>
            <text x="60" y="175" fill="#1e293b" fontSize="10">- intentos_fallidos: Int</text>
            <line x1="50" y1="185" x2="250" y2="185" stroke="#e2e8f0"/>
            <text x="60" y="200" fill="#1e293b" fontSize="10">+ login()</text>
            <text x="60" y="215" fill="#1e293b" fontSize="10">+ verificarMFA()</text>
            <text x="60" y="230" fill="#1e293b" fontSize="10">+ hashPassword()</text>
            
            {/* Clase Rol */}
            <rect x="350" y="50" width="180" height="150" fill="white" stroke="#10b981" strokeWidth="2" rx="4"/>
            <rect x="350" y="50" width="180" height="30" fill="#10b981" rx="4 4 0 0"/>
            <text x="440" y="72" fill="white" fontSize="14" fontWeight="bold" textAnchor="middle">Rol</text>
            
            <text x="360" y="100" fill="#1e293b" fontSize="10">- id: UUID</text>
            <text x="360" y="115" fill="#1e293b" fontSize="10">- nombre: String</text>
            <text x="360" y="130" fill="#1e293b" fontSize="10">- permisos: Permiso[]</text>
            <line x1="350" y1="145" x2="530" y2="145" stroke="#e2e8f0"/>
            <text x="360" y="165" fill="#1e293b" fontSize="10">+ tienePermiso()</text>
            <text x="360" y="180" fill="#1e293b" fontSize="10">+ asignarPermiso()</text>
            
            {/* Clase Sesion */}
            <rect x="50" y="280" width="200" height="150" fill="white" stroke="#8b5cf6" strokeWidth="2" rx="4"/>
            <rect x="50" y="280" width="200" height="30" fill="#8b5cf6" rx="4 4 0 0"/>
            <text x="150" y="302" fill="white" fontSize="14" fontWeight="bold" textAnchor="middle">Sesion</text>
            
            <text x="60" y="330" fill="#1e293b" fontSize="10">- id: UUID</text>
            <text x="60" y="345" fill="#1e293b" fontSize="10">- token: String</text>
            <text x="60" y="360" fill="#1e293b" fontSize="10">- ip_address: String</text>
            <text x="60" y="375" fill="#1e293b" fontSize="10">- expira_en: DateTime</text>
            <line x1="50" y1="390" x2="250" y2="390" stroke="#e2e8f0"/>
            <text x="60" y="410" fill="#1e293b" fontSize="10">+ validar(): Boolean</text>
            
            {/* Clase AuditoriaAcceso */}
            <rect x="350" y="230" width="200" height="150" fill="white" stroke="#f59e0b" strokeWidth="2" rx="4"/>
            <rect x="350" y="230" width="200" height="30" fill="#f59e0b" rx="4 4 0 0"/>
            <text x="450" y="252" fill="white" fontSize="14" fontWeight="bold" textAnchor="middle">AuditoriaAcceso</text>
            
            <text x="360" y="280" fill="#1e293b" fontSize="10">- id: UUID</text>
            <text x="360" y="295" fill="#1e293b" fontSize="10">- accion: String</text>
            <text x="360" y="310" fill="#1e293b" fontSize="10">- ip_address: String</text>
            <text x="360" y="325" fill="#1e293b" fontSize="10">- exitoso: Boolean</text>
            <text x="360" y="340" fill="#1e293b" fontSize="10">- timestamp: DateTime</text>
            <line x1="350" y1="355" x2="550" y2="355" stroke="#e2e8f0"/>
            <text x="360" y="370" fill="#1e293b" fontSize="10">+ registrar()</text>
            
            {/* Clase Permiso */}
            <rect x="600" y="50" width="180" height="130" fill="white" stroke="#ef4444" strokeWidth="2" rx="4"/>
            <rect x="600" y="50" width="180" height="30" fill="#ef4444" rx="4 4 0 0"/>
            <text x="690" y="72" fill="white" fontSize="14" fontWeight="bold" textAnchor="middle">Permiso</text>
            
            <text x="610" y="100" fill="#1e293b" fontSize="10">- id: UUID</text>
            <text x="610" y="115" fill="#1e293b" fontSize="10">- recurso: String</text>
            <text x="610" y="130" fill="#1e293b" fontSize="10">- accion: String</text>
            <line x1="600" y1="145" x2="780" y2="145" stroke="#e2e8f0"/>
            <text x="610" y="165" fill="#1e293b" fontSize="10">+ verificar()</text>
            
            {/* Relaciones */}
            <line x1="250" y1="150" x2="350" y2="125" stroke="#1e293b" strokeWidth="1.5"/>
            <text x="290" y="125" fill="#64748b" fontSize="9">1</text>
            <text x="340" y="115" fill="#64748b" fontSize="9">*</text>
            
            <line x1="530" y1="125" x2="600" y2="115" stroke="#1e293b" strokeWidth="1.5"/>
            <text x="555" y="110" fill="#64748b" fontSize="9">1..*</text>
            
            <line x1="150" y1="250" x2="150" y2="280" stroke="#1e293b" strokeWidth="1.5"/>
            <text x="155" y="265" fill="#64748b" fontSize="9">1</text>
            <text x="155" y="290" fill="#64748b" fontSize="9">*</text>
            
            <line x1="250" y1="200" x2="350" y2="280" stroke="#1e293b" strokeWidth="1.5"/>
          </svg>
        </CardContent>
      </Card>

      <Card className="overflow-hidden">
        <CardHeader className="bg-gradient-to-r from-purple-600 to-purple-700 text-white">
          <CardTitle>Clases del Modulo de IA</CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <svg viewBox="0 0 900 400" className="w-full" xmlns="http://www.w3.org/2000/svg">
            <rect width="900" height="400" fill="#f8fafc" rx="8"/>
            
            {/* ConsultaIA */}
            <rect x="50" y="50" width="180" height="140" fill="white" stroke="#8b5cf6" strokeWidth="2" rx="4"/>
            <rect x="50" y="50" width="180" height="30" fill="#8b5cf6" rx="4 4 0 0"/>
            <text x="140" y="72" fill="white" fontSize="14" fontWeight="bold" textAnchor="middle">ConsultaIA</text>
            <text x="60" y="100" fill="#1e293b" fontSize="10">- id: UUID</text>
            <text x="60" y="115" fill="#1e293b" fontSize="10">- usuario_id: UUID</text>
            <text x="60" y="130" fill="#1e293b" fontSize="10">- tiempo_resp_ms: Int</text>
            <line x1="50" y1="145" x2="230" y2="145" stroke="#e2e8f0"/>
            <text x="60" y="165" fill="#1e293b" fontSize="10">+ procesarEntrada()</text>
            <text x="60" y="180" fill="#1e293b" fontSize="10">+ generarRespuesta()</text>
            
            {/* PreferenciaUsuario */}
            <rect x="280" y="50" width="180" height="170" fill="white" stroke="#3b82f6" strokeWidth="2" rx="4"/>
            <rect x="280" y="50" width="180" height="30" fill="#3b82f6" rx="4 4 0 0"/>
            <text x="370" y="72" fill="white" fontSize="12" fontWeight="bold" textAnchor="middle">PreferenciaUsuario</text>
            <text x="290" y="100" fill="#1e293b" fontSize="10">- presupuesto_min: Dec</text>
            <text x="290" y="115" fill="#1e293b" fontSize="10">- presupuesto_max: Dec</text>
            <text x="290" y="130" fill="#1e293b" fontSize="10">- clima: TipoClima[]</text>
            <text x="290" y="145" fill="#1e293b" fontSize="10">- tipo_viaje: TipoViaje</text>
            <text x="290" y="160" fill="#1e293b" fontSize="10">- duracion_dias: Int</text>
            <text x="290" y="175" fill="#1e293b" fontSize="10">- viajeros: Int</text>
            <line x1="280" y1="190" x2="460" y2="190" stroke="#e2e8f0"/>
            <text x="290" y="210" fill="#1e293b" fontSize="10">+ validar()</text>
            
            {/* Recomendacion */}
            <rect x="50" y="230" width="180" height="150" fill="white" stroke="#10b981" strokeWidth="2" rx="4"/>
            <rect x="50" y="230" width="180" height="30" fill="#10b981" rx="4 4 0 0"/>
            <text x="140" y="252" fill="white" fontSize="14" fontWeight="bold" textAnchor="middle">Recomendacion</text>
            <text x="60" y="280" fill="#1e293b" fontSize="10">- destino_id: UUID</text>
            <text x="60" y="295" fill="#1e293b" fontSize="10">- score: Float</text>
            <text x="60" y="310" fill="#1e293b" fontSize="10">- ranking: Int</text>
            <text x="60" y="325" fill="#1e293b" fontSize="10">- razones: String[]</text>
            <line x1="50" y1="340" x2="230" y2="340" stroke="#e2e8f0"/>
            <text x="60" y="360" fill="#1e293b" fontSize="10">+ calcularScore()</text>
            
            {/* MotorFuzzy */}
            <rect x="510" y="50" width="180" height="150" fill="white" stroke="#f59e0b" strokeWidth="2" rx="4"/>
            <rect x="510" y="50" width="180" height="30" fill="#f59e0b" rx="4 4 0 0"/>
            <text x="600" y="72" fill="white" fontSize="14" fontWeight="bold" textAnchor="middle">MotorFuzzy</text>
            <text x="520" y="100" fill="#1e293b" fontSize="10">- reglas: ReglaFuzzy[]</text>
            <text x="520" y="115" fill="#1e293b" fontSize="10">- conjuntos: Conjunto[]</text>
            <line x1="510" y1="130" x2="690" y2="130" stroke="#e2e8f0"/>
            <text x="520" y="150" fill="#1e293b" fontSize="10">+ fuzzificar(entrada)</text>
            <text x="520" y="165" fill="#1e293b" fontSize="10">+ aplicarReglas()</text>
            <text x="520" y="180" fill="#1e293b" fontSize="10">+ defuzzificar()</text>
            
            {/* ReglaFuzzy */}
            <rect x="720" y="50" width="160" height="130" fill="white" stroke="#ef4444" strokeWidth="2" rx="4"/>
            <rect x="720" y="50" width="160" height="30" fill="#ef4444" rx="4 4 0 0"/>
            <text x="800" y="72" fill="white" fontSize="14" fontWeight="bold" textAnchor="middle">ReglaFuzzy</text>
            <text x="730" y="100" fill="#1e293b" fontSize="10">- antecedente: String</text>
            <text x="730" y="115" fill="#1e293b" fontSize="10">- consecuente: String</text>
            <text x="730" y="130" fill="#1e293b" fontSize="10">- peso: Float</text>
            <line x1="720" y1="145" x2="880" y2="145" stroke="#e2e8f0"/>
            <text x="730" y="165" fill="#1e293b" fontSize="10">+ evaluar(): Float</text>
            
            {/* Relaciones */}
            <line x1="230" y1="120" x2="280" y2="120" stroke="#1e293b" strokeWidth="1.5"/>
            <text x="235" y="110" fill="#64748b" fontSize="9">1</text>
            <text x="270" y="110" fill="#64748b" fontSize="9">1</text>
            
            <line x1="140" y1="190" x2="140" y2="230" stroke="#1e293b" strokeWidth="1.5"/>
            <text x="145" y="205" fill="#64748b" fontSize="9">1</text>
            <text x="145" y="240" fill="#64748b" fontSize="9">*</text>
            
            <line x1="460" y1="135" x2="510" y2="100" stroke="#1e293b" strokeWidth="1.5" strokeDasharray="5"/>
            <text x="480" y="105" fill="#64748b" fontSize="9">usa</text>
            
            <line x1="690" y1="100" x2="720" y2="100" stroke="#1e293b" strokeWidth="1.5"/>
            <text x="695" y="90" fill="#64748b" fontSize="9">1</text>
            <text x="715" y="90" fill="#64748b" fontSize="9">*</text>
          </svg>
        </CardContent>
      </Card>
    </div>
  )

  // ==================== DIAGRAMA DE ACTIVIDADES ====================
  const DiagramaActividades = () => (
    <div className="space-y-8">
      <h2 className="text-2xl font-bold text-center text-slate-800">Diagrama de Actividades</h2>
      
      <Card className="overflow-hidden">
        <CardHeader className="bg-gradient-to-r from-red-500 to-red-600 text-white">
          <CardTitle className="flex items-center gap-2">
            <Lock className="w-5 h-5" />
            Proceso de Autenticacion con MFA
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="max-w-2xl mx-auto">
            <svg viewBox="0 0 600 900" className="w-full" xmlns="http://www.w3.org/2000/svg">
              <rect width="600" height="900" fill="#f8fafc" rx="8"/>
              
              {/* Inicio */}
              <circle cx="300" cy="30" r="15" fill="#1e293b"/>
              <line x1="300" y1="45" x2="300" y2="70" stroke="#475569" strokeWidth="2" markerEnd="url(#arrow)"/>
              
              {/* Actividad 1 */}
              <rect x="180" y="70" width="240" height="40" fill="#dbeafe" stroke="#3b82f6" strokeWidth="2" rx="20"/>
              <text x="300" y="95" fill="#1e293b" fontSize="12" textAnchor="middle">Ingresar email y password</text>
              <line x1="300" y1="110" x2="300" y2="140" stroke="#475569" strokeWidth="2"/>
              
              {/* Decision 1 */}
              <polygon points="300,140 370,175 300,210 230,175" fill="white" stroke="#f59e0b" strokeWidth="2"/>
              <text x="300" y="180" fill="#1e293b" fontSize="11" textAnchor="middle">Valido?</text>
              
              <line x1="230" y1="175" x2="150" y2="175" stroke="#ef4444" strokeWidth="2"/>
              <text x="180" y="165" fill="#ef4444" fontSize="10">No</text>
              <rect x="50" y="155" width="100" height="40" fill="#fee2e2" stroke="#ef4444" strokeWidth="2" rx="20"/>
              <text x="100" y="180" fill="#1e293b" fontSize="10" textAnchor="middle">Error</text>
              
              <line x1="300" y1="210" x2="300" y2="250" stroke="#10b981" strokeWidth="2"/>
              <text x="310" y="230" fill="#10b981" fontSize="10">Si</text>
              
              {/* Actividad 2 */}
              <rect x="180" y="250" width="240" height="40" fill="#dbeafe" stroke="#3b82f6" strokeWidth="2" rx="20"/>
              <text x="300" y="275" fill="#1e293b" fontSize="12" textAnchor="middle">Verificar con BCrypt</text>
              <line x1="300" y1="290" x2="300" y2="320" stroke="#475569" strokeWidth="2"/>
              
              {/* Decision 2 */}
              <polygon points="300,320 370,355 300,390 230,355" fill="white" stroke="#f59e0b" strokeWidth="2"/>
              <text x="300" y="355" fill="#1e293b" fontSize="10" textAnchor="middle">Correcta?</text>
              
              <line x1="230" y1="355" x2="150" y2="355" stroke="#ef4444" strokeWidth="2"/>
              <rect x="30" y="335" width="120" height="40" fill="#fee2e2" stroke="#ef4444" strokeWidth="2" rx="20"/>
              <text x="90" y="360" fill="#1e293b" fontSize="10" textAnchor="middle">+1 intento fallido</text>
              
              <line x1="300" y1="390" x2="300" y2="430" stroke="#10b981" strokeWidth="2"/>
              
              {/* Decision MFA */}
              <polygon points="300,430 370,465 300,500 230,465" fill="white" stroke="#8b5cf6" strokeWidth="2"/>
              <text x="300" y="465" fill="#1e293b" fontSize="10" textAnchor="middle">MFA?</text>
              
              <line x1="370" y1="465" x2="450" y2="465" stroke="#10b981" strokeWidth="2"/>
              <text x="400" y="455" fill="#10b981" fontSize="10">No</text>
              <rect x="450" y="445" width="120" height="40" fill="#d1fae5" stroke="#10b981" strokeWidth="2" rx="20"/>
              <text x="510" y="470" fill="#1e293b" fontSize="10" textAnchor="middle">Crear sesion</text>
              
              <line x1="300" y1="500" x2="300" y2="540" stroke="#8b5cf6" strokeWidth="2"/>
              <text x="310" y="520" fill="#8b5cf6" fontSize="10">Si</text>
              
              {/* Actividad MFA */}
              <rect x="180" y="540" width="240" height="40" fill="#ede9fe" stroke="#8b5cf6" strokeWidth="2" rx="20"/>
              <text x="300" y="565" fill="#1e293b" fontSize="12" textAnchor="middle">Solicitar codigo TOTP</text>
              <line x1="300" y1="580" x2="300" y2="620" stroke="#475569" strokeWidth="2"/>
              
              <rect x="180" y="620" width="240" height="40" fill="#ede9fe" stroke="#8b5cf6" strokeWidth="2" rx="20"/>
              <text x="300" y="645" fill="#1e293b" fontSize="12" textAnchor="middle">Usuario ingresa 6 digitos</text>
              <line x1="300" y1="660" x2="300" y2="700" stroke="#475569" strokeWidth="2"/>
              
              {/* Decision TOTP */}
              <polygon points="300,700 370,735 300,770 230,735" fill="white" stroke="#8b5cf6" strokeWidth="2"/>
              <text x="300" y="740" fill="#1e293b" fontSize="10" textAnchor="middle">Valido?</text>
              
              <line x1="230" y1="735" x2="150" y2="735" stroke="#ef4444" strokeWidth="2"/>
              <rect x="50" y="715" width="100" height="40" fill="#fee2e2" stroke="#ef4444" strokeWidth="2" rx="20"/>
              <text x="100" y="740" fill="#1e293b" fontSize="10" textAnchor="middle">Error TOTP</text>
              
              <line x1="300" y1="770" x2="300" y2="810" stroke="#10b981" strokeWidth="2"/>
              
              {/* Crear sesion */}
              <rect x="180" y="810" width="240" height="40" fill="#d1fae5" stroke="#10b981" strokeWidth="2" rx="20"/>
              <text x="300" y="835" fill="#1e293b" fontSize="12" textAnchor="middle">Crear sesion y JWT</text>
              <line x1="300" y1="850" x2="300" y2="870" stroke="#475569" strokeWidth="2"/>
              
              {/* Fin */}
              <circle cx="300" cy="880" r="12" fill="white" stroke="#1e293b" strokeWidth="3"/>
              <circle cx="300" cy="880" r="6" fill="#1e293b"/>
              
              <line x1="510" y1="485" x2="510" y2="835" stroke="#475569" strokeWidth="1" strokeDasharray="5"/>
              <line x1="510" y1="835" x2="420" y2="835" stroke="#475569" strokeWidth="2"/>
            </svg>
          </div>
        </CardContent>
      </Card>
    </div>
  )

  // ==================== DIAGRAMA DE SECUENCIA ====================
  const DiagramaSecuencia = () => (
    <div className="space-y-8">
      <h2 className="text-2xl font-bold text-center text-slate-800">Diagrama de Secuencia</h2>
      
      <Card className="overflow-hidden">
        <CardHeader className="bg-gradient-to-r from-blue-500 to-blue-600 text-white">
          <CardTitle className="flex items-center gap-2">
            <MessageSquare className="w-5 h-5" />
            Secuencia: Chat en Tiempo Real (WebSocket)
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6 overflow-x-auto">
          <svg viewBox="0 0 900 600" className="min-w-[800px]" xmlns="http://www.w3.org/2000/svg">
            {/* Marker definition */}
            <defs>
              <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                <polygon points="0 0, 10 3.5, 0 7" fill="#1e293b"/>
              </marker>
            </defs>
            
            <rect width="900" height="600" fill="#f8fafc" rx="8"/>
            
            {/* Actores */}
            <rect x="50" y="30" width="80" height="40" fill="#3b82f6" rx="4"/>
            <text x="90" y="55" fill="white" fontSize="12" textAnchor="middle">Cliente</text>
            <line x1="90" y1="70" x2="90" y2="560" stroke="#3b82f6" strokeWidth="2" strokeDasharray="5"/>
            
            <rect x="200" y="30" width="80" height="40" fill="#10b981" rx="4"/>
            <text x="240" y="55" fill="white" fontSize="12" textAnchor="middle">Frontend</text>
            <line x1="240" y1="70" x2="240" y2="560" stroke="#10b981" strokeWidth="2" strokeDasharray="5"/>
            
            <rect x="370" y="30" width="90" height="40" fill="#8b5cf6" rx="4"/>
            <text x="415" y="55" fill="white" fontSize="12" textAnchor="middle">WS Server</text>
            <line x1="415" y1="70" x2="415" y2="560" stroke="#8b5cf6" strokeWidth="2" strokeDasharray="5"/>
            
            <rect x="550" y="30" width="80" height="40" fill="#f59e0b" rx="4"/>
            <text x="590" y="55" fill="white" fontSize="12" textAnchor="middle">BD</text>
            <line x1="590" y1="70" x2="590" y2="560" stroke="#f59e0b" strokeWidth="2" strokeDasharray="5"/>
            
            <rect x="720" y="30" width="80" height="40" fill="#ef4444" rx="4"/>
            <text x="760" y="55" fill="white" fontSize="12" textAnchor="middle">Asesor</text>
            <line x1="760" y1="70" x2="760" y2="560" stroke="#ef4444" strokeWidth="2" strokeDasharray="5"/>
            
            {/* Mensajes */}
            <line x1="90" y1="100" x2="240" y2="100" stroke="#1e293b" strokeWidth="1.5" markerEnd="url(#arrowhead)"/>
            <text x="165" y="95" fill="#1e293b" fontSize="10" textAnchor="middle">1. Click "Soporte"</text>
            
            <line x1="240" y1="130" x2="415" y2="130" stroke="#1e293b" strokeWidth="1.5" markerEnd="url(#arrowhead)"/>
            <text x="327" y="125" fill="#1e293b" fontSize="10" textAnchor="middle">{"2. ws://connect {userId}"}</text>
            
            <rect x="385" y="145" width="60" height="25" fill="#ede9fe" stroke="#8b5cf6" rx="2"/>
            <text x="415" y="162" fill="#1e293b" fontSize="9" textAnchor="middle">Validar</text>
            
            <line x1="415" y1="180" x2="240" y2="180" stroke="#1e293b" strokeWidth="1.5" strokeDasharray="3" markerEnd="url(#arrowhead)"/>
            <text x="327" y="175" fill="#1e293b" fontSize="10" textAnchor="middle">4. WS Connected</text>
            
            <line x1="415" y1="210" x2="590" y2="210" stroke="#1e293b" strokeWidth="1.5" markerEnd="url(#arrowhead)"/>
            <text x="502" y="205" fill="#1e293b" fontSize="10" textAnchor="middle">5. Buscar asesor</text>
            
            <line x1="590" y1="240" x2="415" y2="240" stroke="#1e293b" strokeWidth="1.5" strokeDasharray="3" markerEnd="url(#arrowhead)"/>
            <text x="502" y="235" fill="#1e293b" fontSize="10" textAnchor="middle">6. asesor_id</text>
            
            <line x1="415" y1="270" x2="760" y2="270" stroke="#1e293b" strokeWidth="1.5" markerEnd="url(#arrowhead)"/>
            <text x="587" y="265" fill="#1e293b" fontSize="10" textAnchor="middle">7. Notificar nuevo chat</text>
            
            <line x1="415" y1="300" x2="240" y2="300" stroke="#1e293b" strokeWidth="1.5" strokeDasharray="3" markerEnd="url(#arrowhead)"/>
            <text x="327" y="295" fill="#1e293b" fontSize="10" textAnchor="middle">8. "Conectando..."</text>
            
            <line x1="760" y1="330" x2="415" y2="330" stroke="#1e293b" strokeWidth="1.5" markerEnd="url(#arrowhead)"/>
            <text x="587" y="325" fill="#1e293b" fontSize="10" textAnchor="middle">10. Asesor acepta</text>
            
            <line x1="415" y1="360" x2="240" y2="360" stroke="#1e293b" strokeWidth="1.5" strokeDasharray="3" markerEnd="url(#arrowhead)"/>
            <text x="327" y="355" fill="#1e293b" fontSize="10" textAnchor="middle">11. "Asesor conectado"</text>
            
            <line x1="90" y1="390" x2="240" y2="390" stroke="#1e293b" strokeWidth="1.5" markerEnd="url(#arrowhead)"/>
            <text x="165" y="385" fill="#1e293b" fontSize="10" textAnchor="middle">12. Escribe mensaje</text>
            
            <line x1="240" y1="420" x2="415" y2="420" stroke="#1e293b" strokeWidth="1.5" markerEnd="url(#arrowhead)"/>
            <text x="327" y="415" fill="#1e293b" fontSize="10" textAnchor="middle">{"13. emit {msg, room}"}</text>
            
            <line x1="415" y1="450" x2="590" y2="450" stroke="#1e293b" strokeWidth="1.5" markerEnd="url(#arrowhead)"/>
            <text x="502" y="445" fill="#1e293b" fontSize="10" textAnchor="middle">14. INSERT msg</text>
            
            <line x1="415" y1="480" x2="760" y2="480" stroke="#1e293b" strokeWidth="1.5" markerEnd="url(#arrowhead)"/>
            <text x="587" y="475" fill="#1e293b" fontSize="10" textAnchor="middle">15. Broadcast</text>
            
            <rect x="700" y="490" width="120" height="30" fill="#dcfce7" stroke="#10b981" rx="4"/>
            <text x="760" y="510" fill="#1e293b" fontSize="10" textAnchor="middle">&lt; 200ms</text>
            
            <line x1="415" y1="530" x2="240" y2="530" stroke="#1e293b" strokeWidth="1.5" strokeDasharray="3" markerEnd="url(#arrowhead)"/>
            <text x="327" y="525" fill="#1e293b" fontSize="10" textAnchor="middle">16. ACK delivered</text>
            
            <line x1="240" y1="550" x2="90" y2="550" stroke="#1e293b" strokeWidth="1.5" strokeDasharray="3" markerEnd="url(#arrowhead)"/>
            <text x="165" y="545" fill="#1e293b" fontSize="10" textAnchor="middle">17. Mostrar check entregado</text>
            
            {/* Marker definition */}
            <defs>
              <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                <polygon points="0 0, 10 3.5, 0 7" fill="#1e293b"/>
              </marker>
            </defs>
          </svg>
        </CardContent>
      </Card>
    </div>
  )

  // ==================== MODELO BD ====================
  const ModeloBD = () => (
    <div className="space-y-8">
      <h2 className="text-2xl font-bold text-center text-slate-800">Modelo Relacional de Base de Datos</h2>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Tablas de Seguridad */}
        <Card>
          <CardHeader className="bg-gradient-to-r from-red-500 to-red-600 text-white py-3">
            <CardTitle className="text-lg flex items-center gap-2">
              <Shield className="w-5 h-5" />
              Modulo Seguridad
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4 space-y-4">
            <div className="bg-slate-50 rounded-lg p-3">
              <h4 className="font-bold text-slate-800 mb-2">usuarios</h4>
              <div className="text-xs space-y-1 font-mono">
                <p><span className="text-amber-600">PK</span> id: UUID</p>
                <p>email: VARCHAR(255) UNIQUE</p>
                <p>password_hash: VARCHAR(255)</p>
                <p>mfa_enabled: BOOLEAN</p>
                <p>mfa_secret: VARCHAR(32)</p>
                <p>intentos_fallidos: INT</p>
                <p><span className="text-blue-600">FK</span> rol_id: UUID</p>
              </div>
            </div>
            <div className="bg-slate-50 rounded-lg p-3">
              <h4 className="font-bold text-slate-800 mb-2">roles</h4>
              <div className="text-xs space-y-1 font-mono">
                <p><span className="text-amber-600">PK</span> id: UUID</p>
                <p>nombre: VARCHAR(50)</p>
                <p>permisos: JSONB</p>
              </div>
            </div>
            <div className="bg-slate-50 rounded-lg p-3">
              <h4 className="font-bold text-slate-800 mb-2">sesiones</h4>
              <div className="text-xs space-y-1 font-mono">
                <p><span className="text-amber-600">PK</span> id: UUID</p>
                <p><span className="text-blue-600">FK</span> usuario_id: UUID</p>
                <p>token: TEXT</p>
                <p>ip_address: VARCHAR(45)</p>
                <p>expira_en: TIMESTAMP</p>
              </div>
            </div>
            <div className="bg-slate-50 rounded-lg p-3">
              <h4 className="font-bold text-slate-800 mb-2">auditoria_accesos</h4>
              <div className="text-xs space-y-1 font-mono">
                <p><span className="text-amber-600">PK</span> id: UUID</p>
                <p><span className="text-blue-600">FK</span> usuario_id: UUID</p>
                <p>accion: VARCHAR(50)</p>
                <p>exitoso: BOOLEAN</p>
                <p>timestamp: TIMESTAMP</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tablas de IA */}
        <Card>
          <CardHeader className="bg-gradient-to-r from-purple-500 to-purple-600 text-white py-3">
            <CardTitle className="text-lg flex items-center gap-2">
              <Brain className="w-5 h-5" />
              Modulo IA
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4 space-y-4">
            <div className="bg-slate-50 rounded-lg p-3">
              <h4 className="font-bold text-slate-800 mb-2">consultas_ia</h4>
              <div className="text-xs space-y-1 font-mono">
                <p><span className="text-amber-600">PK</span> id: UUID</p>
                <p><span className="text-blue-600">FK</span> usuario_id: UUID</p>
                <p>tiempo_respuesta_ms: INT</p>
                <p>created_at: TIMESTAMP</p>
              </div>
            </div>
            <div className="bg-slate-50 rounded-lg p-3">
              <h4 className="font-bold text-slate-800 mb-2">preferencias_usuario</h4>
              <div className="text-xs space-y-1 font-mono">
                <p><span className="text-amber-600">PK</span> id: UUID</p>
                <p><span className="text-blue-600">FK</span> consulta_id: UUID</p>
                <p>presupuesto_min: DECIMAL</p>
                <p>presupuesto_max: DECIMAL</p>
                <p>climas: JSONB</p>
                <p>tipo_viaje: ENUM</p>
              </div>
            </div>
            <div className="bg-slate-50 rounded-lg p-3">
              <h4 className="font-bold text-slate-800 mb-2">recomendaciones</h4>
              <div className="text-xs space-y-1 font-mono">
                <p><span className="text-amber-600">PK</span> id: UUID</p>
                <p><span className="text-blue-600">FK</span> consulta_id: UUID</p>
                <p><span className="text-blue-600">FK</span> destino_id: UUID</p>
                <p>score: FLOAT</p>
                <p>ranking: INT</p>
                <p>razones: JSONB</p>
              </div>
            </div>
            <div className="bg-slate-50 rounded-lg p-3">
              <h4 className="font-bold text-slate-800 mb-2">reglas_fuzzy</h4>
              <div className="text-xs space-y-1 font-mono">
                <p><span className="text-amber-600">PK</span> id: UUID</p>
                <p>antecedente: TEXT</p>
                <p>consecuente: TEXT</p>
                <p>peso: FLOAT</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tablas de Soporte */}
        <Card>
          <CardHeader className="bg-gradient-to-r from-green-500 to-green-600 text-white py-3">
            <CardTitle className="text-lg flex items-center gap-2">
              <MessageSquare className="w-5 h-5" />
              Modulo Soporte
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4 space-y-4">
            <div className="bg-slate-50 rounded-lg p-3">
              <h4 className="font-bold text-slate-800 mb-2">conversaciones</h4>
              <div className="text-xs space-y-1 font-mono">
                <p><span className="text-amber-600">PK</span> id: UUID</p>
                <p><span className="text-blue-600">FK</span> cliente_id: UUID</p>
                <p><span className="text-blue-600">FK</span> asesor_id: UUID</p>
                <p>estado: ENUM</p>
                <p>calificacion: INT</p>
              </div>
            </div>
            <div className="bg-slate-50 rounded-lg p-3">
              <h4 className="font-bold text-slate-800 mb-2">mensajes</h4>
              <div className="text-xs space-y-1 font-mono">
                <p><span className="text-amber-600">PK</span> id: UUID</p>
                <p><span className="text-blue-600">FK</span> conversacion_id: UUID</p>
                <p>contenido: TEXT</p>
                <p>leido: BOOLEAN</p>
                <p>entregado: BOOLEAN</p>
              </div>
            </div>
            <div className="bg-slate-50 rounded-lg p-3">
              <h4 className="font-bold text-slate-800 mb-2">tickets</h4>
              <div className="text-xs space-y-1 font-mono">
                <p><span className="text-amber-600">PK</span> id: UUID</p>
                <p>numero: VARCHAR UNIQUE</p>
                <p>prioridad: ENUM</p>
                <p>estado: VARCHAR</p>
                <p>sla_deadline: TIMESTAMP</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tablas de Reservas */}
        <Card>
          <CardHeader className="bg-gradient-to-r from-blue-500 to-blue-600 text-white py-3">
            <CardTitle className="text-lg flex items-center gap-2">
              <Plane className="w-5 h-5" />
              Modulo Reservas
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4 space-y-4">
            <div className="bg-slate-50 rounded-lg p-3">
              <h4 className="font-bold text-slate-800 mb-2">reservas</h4>
              <div className="text-xs space-y-1 font-mono">
                <p><span className="text-amber-600">PK</span> id: UUID</p>
                <p><span className="text-blue-600">FK</span> usuario_id: UUID</p>
                <p>estado: ENUM</p>
                <p>total: DECIMAL(12,2)</p>
                <p>fecha_viaje: DATE</p>
              </div>
            </div>
            <div className="bg-slate-50 rounded-lg p-3">
              <h4 className="font-bold text-slate-800 mb-2">documentos_migratorios</h4>
              <div className="text-xs space-y-1 font-mono">
                <p><span className="text-amber-600">PK</span> id: UUID</p>
                <p><span className="text-blue-600">FK</span> usuario_id: UUID</p>
                <p>ruta_cifrada: TEXT <span className="text-red-500">(AES-256)</span></p>
                <p>tamaño_bytes: INT <span className="text-red-500">(max 5MB)</span></p>
                <p>hash_sha256: VARCHAR(64)</p>
              </div>
            </div>
            <div className="bg-slate-50 rounded-lg p-3">
              <h4 className="font-bold text-slate-800 mb-2">tramites_migratorios</h4>
              <div className="text-xs space-y-1 font-mono">
                <p><span className="text-amber-600">PK</span> id: UUID</p>
                <p><span className="text-blue-600">FK</span> usuario_id: UUID</p>
                <p>estado: ENUM</p>
                <p>pais_destino: VARCHAR</p>
                <p>fecha_cita: TIMESTAMP</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Leyenda */}
      <Card className="mt-6">
        <CardContent className="p-4">
          <div className="flex flex-wrap gap-6 justify-center">
            <div className="flex items-center gap-2">
              <span className="text-amber-600 font-bold text-sm">PK</span>
              <span className="text-sm text-slate-600">Primary Key</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-blue-600 font-bold text-sm">FK</span>
              <span className="text-sm text-slate-600">Foreign Key</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-red-500 font-bold text-sm">Restriccion</span>
              <span className="text-sm text-slate-600">Constraint/Validacion</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-block mb-4">
            <Button variant="outline" size="sm">
              Volver al Inicio
            </Button>
          </Link>
          <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-[#E91E8C] to-[#8E44AD] bg-clip-text text-transparent">
            Documentacion Tecnica UML
          </h1>
          <p className="text-slate-600 mt-2">Modulos Adicionales - Mundo Travel</p>
        </div>

        {/* Navegacion */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {vistas.map((vista) => (
            <Button
              key={vista.id}
              onClick={() => setVistaActiva(vista.id)}
              variant={vistaActiva === vista.id ? "default" : "outline"}
              className={vistaActiva === vista.id ? "bg-gradient-to-r from-[#E91E8C] to-[#8E44AD]" : ""}
            >
              <vista.icon className="w-4 h-4 mr-2" />
              {vista.label}
            </Button>
          ))}
        </div>

        {/* Contenido */}
        {vistaActiva === "casos-uso" && <CasosDeUso />}
        {vistaActiva === "clases" && <DiagramaClases />}
        {vistaActiva === "actividades" && <DiagramaActividades />}
        {vistaActiva === "secuencia" && <DiagramaSecuencia />}
        {vistaActiva === "bd" && <ModeloBD />}

        {/* Link al documento completo */}
        <div className="text-center mt-8">
          <p className="text-slate-500 text-sm">
            Documento completo disponible en: <code className="bg-slate-200 px-2 py-1 rounded">/docs/documentacion-tecnica-modulos.md</code>
          </p>
        </div>
      </div>
    </main>
  )
}
