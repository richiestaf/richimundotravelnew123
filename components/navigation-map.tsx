"use client"

import { useState } from "react"

// ==================== MAPAS DE NAVEGACIÓN - MUNDO TRAVEL ====================
// Versión: Exacta al estado actual de la aplicación (v27)

export default function NavigationMaps() {
  const [mapaActivo, setMapaActivo] = useState("general")

  const mapas = [
    { id: "general", label: "Mapa General" },
    { id: "usuario", label: "Flujo Usuario" },
    { id: "admin", label: "Flujo Admin" },
    { id: "compra", label: "Flujo de Compra" },
    { id: "auth", label: "Autenticación" },
  ]

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Título */}
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-slate-800 mb-2">
            Mapas de Navegación - <span className="text-[#E91E8C]">Mundo Travel</span>
          </h1>
          <p className="text-slate-500">Arquitectura completa de navegación de la aplicación</p>
        </div>

        {/* Selector de mapas */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {mapas.map((mapa) => (
            <button
              key={mapa.id}
              onClick={() => setMapaActivo(mapa.id)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                mapaActivo === mapa.id
                  ? "bg-gradient-to-r from-[#E91E8C] to-[#8E44AD] text-white shadow-lg"
                  : "bg-white text-slate-600 border border-slate-200 hover:border-[#E91E8C]"
              }`}
            >
              {mapa.label}
            </button>
          ))}
        </div>

        {/* ==================== MAPA 1: GENERAL ==================== */}
        {mapaActivo === "general" && (
          <div className="bg-white rounded-2xl shadow-xl p-6 md:p-10 overflow-x-auto">
            <h2 className="text-2xl font-bold text-slate-800 mb-6 text-center">Mapa General de Navegación</h2>
            <div className="min-w-[900px]">
              <svg viewBox="0 0 1100 850" className="w-full" xmlns="http://www.w3.org/2000/svg">
                {/* Fondo */}
                <rect width="1100" height="850" fill="#f8fafc" rx="16"/>
                
                {/* ===== HEADER (sticky top) ===== */}
                <rect x="50" y="20" width="1000" height="60" rx="12" fill="#1e293b" stroke="#E91E8C" strokeWidth="2"/>
                <text x="100" y="55" fill="white" fontWeight="bold" fontSize="16">HEADER / NAVEGACIÓN PRINCIPAL</text>
                <text x="550" y="55" fill="#94a3b8" fontSize="12">(sticky top, z-50 — visible en TODAS las páginas excepto Admin)</text>

                {/* Botones del header */}
                <rect x="60" y="90" width="90" height="32" rx="6" fill="#E91E8C"/>
                <text x="77" y="111" fill="white" fontSize="11" fontWeight="bold">Inicio</text>
                
                <rect x="160" y="90" width="90" height="32" rx="6" fill="#f1f5f9" stroke="#cbd5e1"/>
                <text x="172" y="111" fill="#475569" fontSize="11">Destinos</text>
                
                <rect x="260" y="90" width="110" height="32" rx="6" fill="#f1f5f9" stroke="#cbd5e1"/>
                <text x="272" y="111" fill="#475569" fontSize="11">Experiencias</text>
                
                <rect x="380" y="90" width="90" height="32" rx="6" fill="#f1f5f9" stroke="#cbd5e1"/>
                <text x="394" y="111" fill="#475569" fontSize="11">Trámites</text>
                
                <rect x="480" y="90" width="110" height="32" rx="6" fill="#f1f5f9" stroke="#cbd5e1"/>
                <text x="492" y="111" fill="#475569" fontSize="11">Membresías</text>
                
                <rect x="600" y="90" width="130" height="32" rx="6" fill="#f1f5f9" stroke="#cbd5e1"/>
                <text x="612" y="111" fill="#475569" fontSize="11">Sobre Nosotros</text>
                
                <rect x="800" y="90" width="36" height="32" rx="6" fill="#f1f5f9" stroke="#cbd5e1"/>
                <text x="808" y="111" fill="#475569" fontSize="14">🛒</text>
                
                <rect x="846" y="90" width="120" height="32" rx="6" fill="url(#gradPink)"/>
                <text x="858" y="111" fill="white" fontSize="11" fontWeight="bold">Iniciar Sesión</text>

                {/* Gradientes */}
                <defs>
                  <linearGradient id="gradPink" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#E91E8C"/>
                    <stop offset="100%" stopColor="#8E44AD"/>
                  </linearGradient>
                  <linearGradient id="gradCyan" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#00BCD4"/>
                    <stop offset="100%" stopColor="#0097A7"/>
                  </linearGradient>
                </defs>

                {/* ===== PÁGINAS PÚBLICAS ===== */}
                <text x="50" y="160" fill="#1e293b" fontWeight="bold" fontSize="14">PÁGINAS PÚBLICAS (sin autenticación)</text>
                
                {/* Inicio */}
                <rect x="50" y="175" width="200" height="140" rx="10" fill="white" stroke="#E91E8C" strokeWidth="2"/>
                <rect x="50" y="175" width="200" height="35" rx="10" fill="#E91E8C"/>
                <text x="110" y="198" fill="white" fontWeight="bold" fontSize="13">INICIO</text>
                <text x="65" y="228" fill="#475569" fontSize="10">• Hero con CTA</text>
                <text x="65" y="243" fill="#475569" fontSize="10">• Destinos destacados (6)</text>
                <text x="65" y="258" fill="#475569" fontSize="10">• Experiencias populares (3)</text>
                <text x="65" y="273" fill="#475569" fontSize="10">• Sección viajes a medida</text>
                <text x="65" y="288" fill="#475569" fontSize="10">• Testimonios</text>
                <text x="65" y="303" fill="#475569" fontSize="10">• CTA Newsletter</text>

                {/* Destinos */}
                <rect x="280" y="175" width="200" height="140" rx="10" fill="white" stroke="#00BCD4" strokeWidth="2"/>
                <rect x="280" y="175" width="200" height="35" rx="10" fill="#00BCD4"/>
                <text x="335" y="198" fill="white" fontWeight="bold" fontSize="13">DESTINOS</text>
                <text x="295" y="228" fill="#475569" fontSize="10">• Barra de búsqueda</text>
                <text x="295" y="243" fill="#475569" fontSize="10">• Filtros (todos, playas, etc.)</text>
                <text x="295" y="258" fill="#475569" fontSize="10">• Grid 15 destinos (cards)</text>
                <text x="295" y="273" fill="#475569" fontSize="10">• Rating y precio por card</text>
                <text x="295" y="288" fill="#475569" fontSize="10">• Botón "Ver detalles"</text>
                <text x="295" y="303" fill="#475569" fontSize="10">• Botón favorito (corazón)</text>

                {/* Experiencias */}
                <rect x="510" y="175" width="200" height="140" rx="10" fill="white" stroke="#8E44AD" strokeWidth="2"/>
                <rect x="510" y="175" width="200" height="35" rx="10" fill="#8E44AD"/>
                <text x="549" y="198" fill="white" fontWeight="bold" fontSize="13">EXPERIENCIAS</text>
                <text x="525" y="228" fill="#475569" fontSize="10">• Barra de búsqueda</text>
                <text x="525" y="243" fill="#475569" fontSize="10">• Filtros por tipo</text>
                <text x="525" y="258" fill="#475569" fontSize="10">• Grid 8 experiencias</text>
                <text x="525" y="273" fill="#475569" fontSize="10">• Rating y precio</text>
                <text x="525" y="288" fill="#475569" fontSize="10">• Duración por card</text>
                <text x="525" y="303" fill="#475569" fontSize="10">• Botón "Ver detalles"</text>

                {/* Trámites */}
                <rect x="740" y="175" width="200" height="140" rx="10" fill="white" stroke="#FF9800" strokeWidth="2"/>
                <rect x="740" y="175" width="200" height="35" rx="10" fill="#FF9800"/>
                <text x="795" y="198" fill="white" fontWeight="bold" fontSize="13">TRÁMITES</text>
                <text x="755" y="228" fill="#475569" fontSize="10">• Tab: Visas</text>
                <text x="755" y="243" fill="#475569" fontSize="10">  - 6 países (USA, CAN, etc.)</text>
                <text x="755" y="258" fill="#475569" fontSize="10">  - Requisitos y precios</text>
                <text x="755" y="273" fill="#475569" fontSize="10">• Tab: Pasaportes</text>
                <text x="755" y="288" fill="#475569" fontSize="10">  - 3 tipos (nuevo, reno, menor)</text>
                <text x="755" y="303" fill="#475569" fontSize="10">  - Agregar al carrito</text>

                {/* Membresías */}
                <rect x="50" y="340" width="200" height="140" rx="10" fill="white" stroke="#4CAF50" strokeWidth="2"/>
                <rect x="50" y="340" width="200" height="35" rx="10" fill="#4CAF50"/>
                <text x="95" y="363" fill="white" fontWeight="bold" fontSize="13">MEMBRESÍAS</text>
                <text x="65" y="393" fill="#475569" fontSize="10">• Silver (1pt / $1,000 MXN)</text>
                <text x="65" y="408" fill="#475569" fontSize="10">• Gold (1.5pt / $1,000 MXN)</text>
                <text x="65" y="423" fill="#475569" fontSize="10">• Platinum (2pt / $1,000 MXN)</text>
                <text x="65" y="438" fill="#475569" fontSize="10">• Diamond (3pt / $1,000 MXN)</text>
                <text x="65" y="453" fill="#475569" fontSize="10">• Beneficios por nivel</text>
                <text x="65" y="468" fill="#475569" fontSize="10">• CTA "Inscribirme"</text>

                {/* Sobre Nosotros */}
                <rect x="280" y="340" width="200" height="140" rx="10" fill="white" stroke="#607D8B" strokeWidth="2"/>
                <rect x="280" y="340" width="200" height="35" rx="10" fill="#607D8B"/>
                <text x="307" y="363" fill="white" fontWeight="bold" fontSize="13">SOBRE NOSOTROS</text>
                <text x="295" y="393" fill="#475569" fontSize="10">• Historia (fundada 2008)</text>
                <text x="295" y="408" fill="#475569" fontSize="10">• San Fco. del Rincón, Gto.</text>
                <text x="295" y="423" fill="#475569" fontSize="10">• Misión y valores</text>
                <text x="295" y="438" fill="#475569" fontSize="10">• Estadísticas (17 años)</text>
                <text x="295" y="453" fill="#475569" fontSize="10">• Equipo directivo (3)</text>
                <text x="295" y="468" fill="#475569" fontSize="10">• Sección contacto</text>

                {/* ===== PÁGINAS CON DETALLE ===== */}
                <text x="510" y="355" fill="#1e293b" fontWeight="bold" fontSize="14">PÁGINAS DE DETALLE</text>

                {/* Destino Detalle */}
                <rect x="510" y="370" width="200" height="110" rx="10" fill="white" stroke="#00BCD4" strokeWidth="2" strokeDasharray="6"/>
                <rect x="510" y="370" width="200" height="30" rx="10" fill="#00BCD4"/>
                <text x="535" y="391" fill="white" fontWeight="bold" fontSize="11">DESTINO DETALLE</text>
                <text x="525" y="418" fill="#475569" fontSize="10">• Imagen grande</text>
                <text x="525" y="433" fill="#475569" fontSize="10">• Descripción y duración</text>
                <text x="525" y="448" fill="#475569" fontSize="10">• Lista "Incluye"</text>
                <text x="525" y="463" fill="#475569" fontSize="10">• Botón "Agregar al carrito"</text>

                {/* Experiencia Detalle */}
                <rect x="740" y="370" width="200" height="110" rx="10" fill="white" stroke="#8E44AD" strokeWidth="2" strokeDasharray="6"/>
                <rect x="740" y="370" width="200" height="30" rx="10" fill="#8E44AD"/>
                <text x="757" y="391" fill="white" fontWeight="bold" fontSize="11">EXPERIENCIA DETALLE</text>
                <text x="755" y="418" fill="#475569" fontSize="10">• Imagen grande</text>
                <text x="755" y="433" fill="#475569" fontSize="10">• Descripción completa</text>
                <text x="755" y="448" fill="#475569" fontSize="10">• Duración y rating</text>
                <text x="755" y="463" fill="#475569" fontSize="10">• Botón "Agregar al carrito"</text>

                {/* ===== FLECHAS de detalle ===== */}
                <line x1="380" y1="315" x2="510" y2="400" stroke="#00BCD4" strokeWidth="1.5" strokeDasharray="4" markerEnd="url(#arrow)"/>
                <line x1="610" y1="315" x2="740" y2="400" stroke="#8E44AD" strokeWidth="1.5" strokeDasharray="4" markerEnd="url(#arrow2)"/>
                
                <defs>
                  <marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                    <path d="M 0 0 L 10 5 L 0 10 z" fill="#00BCD4"/>
                  </marker>
                  <marker id="arrow2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                    <path d="M 0 0 L 10 5 L 0 10 z" fill="#8E44AD"/>
                  </marker>
                  <marker id="arrowPink" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                    <path d="M 0 0 L 10 5 L 0 10 z" fill="#E91E8C"/>
                  </marker>
                  <marker id="arrowGray" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                    <path d="M 0 0 L 10 5 L 0 10 z" fill="#64748b"/>
                  </marker>
                </defs>

                {/* ===== PÁGINAS DE AUTENTICACIÓN Y ACCIONES ===== */}
                <text x="50" y="520" fill="#1e293b" fontWeight="bold" fontSize="14">AUTENTICACIÓN Y ACCIONES</text>

                {/* Login */}
                <rect x="50" y="535" width="200" height="120" rx="10" fill="white" stroke="#E91E8C" strokeWidth="2"/>
                <rect x="50" y="535" width="200" height="30" rx="10" fill="#E91E8C"/>
                <text x="120" y="555" fill="white" fontWeight="bold" fontSize="11">LOGIN</text>
                <text x="65" y="583" fill="#475569" fontSize="10">• Tabs: Iniciar Sesión / Registro</text>
                <text x="65" y="598" fill="#475569" fontSize="10">• Email + Contraseña</text>
                <text x="65" y="613" fill="#475569" fontSize="10">• Admin: kaled29@gmail.com</text>
                <text x="65" y="628" fill="#475569" fontSize="10">• Registro: nombre + email</text>
                <text x="65" y="643" fill="#475569" fontSize="10">• Redirige según rol</text>

                {/* Carrito */}
                <rect x="280" y="535" width="200" height="120" rx="10" fill="white" stroke="#FF5722" strokeWidth="2"/>
                <rect x="280" y="535" width="200" height="30" rx="10" fill="#FF5722"/>
                <text x="345" y="555" fill="white" fontWeight="bold" fontSize="11">CARRITO</text>
                <text x="295" y="583" fill="#475569" fontSize="10">• Lista items (destinos/exp)</text>
                <text x="295" y="598" fill="#475569" fontSize="10">• Quitar items</text>
                <text x="295" y="613" fill="#475569" fontSize="10">• Cupón de descuento</text>
                <text x="295" y="628" fill="#475569" fontSize="10">• Puntos a ganar</text>
                <text x="295" y="643" fill="#475569" fontSize="10">• Botón "Proceder al Pago"</text>

                {/* Flechas de login */}
                <line x1="150" y1="655" x2="150" y2="700" stroke="#E91E8C" strokeWidth="1.5" markerEnd="url(#arrowPink)"/>
                <text x="60" y="680" fill="#E91E8C" fontSize="9">admin → Panel Admin</text>
                <text x="60" y="692" fill="#64748b" fontSize="9">cliente → Inicio</text>

                {/* ===== PANEL ADMIN ===== */}
                <text x="50" y="730" fill="#1e293b" fontWeight="bold" fontSize="14">PANEL DE ADMINISTRACIÓN (solo admin)</text>
                
                <rect x="50" y="745" width="990" height="90" rx="10" fill="white" stroke="#8E44AD" strokeWidth="2"/>
                <rect x="50" y="745" width="990" height="30" rx="10" fill="url(#gradPink)"/>
                <text x="440" y="765" fill="white" fontWeight="bold" fontSize="13">PANEL ADMIN — 10 MÓDULOS</text>

                {/* Módulos */}
                {[
                  { x: 65, label: "Dashboard", color: "#E91E8C" },
                  { x: 165, label: "Destinos", color: "#00BCD4" },
                  { x: 265, label: "Experiencias", color: "#8E44AD" },
                  { x: 375, label: "Reservas", color: "#FF9800" },
                  { x: 475, label: "Usuarios", color: "#4CAF50" },
                  { x: 575, label: "Publicidad", color: "#2196F3" },
                  { x: 680, label: "Precios", color: "#795548" },
                  { x: 770, label: "Ofertas", color: "#FF5722" },
                  { x: 855, label: "Pagos", color: "#607D8B" },
                  { x: 935, label: "Reportes", color: "#9C27B0" },
                ].map((mod) => (
                  <g key={mod.label}>
                    <rect x={mod.x} y="790" width={mod.label.length > 8 ? 95 : 80} height="28" rx="6" fill={mod.color} opacity="0.15"/>
                    <text x={mod.x + 8} y="809" fill={mod.color} fontSize="10" fontWeight="bold">{mod.label}</text>
                  </g>
                ))}

                {/* ===== FOOTER ===== */}
                <rect x="510" y="535" width="200" height="120" rx="10" fill="white" stroke="#64748b" strokeWidth="2"/>
                <rect x="510" y="535" width="200" height="30" rx="10" fill="#1e293b"/>
                <text x="575" y="555" fill="white" fontWeight="bold" fontSize="11">FOOTER</text>
                <text x="525" y="583" fill="#475569" fontSize="10">• Logo Mundo Travel</text>
                <text x="525" y="598" fill="#475569" fontSize="10">• Enlaces rápidos (4)</text>
                <text x="525" y="613" fill="#475569" fontSize="10">• Contacto (email, tel, dir)</text>
                <text x="525" y="628" fill="#475569" fontSize="10">• Redes sociales</text>
                <text x="525" y="643" fill="#475569" fontSize="10">• Copyright 2008-2024</text>
              </svg>
            </div>
          </div>
        )}

        {/* ==================== MAPA 2: FLUJO USUARIO ==================== */}
        {mapaActivo === "usuario" && (
          <div className="bg-white rounded-2xl shadow-xl p-6 md:p-10 overflow-x-auto">
            <h2 className="text-2xl font-bold text-slate-800 mb-6 text-center">Flujo de Navegación del Usuario</h2>
            <div className="min-w-[800px]">
              <svg viewBox="0 0 900 700" className="w-full" xmlns="http://www.w3.org/2000/svg">
                <rect width="900" height="700" fill="#f8fafc" rx="16"/>
                
                {/* Usuario entra */}
                <circle cx="450" cy="40" r="25" fill="#E91E8C"/>
                <text x="433" y="45" fill="white" fontWeight="bold" fontSize="12">User</text>

                {/* Flecha a header */}
                <line x1="450" y1="65" x2="450" y2="90" stroke="#E91E8C" strokeWidth="2" markerEnd="url(#arrowPink)"/>

                {/* Header */}
                <rect x="100" y="90" width="700" height="40" rx="8" fill="#1e293b"/>
                <text x="350" y="116" fill="white" fontWeight="bold" fontSize="13">HEADER — Menú de Navegación</text>

                {/* Flechas desde header */}
                <line x1="170" y1="130" x2="100" y2="175" stroke="#E91E8C" strokeWidth="1.5" markerEnd="url(#arrowPink)"/>
                <line x1="300" y1="130" x2="270" y2="175" stroke="#00BCD4" strokeWidth="1.5"/>
                <line x1="430" y1="130" x2="440" y2="175" stroke="#8E44AD" strokeWidth="1.5"/>
                <line x1="560" y1="130" x2="610" y2="175" stroke="#FF9800" strokeWidth="1.5"/>
                <line x1="680" y1="130" x2="780" y2="175" stroke="#4CAF50" strokeWidth="1.5"/>

                {/* Páginas nivel 1 */}
                <rect x="30" y="175" width="140" height="50" rx="8" fill="#E91E8C"/>
                <text x="65" y="205" fill="white" fontWeight="bold" fontSize="12">Inicio</text>

                <rect x="200" y="175" width="140" height="50" rx="8" fill="#00BCD4"/>
                <text x="228" y="205" fill="white" fontWeight="bold" fontSize="12">Destinos</text>

                <rect x="370" y="175" width="140" height="50" rx="8" fill="#8E44AD"/>
                <text x="389" y="205" fill="white" fontWeight="bold" fontSize="12">Experiencias</text>

                <rect x="540" y="175" width="140" height="50" rx="8" fill="#FF9800"/>
                <text x="569" y="205" fill="white" fontWeight="bold" fontSize="12">Trámites</text>

                <rect x="710" y="175" width="140" height="50" rx="8" fill="#4CAF50"/>
                <text x="726" y="205" fill="white" fontWeight="bold" fontSize="12">Membresías</text>

                {/* Acciones desde Inicio */}
                <line x1="100" y1="225" x2="100" y2="280" stroke="#E91E8C" strokeWidth="1.5" strokeDasharray="4"/>
                <rect x="20" y="280" width="160" height="90" rx="8" fill="white" stroke="#E91E8C" strokeWidth="1.5"/>
                <text x="42" y="300" fill="#E91E8C" fontWeight="bold" fontSize="10">Acciones en Inicio:</text>
                <text x="35" y="318" fill="#475569" fontSize="9">→ Click destino → Detalle</text>
                <text x="35" y="333" fill="#475569" fontSize="9">→ Click experiencia → Detalle</text>
                <text x="35" y="348" fill="#475569" fontSize="9">→ "Ver todos" → Destinos</text>
                <text x="35" y="363" fill="#475569" fontSize="9">→ "Explorar" → Experiencias</text>

                {/* Acciones desde Destinos */}
                <line x1="270" y1="225" x2="270" y2="280" stroke="#00BCD4" strokeWidth="1.5" strokeDasharray="4"/>
                <rect x="190" y="280" width="160" height="90" rx="8" fill="white" stroke="#00BCD4" strokeWidth="1.5"/>
                <text x="210" y="300" fill="#00BCD4" fontWeight="bold" fontSize="10">Acciones en Destinos:</text>
                <text x="205" y="318" fill="#475569" fontSize="9">→ Buscar por nombre</text>
                <text x="205" y="333" fill="#475569" fontSize="9">→ Filtrar por categoría</text>
                <text x="205" y="348" fill="#475569" fontSize="9">→ "Ver detalles" → Detalle</text>
                <text x="205" y="363" fill="#475569" fontSize="9">→ Corazón → Favorito</text>

                {/* Acciones desde Experiencias */}
                <line x1="440" y1="225" x2="440" y2="280" stroke="#8E44AD" strokeWidth="1.5" strokeDasharray="4"/>
                <rect x="360" y="280" width="160" height="90" rx="8" fill="white" stroke="#8E44AD" strokeWidth="1.5"/>
                <text x="370" y="300" fill="#8E44AD" fontWeight="bold" fontSize="10">Acciones en Experiencias:</text>
                <text x="375" y="318" fill="#475569" fontSize="9">→ Buscar por nombre</text>
                <text x="375" y="333" fill="#475569" fontSize="9">→ Filtrar por tipo</text>
                <text x="375" y="348" fill="#475569" fontSize="9">→ "Ver detalles" → Detalle</text>
                <text x="375" y="363" fill="#475569" fontSize="9">→ Rating visible</text>

                {/* Acciones desde Trámites */}
                <line x1="610" y1="225" x2="610" y2="280" stroke="#FF9800" strokeWidth="1.5" strokeDasharray="4"/>
                <rect x="530" y="280" width="160" height="90" rx="8" fill="white" stroke="#FF9800" strokeWidth="1.5"/>
                <text x="548" y="300" fill="#FF9800" fontWeight="bold" fontSize="10">Acciones en Trámites:</text>
                <text x="545" y="318" fill="#475569" fontSize="9">→ Tab Visas / Pasaportes</text>
                <text x="545" y="333" fill="#475569" fontSize="9">→ Ver requisitos</text>
                <text x="545" y="348" fill="#475569" fontSize="9">→ Agregar al carrito</text>
                <text x="545" y="363" fill="#475569" fontSize="9">→ 6 países + 3 tipos</text>

                {/* Flujo de Detalle → Carrito */}
                <rect x="200" y="410" width="200" height="45" rx="8" fill="white" stroke="#00BCD4" strokeWidth="2"/>
                <text x="230" y="438" fill="#00BCD4" fontWeight="bold" fontSize="12">Destino Detalle</text>

                <rect x="500" y="410" width="200" height="45" rx="8" fill="white" stroke="#8E44AD" strokeWidth="2"/>
                <text x="517" y="438" fill="#8E44AD" fontWeight="bold" fontSize="12">Experiencia Detalle</text>

                <line x1="270" y1="370" x2="300" y2="410" stroke="#00BCD4" strokeWidth="1.5" markerEnd="url(#arrow)"/>
                <line x1="440" y1="370" x2="600" y2="410" stroke="#8E44AD" strokeWidth="1.5" markerEnd="url(#arrow2)"/>

                {/* Flechas al carrito */}
                <line x1="300" y1="455" x2="400" y2="510" stroke="#FF5722" strokeWidth="2" markerEnd="url(#arrowOrange)"/>
                <line x1="600" y1="455" x2="500" y2="510" stroke="#FF5722" strokeWidth="2" markerEnd="url(#arrowOrange)"/>
                <text x="350" y="490" fill="#FF5722" fontSize="10" fontWeight="bold">Agregar al carrito</text>

                <defs>
                  <marker id="arrowOrange" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                    <path d="M 0 0 L 10 5 L 0 10 z" fill="#FF5722"/>
                  </marker>
                </defs>

                {/* Carrito */}
                <rect x="325" y="510" width="250" height="60" rx="10" fill="#FF5722"/>
                <text x="381" y="536" fill="white" fontWeight="bold" fontSize="14">CARRITO</text>
                <text x="370" y="556" fill="white" fontSize="10" opacity="0.8">Cupones + Puntos + Pago</text>

                {/* Pago */}
                <line x1="450" y1="570" x2="450" y2="620" stroke="#4CAF50" strokeWidth="2" markerEnd="url(#arrowGreen)"/>
                <rect x="325" y="620" width="250" height="50" rx="10" fill="#4CAF50"/>
                <text x="377" y="650" fill="white" fontWeight="bold" fontSize="13">PROCEDER AL PAGO</text>
                
                <defs>
                  <marker id="arrowGreen" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                    <path d="M 0 0 L 10 5 L 0 10 z" fill="#4CAF50"/>
                  </marker>
                </defs>
              </svg>
            </div>
          </div>
        )}

        {/* ==================== MAPA 3: FLUJO ADMIN ==================== */}
        {mapaActivo === "admin" && (
          <div className="bg-white rounded-2xl shadow-xl p-6 md:p-10 overflow-x-auto">
            <h2 className="text-2xl font-bold text-slate-800 mb-6 text-center">Panel de Administración - 10 Módulos</h2>
            <div className="min-w-[900px]">
              <svg viewBox="0 0 1000 900" className="w-full" xmlns="http://www.w3.org/2000/svg">
                <rect width="1000" height="900" fill="#f8fafc" rx="16"/>

                {/* Admin Login */}
                <rect x="350" y="20" width="300" height="50" rx="10" fill="#E91E8C"/>
                <text x="395" y="50" fill="white" fontWeight="bold" fontSize="13">LOGIN ADMIN (email + pass)</text>
                <line x1="500" y1="70" x2="500" y2="100" stroke="#E91E8C" strokeWidth="2" markerEnd="url(#arrowPink)"/>

                {/* Sidebar */}
                <rect x="30" y="100" width="180" height="780" rx="12" fill="#1e293b"/>
                <text x="65" y="130" fill="white" fontWeight="bold" fontSize="14">SIDEBAR ADMIN</text>
                <text x="55" y="148" fill="#94a3b8" fontSize="10">(colapsable en móvil)</text>

                {/* Módulos del sidebar */}
                {[
                  { y: 170, label: "Dashboard", icon: "📊", color: "#E91E8C" },
                  { y: 215, label: "Destinos", icon: "📍", color: "#00BCD4" },
                  { y: 260, label: "Experiencias", icon: "⭐", color: "#8E44AD" },
                  { y: 305, label: "Reservas", icon: "📅", color: "#FF9800" },
                  { y: 350, label: "Usuarios", icon: "👥", color: "#4CAF50" },
                  { y: 395, label: "Publicidad", icon: "📈", color: "#2196F3" },
                  { y: 440, label: "Precios", icon: "💰", color: "#795548" },
                  { y: 485, label: "Ofertas", icon: "🏷️", color: "#FF5722" },
                  { y: 530, label: "Pagos", icon: "💳", color: "#607D8B" },
                  { y: 575, label: "Reportes", icon: "📋", color: "#9C27B0" },
                ].map((mod) => (
                  <g key={mod.label}>
                    <rect x="42" y={mod.y} width="155" height="35" rx="8" fill={mod.color} opacity="0.2"/>
                    <text x="60" y={mod.y + 23} fill={mod.color} fontWeight="bold" fontSize="12">{mod.icon} {mod.label}</text>
                    <line x1="210" y1={mod.y + 17} x2="260" y2={mod.y + 17} stroke={mod.color} strokeWidth="1.5" strokeDasharray="4" markerEnd="url(#arrowGray)"/>
                  </g>
                ))}

                {/* Cerrar Sesión */}
                <rect x="42" y="630" width="155" height="35" rx="8" fill="#ef4444" opacity="0.2"/>
                <text x="55" y="653" fill="#ef4444" fontWeight="bold" fontSize="11">🚪 Cerrar Sesión</text>
                <text x="55" y="680" fill="#94a3b8" fontSize="9">→ Redirige a Inicio</text>

                {/* ===== CONTENIDO DE CADA MÓDULO ===== */}
                
                {/* Dashboard */}
                <rect x="260" y="100" width="350" height="115" rx="10" fill="white" stroke="#E91E8C" strokeWidth="2"/>
                <rect x="260" y="100" width="350" height="28" rx="10" fill="#E91E8C"/>
                <text x="385" y="120" fill="white" fontWeight="bold" fontSize="12">DASHBOARD</text>
                <text x="275" y="148" fill="#475569" fontSize="10">• 4 KPIs: Ventas, Reservas, Usuarios, Destinos</text>
                <text x="275" y="163" fill="#475569" fontSize="10">• Gráfico barras: Ventas mensuales (6 meses)</text>
                <text x="275" y="178" fill="#475569" fontSize="10">• Gráfico barras: Reservas por tipo</text>
                <text x="275" y="193" fill="#475569" fontSize="10">• Tabla: Actividad reciente (5 últimas reservas)</text>
                <text x="275" y="208" fill="#475569" fontSize="10">• Tendencias: ↑↓ comparativa mensual</text>

                {/* Destinos */}
                <rect x="640" y="100" width="340" height="115" rx="10" fill="white" stroke="#00BCD4" strokeWidth="2"/>
                <rect x="640" y="100" width="340" height="28" rx="10" fill="#00BCD4"/>
                <text x="770" y="120" fill="white" fontWeight="bold" fontSize="12">DESTINOS</text>
                <text x="655" y="148" fill="#475569" fontSize="10">• Tabla: 15 destinos con búsqueda</text>
                <text x="655" y="163" fill="#475569" fontSize="10">• Columnas: nombre, país, precio, rating</text>
                <text x="655" y="178" fill="#475569" fontSize="10">• Botón Editar → Modal edición</text>
                <text x="655" y="193" fill="#475569" fontSize="10">• Botón Eliminar</text>
                <text x="655" y="208" fill="#475569" fontSize="10">• Botón "Agregar Destino" → Modal nuevo</text>

                {/* Experiencias */}
                <rect x="260" y="230" width="350" height="100" rx="10" fill="white" stroke="#8E44AD" strokeWidth="2"/>
                <rect x="260" y="230" width="350" height="28" rx="10" fill="#8E44AD"/>
                <text x="381" y="250" fill="white" fontWeight="bold" fontSize="12">EXPERIENCIAS</text>
                <text x="275" y="278" fill="#475569" fontSize="10">• Tabla: 8 experiencias con búsqueda</text>
                <text x="275" y="293" fill="#475569" fontSize="10">• Columnas: nombre, tipo, precio, rating</text>
                <text x="275" y="308" fill="#475569" fontSize="10">• Editar / Eliminar / Agregar</text>
                <text x="275" y="323" fill="#475569" fontSize="10">• Modal de edición con formulario</text>

                {/* Reservas */}
                <rect x="640" y="230" width="340" height="100" rx="10" fill="white" stroke="#FF9800" strokeWidth="2"/>
                <rect x="640" y="230" width="340" height="28" rx="10" fill="#FF9800"/>
                <text x="770" y="250" fill="white" fontWeight="bold" fontSize="12">RESERVAS</text>
                <text x="655" y="278" fill="#475569" fontSize="10">• Tabla: reservas con estado</text>
                <text x="655" y="293" fill="#475569" fontSize="10">• Estados: confirmada/pendiente/cancelada</text>
                <text x="655" y="308" fill="#475569" fontSize="10">• Búsqueda por cliente</text>
                <text x="655" y="323" fill="#475569" fontSize="10">• Editar estado / Eliminar</text>

                {/* Usuarios */}
                <rect x="260" y="345" width="350" height="100" rx="10" fill="white" stroke="#4CAF50" strokeWidth="2"/>
                <rect x="260" y="345" width="350" height="28" rx="10" fill="#4CAF50"/>
                <text x="390" y="365" fill="white" fontWeight="bold" fontSize="12">USUARIOS</text>
                <text x="275" y="393" fill="#475569" fontSize="10">• Tabla: usuarios registrados</text>
                <text x="275" y="408" fill="#475569" fontSize="10">• Columnas: nombre, email, membresía, puntos</text>
                <text x="275" y="423" fill="#475569" fontSize="10">• Última compra por usuario</text>
                <text x="275" y="438" fill="#475569" fontSize="10">• Editar membresía / Eliminar</text>

                {/* Publicidad */}
                <rect x="640" y="345" width="340" height="100" rx="10" fill="white" stroke="#2196F3" strokeWidth="2"/>
                <rect x="640" y="345" width="340" height="28" rx="10" fill="#2196F3"/>
                <text x="766" y="365" fill="white" fontWeight="bold" fontSize="12">PUBLICIDAD</text>
                <text x="655" y="393" fill="#475569" fontSize="10">• Campañas activas con métricas</text>
                <text x="655" y="408" fill="#475569" fontSize="10">• Presupuesto y gasto</text>
                <text x="655" y="423" fill="#475569" fontSize="10">• Impresiones, clics, conversiones</text>
                <text x="655" y="438" fill="#475569" fontSize="10">• Agregar / Editar / Eliminar</text>

                {/* Precios */}
                <rect x="260" y="460" width="350" height="100" rx="10" fill="white" stroke="#795548" strokeWidth="2"/>
                <rect x="260" y="460" width="350" height="28" rx="10" fill="#795548"/>
                <text x="395" y="480" fill="white" fontWeight="bold" fontSize="12">PRECIOS</text>
                <text x="275" y="508" fill="#475569" fontSize="10">• Tabla: destinos con precio base</text>
                <text x="275" y="523" fill="#475569" fontSize="10">• Margen de ganancia (%)</text>
                <text x="275" y="538" fill="#475569" fontSize="10">• Precio final calculado automáticamente</text>
                <text x="275" y="553" fill="#475569" fontSize="10">• Editar margen / Eliminar</text>

                {/* Ofertas */}
                <rect x="640" y="460" width="340" height="100" rx="10" fill="white" stroke="#FF5722" strokeWidth="2"/>
                <rect x="640" y="460" width="340" height="28" rx="10" fill="#FF5722"/>
                <text x="775" y="480" fill="white" fontWeight="bold" fontSize="12">OFERTAS</text>
                <text x="655" y="508" fill="#475569" fontSize="10">• Cupones de descuento</text>
                <text x="655" y="523" fill="#475569" fontSize="10">• Código, descuento %, fechas</text>
                <text x="655" y="538" fill="#475569" fontSize="10">• Usos restantes</text>
                <text x="655" y="553" fill="#475569" fontSize="10">• Crear / Editar / Eliminar</text>

                {/* Pagos */}
                <rect x="260" y="575" width="350" height="100" rx="10" fill="white" stroke="#607D8B" strokeWidth="2"/>
                <rect x="260" y="575" width="350" height="28" rx="10" fill="#607D8B"/>
                <text x="400" y="595" fill="white" fontWeight="bold" fontSize="12">PAGOS</text>
                <text x="275" y="623" fill="#475569" fontSize="10">• Historial de transacciones</text>
                <text x="275" y="638" fill="#475569" fontSize="10">• Método de pago (tarjeta, transferencia)</text>
                <text x="275" y="653" fill="#475569" fontSize="10">• Referencia bancaria</text>
                <text x="275" y="668" fill="#475569" fontSize="10">• Estado: completado/pendiente</text>

                {/* Reportes */}
                <rect x="640" y="575" width="340" height="100" rx="10" fill="white" stroke="#9C27B0" strokeWidth="2"/>
                <rect x="640" y="575" width="340" height="28" rx="10" fill="#9C27B0"/>
                <text x="770" y="595" fill="white" fontWeight="bold" fontSize="12">REPORTES</text>
                <text x="655" y="623" fill="#475569" fontSize="10">• 4 KPIs resumen</text>
                <text x="655" y="638" fill="#475569" fontSize="10">• Gráficos de rendimiento</text>
                <text x="655" y="653" fill="#475569" fontSize="10">• Top destinos vendidos</text>
                <text x="655" y="668" fill="#475569" fontSize="10">• Botón exportar CSV</text>

                {/* Modal de edición */}
                <rect x="260" y="700" width="720" height="70" rx="10" fill="white" stroke="#E91E8C" strokeWidth="2" strokeDasharray="6"/>
                <text x="480" y="730" fill="#E91E8C" fontWeight="bold" fontSize="13">MODAL DE EDICIÓN UNIVERSAL</text>
                <text x="340" y="755" fill="#475569" fontSize="10">Se abre al hacer clic en "Editar" o "Agregar" — Formulario dinámico según el tipo de dato (destino, experiencia, oferta, etc.)</text>

                {/* Header móvil */}
                <rect x="260" y="790" width="720" height="50" rx="10" fill="#0f172a" stroke="#E91E8C" strokeWidth="1"/>
                <text x="430" y="815" fill="white" fontSize="11">📱 HEADER MÓVIL: Botón hamburguesa (fixed top) + Overlay + Sidebar deslizable</text>
                <text x="430" y="832" fill="#94a3b8" fontSize="9">Tablas con scroll horizontal en móvil (overflow-x-auto)</text>
              </svg>
            </div>
          </div>
        )}

        {/* ==================== MAPA 4: FLUJO DE COMPRA ==================== */}
        {mapaActivo === "compra" && (
          <div className="bg-white rounded-2xl shadow-xl p-6 md:p-10 overflow-x-auto">
            <h2 className="text-2xl font-bold text-slate-800 mb-6 text-center">Flujo de Compra</h2>
            <div className="min-w-[700px]">
              <svg viewBox="0 0 800 750" className="w-full" xmlns="http://www.w3.org/2000/svg">
                <rect width="800" height="750" fill="#f8fafc" rx="16"/>

                {/* Paso 1: Explorar */}
                <rect x="250" y="20" width="300" height="60" rx="12" fill="#00BCD4"/>
                <text x="310" y="45" fill="white" fontWeight="bold" fontSize="14">1. EXPLORAR DESTINOS</text>
                <text x="320" y="65" fill="white" fontSize="10" opacity="0.8">Buscar, filtrar, ver cards</text>
                <line x1="400" y1="80" x2="400" y2="110" stroke="#475569" strokeWidth="2" markerEnd="url(#arrowGray)"/>

                {/* Paso 2: Ver detalle */}
                <rect x="250" y="110" width="300" height="60" rx="12" fill="#8E44AD"/>
                <text x="320" y="135" fill="white" fontWeight="bold" fontSize="14">2. VER DETALLES</text>
                <text x="290" y="155" fill="white" fontSize="10" opacity="0.8">Imagen, descripción, incluye, precio</text>
                <line x1="400" y1="170" x2="400" y2="200" stroke="#475569" strokeWidth="2" markerEnd="url(#arrowGray)"/>

                {/* Paso 3: Agregar al carrito */}
                <rect x="250" y="200" width="300" height="60" rx="12" fill="#FF5722"/>
                <text x="290" y="225" fill="white" fontWeight="bold" fontSize="14">3. AGREGAR AL CARRITO</text>
                <text x="290" y="245" fill="white" fontSize="10" opacity="0.8">Click "Agregar al carrito" en detalle</text>
                <line x1="400" y1="260" x2="400" y2="290" stroke="#475569" strokeWidth="2" markerEnd="url(#arrowGray)"/>

                {/* También desde trámites */}
                <rect x="580" y="200" width="190" height="60" rx="12" fill="#FF9800"/>
                <text x="600" y="225" fill="white" fontWeight="bold" fontSize="11">TRÁMITES</text>
                <text x="600" y="245" fill="white" fontSize="9" opacity="0.8">Visas y Pasaportes</text>
                <line x1="580" y1="230" x2="550" y2="230" stroke="#FF9800" strokeWidth="1.5" markerEnd="url(#arrowOrange)"/>

                {/* Paso 4: Revisar carrito */}
                <rect x="200" y="290" width="400" height="130" rx="12" fill="white" stroke="#FF5722" strokeWidth="2"/>
                <rect x="200" y="290" width="400" height="35" rx="12" fill="#FF5722"/>
                <text x="325" y="313" fill="white" fontWeight="bold" fontSize="14">4. CARRITO DE COMPRAS</text>
                <text x="220" y="343" fill="#475569" fontSize="11">• Lista de items agregados (destinos + experiencias + trámites)</text>
                <text x="220" y="363" fill="#475569" fontSize="11">• Botón quitar item (X)</text>
                <text x="220" y="383" fill="#475569" fontSize="11">• Subtotal y Total calculados</text>
                <text x="220" y="403" fill="#475569" fontSize="11">• Estado vacío: "Tu carrito está vacío"</text>
                <line x1="400" y1="420" x2="400" y2="450" stroke="#475569" strokeWidth="2" markerEnd="url(#arrowGray)"/>

                {/* Paso 5: Cupón */}
                <rect x="200" y="450" width="400" height="90" rx="12" fill="white" stroke="#E91E8C" strokeWidth="2"/>
                <rect x="200" y="450" width="400" height="35" rx="12" fill="#E91E8C"/>
                <text x="295" y="473" fill="white" fontWeight="bold" fontSize="14">5. APLICAR CUPÓN</text>
                <text x="220" y="503" fill="#475569" fontSize="11">• Input código + botón "Aplicar"</text>
                <text x="220" y="523" fill="#475569" fontSize="11">• Cupones: MUNDO20, VIAJERO10, BIENVENIDO15</text>
                <text x="220" y="535" fill="#94a3b8" fontSize="9">Descuento se aplica al total</text>
                <line x1="400" y1="540" x2="400" y2="570" stroke="#475569" strokeWidth="2" markerEnd="url(#arrowGray)"/>

                {/* Paso 6: Puntos */}
                <rect x="250" y="570" width="300" height="50" rx="12" fill="white" stroke="#8E44AD" strokeWidth="2"/>
                <text x="290" y="595" fill="#8E44AD" fontSize="11">⭐ Puntos a ganar: $total / 1000</text>
                <text x="305" y="612" fill="#94a3b8" fontSize="9">Sistema de membresías por puntos</text>
                <line x1="400" y1="620" x2="400" y2="650" stroke="#475569" strokeWidth="2" markerEnd="url(#arrowGray)"/>

                {/* Paso 7: Pagar */}
                <rect x="250" y="650" width="300" height="60" rx="12" fill="url(#gradPink)"/>
                <text x="310" y="678" fill="white" fontWeight="bold" fontSize="15">💳 PROCEDER AL PAGO</text>
                <text x="320" y="700" fill="white" fontSize="10" opacity="0.8">Botón final de compra</text>

                <defs>
                  <linearGradient id="gradPink" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#E91E8C"/>
                    <stop offset="50%" stopColor="#8E44AD"/>
                    <stop offset="100%" stopColor="#00BCD4"/>
                  </linearGradient>
                </defs>
              </svg>
            </div>
          </div>
        )}

        {/* ==================== MAPA 5: AUTENTICACIÓN ==================== */}
        {mapaActivo === "auth" && (
          <div className="bg-white rounded-2xl shadow-xl p-6 md:p-10 overflow-x-auto">
            <h2 className="text-2xl font-bold text-slate-800 mb-6 text-center">Flujo de Autenticación</h2>
            <div className="min-w-[700px]">
              <svg viewBox="0 0 800 600" className="w-full" xmlns="http://www.w3.org/2000/svg">
                <rect width="800" height="600" fill="#f8fafc" rx="16"/>

                {/* Usuario no autenticado */}
                <circle cx="400" cy="40" r="30" fill="#94a3b8"/>
                <text x="376" y="45" fill="white" fontWeight="bold" fontSize="11">Visitor</text>
                <line x1="400" y1="70" x2="400" y2="100" stroke="#475569" strokeWidth="2" markerEnd="url(#arrowGray)"/>

                {/* Click Iniciar Sesión */}
                <rect x="275" y="100" width="250" height="40" rx="8" fill="#E91E8C"/>
                <text x="318" y="125" fill="white" fontWeight="bold" fontSize="12">Click "Iniciar Sesión"</text>
                <line x1="400" y1="140" x2="400" y2="170" stroke="#475569" strokeWidth="2" markerEnd="url(#arrowGray)"/>

                {/* Página Login con Tabs */}
                <rect x="150" y="170" width="500" height="130" rx="12" fill="white" stroke="#E91E8C" strokeWidth="2"/>
                <rect x="150" y="170" width="500" height="35" rx="12" fill="#E91E8C"/>
                <text x="310" y="193" fill="white" fontWeight="bold" fontSize="14">PÁGINA DE LOGIN</text>

                {/* Tab Iniciar Sesión */}
                <rect x="170" y="220" width="220" height="65" rx="8" fill="#fce7f3" stroke="#E91E8C" strokeWidth="1"/>
                <text x="210" y="240" fill="#E91E8C" fontWeight="bold" fontSize="11">Tab: Iniciar Sesión</text>
                <text x="185" y="258" fill="#475569" fontSize="10">• Email</text>
                <text x="185" y="273" fill="#475569" fontSize="10">• Contraseña</text>

                {/* Tab Registro */}
                <rect x="410" y="220" width="220" height="65" rx="8" fill="#f3e8ff" stroke="#8E44AD" strokeWidth="1"/>
                <text x="462" y="240" fill="#8E44AD" fontWeight="bold" fontSize="11">Tab: Registro</text>
                <text x="425" y="258" fill="#475569" fontSize="10">• Nombre completo</text>
                <text x="425" y="273" fill="#475569" fontSize="10">• Email + Contraseña</text>

                {/* Verificación */}
                <line x1="280" y1="300" x2="280" y2="340" stroke="#E91E8C" strokeWidth="2" markerEnd="url(#arrowPink)"/>
                <line x1="520" y1="300" x2="520" y2="340" stroke="#8E44AD" strokeWidth="2" markerEnd="url(#arrow2)"/>

                <rect x="200" y="340" width="160" height="40" rx="8" fill="#fef3c7" stroke="#f59e0b" strokeWidth="1"/>
                <text x="215" y="365" fill="#92400e" fontWeight="bold" fontSize="10">Verificar credenciales</text>

                <rect x="440" y="340" width="160" height="40" rx="8" fill="#d1fae5" stroke="#10b981" strokeWidth="1"/>
                <text x="466" y="365" fill="#065f46" fontWeight="bold" fontSize="10">Crear cuenta</text>

                {/* Decisión */}
                <line x1="280" y1="380" x2="280" y2="410" stroke="#475569" strokeWidth="1.5"/>
                <line x1="520" y1="380" x2="520" y2="410" stroke="#475569" strokeWidth="1.5"/>

                {/* Bifurcación admin/cliente */}
                <line x1="280" y1="410" x2="180" y2="460" stroke="#8E44AD" strokeWidth="2" markerEnd="url(#arrow2)"/>
                <line x1="280" y1="410" x2="380" y2="460" stroke="#00BCD4" strokeWidth="2" markerEnd="url(#arrow)"/>
                <line x1="520" y1="410" x2="520" y2="460" stroke="#00BCD4" strokeWidth="2" markerEnd="url(#arrow)"/>

                {/* Email check */}
                <rect x="220" y="410" width="120" height="25" rx="4" fill="#fef3c7"/>
                <text x="232" y="427" fill="#92400e" fontSize="8">email === ADMIN?</text>

                {/* Admin */}
                <rect x="80" y="460" width="200" height="55" rx="10" fill="url(#gradAdmin)"/>
                <text x="115" y="485" fill="white" fontWeight="bold" fontSize="13">PANEL ADMIN</text>
                <text x="105" y="503" fill="white" fontSize="9" opacity="0.8">kaled29@gmail.com / admin123</text>

                <defs>
                  <linearGradient id="gradAdmin" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#8E44AD"/>
                    <stop offset="100%" stopColor="#E91E8C"/>
                  </linearGradient>
                </defs>

                {/* Cliente */}
                <rect x="330" y="460" width="200" height="55" rx="10" fill="#00BCD4"/>
                <text x="375" y="485" fill="white" fontWeight="bold" fontSize="13">INICIO (cliente)</text>
                <text x="360" y="503" fill="white" fontSize="9" opacity="0.8">Acceso a todas las páginas</text>

                {/* Registro → Cliente */}
                <rect x="570" y="460" width="160" height="55" rx="10" fill="#4CAF50"/>
                <text x="600" y="485" fill="white" fontWeight="bold" fontSize="12">INICIO (nuevo)</text>
                <text x="595" y="503" fill="white" fontSize="9" opacity="0.8">Cuenta creada</text>

                {/* Funcionalidades post-login */}
                <rect x="80" y="540" width="650" height="45" rx="8" fill="white" stroke="#475569" strokeWidth="1"/>
                <text x="170" y="560" fill="#1e293b" fontSize="11">
                  <tspan fontWeight="bold">Post-login:</tspan> Header muestra botón "Admin" (si admin) + "Salir" | Menú móvil incluye opciones de sesión
                </text>
                <text x="170" y="578" fill="#94a3b8" fontSize="9">El botón Admin solo es visible para el email: sanchez.jimenez.kaled29@gmail.com</text>
              </svg>
            </div>
          </div>
        )}

        {/* Leyenda */}
        <div className="mt-8 bg-white rounded-xl shadow p-6">
          <h3 className="font-bold text-slate-800 mb-4">Leyenda</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded bg-[#E91E8C]" />
              <span className="text-slate-600">Inicio / Login / Principal</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded bg-[#00BCD4]" />
              <span className="text-slate-600">Destinos</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded bg-[#8E44AD]" />
              <span className="text-slate-600">Experiencias / Admin</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded bg-[#FF9800]" />
              <span className="text-slate-600">Trámites / Reservas</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded bg-[#4CAF50]" />
              <span className="text-slate-600">Membresías / Usuarios</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded bg-[#FF5722]" />
              <span className="text-slate-600">Carrito / Ofertas</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded border-2 border-dashed border-slate-400" />
              <span className="text-slate-600">Subpágina / Modal</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-0.5 bg-slate-400" style={{ borderTop: "2px dashed #94a3b8" }} />
              <span className="text-slate-600">Navegación opcional</span>
            </div>
          </div>
          <div className="mt-4 p-4 bg-slate-50 rounded-lg">
            <p className="text-sm text-slate-600">
              <strong>Total de páginas:</strong> 11 (Inicio, Destinos, Experiencias, Destino Detalle, Experiencia Detalle, Trámites, Membresías, Sobre Nosotros, Login, Admin, Carrito)
            </p>
            <p className="text-sm text-slate-600 mt-1">
              <strong>Módulos Admin:</strong> 10 (Dashboard, Destinos, Experiencias, Reservas, Usuarios, Publicidad, Precios, Ofertas, Pagos, Reportes)
            </p>
            <p className="text-sm text-slate-600 mt-1">
              <strong>Componentes compartidos:</strong> Header (con menú móvil hamburguesa), Footer, Modal de Edición Universal
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
