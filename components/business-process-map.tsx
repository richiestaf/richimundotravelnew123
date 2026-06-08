"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  ShoppingCart, Users, Star, MapPin, Plane, CreditCard, Award,
  ArrowRight, ArrowDown, CheckCircle, Clock, RefreshCw, TrendingUp,
  Gift, Shield, Headphones, Heart, FileText, DollarSign, UserCheck,
  Globe, Briefcase, BarChart3, AlertCircle, Repeat
} from "lucide-react"

type ProcessView = "general" | "venta-destinos" | "venta-experiencias" | "membresias" | "tramites" | "admin"

export default function BusinessProcessMap() {
  const [vistaActual, setVistaActual] = useState<ProcessView>("general")

  const vistas: { id: ProcessView; label: string; icon: React.ElementType }[] = [
    { id: "general", label: "Proceso General", icon: Globe },
    { id: "venta-destinos", label: "Venta de Destinos", icon: MapPin },
    { id: "venta-experiencias", label: "Venta de Experiencias", icon: Star },
    { id: "membresias", label: "Programa de Membresias", icon: Award },
    { id: "tramites", label: "Tramites (Visas/Pasaportes)", icon: FileText },
    { id: "admin", label: "Gestion Administrativa", icon: Briefcase },
  ]

  // Flecha conector
  const Flecha = ({ direction = "down", label }: { direction?: "down" | "right"; label?: string }) => (
    <div className={`flex ${direction === "right" ? "flex-row items-center" : "flex-col items-center"} gap-1 py-2`}>
      {label && <span className="text-xs text-slate-500 font-medium">{label}</span>}
      {direction === "down" ? (
        <ArrowDown className="w-5 h-5 text-[#E91E8C]" />
      ) : (
        <ArrowRight className="w-5 h-5 text-[#E91E8C]" />
      )}
    </div>
  )

  // Nodo de proceso
  const Nodo = ({ icon: Icon, titulo, descripcion, color = "bg-white", border = "border-slate-200", highlight = false }: {
    icon: React.ElementType; titulo: string; descripcion: string; color?: string; border?: string; highlight?: boolean
  }) => (
    <div className={`${color} ${border} border-2 rounded-xl p-4 shadow-sm ${highlight ? "ring-2 ring-[#E91E8C] ring-offset-2" : ""} transition-all hover:shadow-md`}>
      <div className="flex items-start gap-3">
        <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${highlight ? "bg-gradient-to-br from-[#E91E8C] to-[#8E44AD] text-white" : "bg-slate-100 text-slate-600"}`}>
          <Icon className="w-5 h-5" />
        </div>
        <div>
          <h4 className="font-bold text-slate-800 text-sm">{titulo}</h4>
          <p className="text-xs text-slate-500 mt-0.5">{descripcion}</p>
        </div>
      </div>
    </div>
  )

  // Nodo de decision (diamante)
  const Decision = ({ pregunta, si, no }: { pregunta: string; si: string; no: string }) => (
    <div className="flex flex-col items-center">
      <div className="bg-amber-50 border-2 border-amber-400 rounded-xl p-4 shadow-sm rotate-0 text-center max-w-xs">
        <AlertCircle className="w-5 h-5 text-amber-600 mx-auto mb-1" />
        <p className="text-sm font-bold text-amber-800">{pregunta}</p>
      </div>
      <div className="flex gap-8 mt-3">
        <div className="text-center">
          <span className="text-xs font-bold text-green-600 bg-green-50 px-3 py-1 rounded-full">Si: {si}</span>
        </div>
        <div className="text-center">
          <span className="text-xs font-bold text-red-600 bg-red-50 px-3 py-1 rounded-full">No: {no}</span>
        </div>
      </div>
    </div>
  )

  // ==================== VISTA GENERAL ====================
  const ProcesoGeneral = () => (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-slate-800">Mapa General del Proceso de Negocio</h2>
        <p className="text-slate-500 mt-1">Flujo completo de operaciones de Mundo Travel</p>
      </div>

      {/* Fila 1: Captacion */}
      <div className="bg-gradient-to-r from-[#E91E8C]/5 to-[#8E44AD]/5 rounded-2xl p-6 border border-[#E91E8C]/20">
        <h3 className="text-lg font-bold text-[#E91E8C] mb-4 flex items-center gap-2">
          <span className="w-8 h-8 bg-[#E91E8C] text-white rounded-full flex items-center justify-center text-sm font-bold">1</span>
          CAPTACION DEL CLIENTE
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Nodo icon={Globe} titulo="Visita la Web" descripcion="El cliente llega al sitio web de Mundo Travel" highlight />
          <Nodo icon={MapPin} titulo="Explora Destinos" descripcion="Navega por los 15+ destinos disponibles" />
          <Nodo icon={Star} titulo="Ve Experiencias" descripcion="Revisa las 9+ experiencias unicas" />
          <Nodo icon={FileText} titulo="Consulta Tramites" descripcion="Revisa informacion de visas y pasaportes" />
        </div>
      </div>

      <Flecha label="El cliente se interesa" />

      {/* Fila 2: Registro */}
      <div className="bg-gradient-to-r from-[#8E44AD]/5 to-[#00BCD4]/5 rounded-2xl p-6 border border-[#8E44AD]/20">
        <h3 className="text-lg font-bold text-[#8E44AD] mb-4 flex items-center gap-2">
          <span className="w-8 h-8 bg-[#8E44AD] text-white rounded-full flex items-center justify-center text-sm font-bold">2</span>
          REGISTRO Y AUTENTICACION
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Nodo icon={UserCheck} titulo="Crea Cuenta" descripcion="Se registra con nombre, email y contrasena" highlight />
          <Nodo icon={Users} titulo="Inicia Sesion" descripcion="Accede con sus credenciales" />
          <Nodo icon={Shield} titulo="Perfil Creado" descripcion="Se genera su perfil y programa de puntos" />
        </div>
      </div>

      <Flecha label="Usuario autenticado" />

      {/* Fila 3: Compra */}
      <div className="bg-gradient-to-r from-[#00BCD4]/5 to-green-500/5 rounded-2xl p-6 border border-[#00BCD4]/20">
        <h3 className="text-lg font-bold text-[#00BCD4] mb-4 flex items-center gap-2">
          <span className="w-8 h-8 bg-[#00BCD4] text-white rounded-full flex items-center justify-center text-sm font-bold">3</span>
          PROCESO DE COMPRA
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          <Nodo icon={Heart} titulo="Selecciona" descripcion="Elige destino o experiencia y ve detalles" highlight />
          <Nodo icon={ShoppingCart} titulo="Agrega al Carrito" descripcion="Anade items al carrito de compras" />
          <Nodo icon={Gift} titulo="Aplica Cupon" descripcion="Ingresa codigo de descuento si tiene" />
          <Nodo icon={Award} titulo="Usa Puntos" descripcion="Canjea puntos de membresia acumulados" />
          <Nodo icon={CreditCard} titulo="Realiza Pago" descripcion="Completa el pago del viaje" />
        </div>
      </div>

      <Flecha label="Pago confirmado" />

      {/* Fila 4: Post-venta */}
      <div className="bg-gradient-to-r from-green-500/5 to-yellow-500/5 rounded-2xl p-6 border border-green-500/20">
        <h3 className="text-lg font-bold text-green-600 mb-4 flex items-center gap-2">
          <span className="w-8 h-8 bg-green-500 text-white rounded-full flex items-center justify-center text-sm font-bold">4</span>
          POST-VENTA Y FIDELIZACION
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Nodo icon={CheckCircle} titulo="Reserva Confirmada" descripcion="Se genera reserva con datos del viaje" highlight />
          <Nodo icon={TrendingUp} titulo="Acumula Puntos" descripcion="Gana 1 punto por cada $1,000 MXN" />
          <Nodo icon={Award} titulo="Sube de Nivel" descripcion="Silver (15pts) - Gold (50pts) - Premium (110pts)" />
          <Nodo icon={Repeat} titulo="Compra de Nuevo" descripcion="El cliente vuelve por mas viajes con descuentos" />
        </div>
      </div>

      <Flecha label="Ciclo continuo" />

      {/* Fila 5: Admin */}
      <div className="bg-gradient-to-r from-slate-800/5 to-slate-600/5 rounded-2xl p-6 border border-slate-300">
        <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
          <span className="w-8 h-8 bg-slate-700 text-white rounded-full flex items-center justify-center text-sm font-bold">5</span>
          GESTION ADMINISTRATIVA (BACKEND)
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          <Nodo icon={BarChart3} titulo="Dashboard" descripcion="Monitoreo de ventas y metricas en tiempo real" />
          <Nodo icon={MapPin} titulo="Gestionar Catalogo" descripcion="CRUD de destinos, experiencias y precios" />
          <Nodo icon={Users} titulo="Gestionar Usuarios" descripcion="Ver clientes, membresias y actividad" />
          <Nodo icon={DollarSign} titulo="Gestionar Pagos" descripcion="Control de ingresos y reportes" />
          <Nodo icon={Gift} titulo="Gestionar Ofertas" descripcion="Crear cupones y campanas publicitarias" />
        </div>
      </div>
    </div>
  )

  // ==================== VENTA DE DESTINOS ====================
  const VentaDestinos = () => (
    <div className="space-y-4">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-slate-800">Proceso de Venta de Destinos</h2>
        <p className="text-slate-500 mt-1">Flujo detallado desde la exploracion hasta la compra de un paquete de viaje</p>
      </div>

      <div className="max-w-2xl mx-auto space-y-2">
        <Nodo icon={Globe} titulo="1. Cliente visita la seccion de Destinos" descripcion="Accede desde el menu principal o la pagina de inicio con los destinos destacados" highlight />
        <Flecha />
        <Nodo icon={MapPin} titulo="2. Explora el catalogo de 15+ destinos" descripcion="Ve tarjetas con imagen, pais, precio desde, calificacion y descripcion breve de cada destino" />
        <Flecha />
        <Nodo icon={Heart} titulo="3. Selecciona un destino y ve detalles" descripcion="Abre el modal con info completa: descripcion, precio, duracion, que incluye, calificacion de estrellas" />
        <Flecha />

        <Decision pregunta="Quiere reservar?" si="Continua al paso 4" no="Sigue explorando" />
        <Flecha />

        <Nodo icon={ShoppingCart} titulo="4. Agrega al carrito de compras" descripcion="El item se anade con nombre, precio, imagen y tipo (destino). Se muestra el contador en el icono del carrito" highlight />
        <Flecha />
        <Nodo icon={ShoppingCart} titulo="5. Revisa el carrito" descripcion="Ve todos los items agregados, subtotal por item, puede eliminar items individuales" />
        <Flecha />

        <Decision pregunta="Tiene cupon de descuento?" si="Aplica el codigo" no="Continua sin descuento" />
        <Flecha />

        <Nodo icon={Gift} titulo="6. Aplica cupon (opcional)" descripcion="Ingresa codigo como MUNDOTRAVEL20, VERANO2025, PRIMERAVEZ y se aplica el descuento al total" />
        <Flecha />

        <Decision pregunta="Tiene puntos de membresia?" si="Canjea puntos" no="Paga precio completo" />
        <Flecha />

        <Nodo icon={Award} titulo="7. Canjea puntos (opcional)" descripcion="Cada punto equivale a $100 MXN de descuento. Se restan del total antes del pago" />
        <Flecha />
        <Nodo icon={CreditCard} titulo="8. Procede al pago" descripcion="Ve el resumen final: subtotal, descuentos, puntos canjeados y total a pagar en MXN" highlight />
        <Flecha />
        <Nodo icon={CheckCircle} titulo="9. Confirmacion de reserva" descripcion="Se genera la reserva, se acumulan puntos (1 punto por cada $1,000 MXN) y se actualiza la membresia" />
        <Flecha />

        <div className="bg-green-50 border-2 border-green-300 rounded-xl p-4 text-center">
          <TrendingUp className="w-8 h-8 text-green-600 mx-auto mb-2" />
          <h4 className="font-bold text-green-800">Puntos Acumulados</h4>
          <p className="text-sm text-green-600">Si compro $35,000 MXN en Cancun = 35 puntos ganados</p>
          <p className="text-xs text-green-500 mt-1">Estos puntos lo acercan a Silver (15pts), Gold (50pts) o Premium (110pts)</p>
        </div>
      </div>
    </div>
  )

  // ==================== VENTA DE EXPERIENCIAS ====================
  const VentaExperiencias = () => (
    <div className="space-y-4">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-slate-800">Proceso de Venta de Experiencias</h2>
        <p className="text-slate-500 mt-1">Flujo para la compra de experiencias unicas como safaris, cruceros, auroras boreales</p>
      </div>

      <div className="max-w-2xl mx-auto space-y-2">
        <Nodo icon={Star} titulo="1. Cliente accede a Experiencias" descripcion="Desde el menu principal o la seccion de experiencias destacadas en el inicio" highlight />
        <Flecha />
        <Nodo icon={Star} titulo="2. Explora las 9+ experiencias" descripcion="Safari Africano, Aurora Boreal, Crucero Mediterraneo, Ruta del Vino, Buceo, Trekking, Gastronomia, Yoga, Patagonia" />
        <Flecha />

        <div className="bg-[#00BCD4]/10 border-2 border-[#00BCD4]/30 rounded-xl p-4">
          <h4 className="font-bold text-[#00BCD4] mb-3">Tipos de experiencias disponibles:</h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2 text-sm">
            <div className="bg-white rounded-lg p-2 border">
              <p className="font-semibold text-slate-700">Aventura</p>
              <p className="text-xs text-slate-500">Safari, Trekking Everest, Patagonia</p>
            </div>
            <div className="bg-white rounded-lg p-2 border">
              <p className="font-semibold text-slate-700">Naturaleza</p>
              <p className="text-xs text-slate-500">Aurora Boreal, Buceo Arrecife</p>
            </div>
            <div className="bg-white rounded-lg p-2 border">
              <p className="font-semibold text-slate-700">Cultural/Relax</p>
              <p className="text-xs text-slate-500">Crucero, Ruta del Vino, Yoga, Gastronomia</p>
            </div>
          </div>
        </div>

        <Flecha />
        <Nodo icon={Heart} titulo="3. Selecciona experiencia y ve detalles" descripcion="Modal con descripcion completa, duracion, precio, ubicacion y que incluye la experiencia" />
        <Flecha />
        <Nodo icon={ShoppingCart} titulo="4. Agrega al carrito" descripcion="Se puede combinar con destinos en el mismo carrito para un viaje completo" highlight />
        <Flecha />

        <div className="bg-amber-50 border-2 border-amber-300 rounded-xl p-4 text-center">
          <Gift className="w-8 h-8 text-amber-600 mx-auto mb-2" />
          <h4 className="font-bold text-amber-800">Valor agregado para el negocio</h4>
          <p className="text-sm text-amber-600">Las experiencias tienen margenes de ganancia mas altos que los destinos base</p>
          <p className="text-xs text-amber-500 mt-1">Precio promedio: $15,000 - $95,000 MXN por experiencia</p>
        </div>

        <Flecha />
        <Nodo icon={CreditCard} titulo="5. Mismo flujo de pago" descripcion="Cupon, puntos, pago, confirmacion y acumulacion de puntos (igual que destinos)" />
        <Flecha />
        <Nodo icon={TrendingUp} titulo="6. Puntos acumulados" descripcion="Los puntos de experiencias se suman a los de destinos para subir de nivel de membresia" />
      </div>
    </div>
  )

  // ==================== PROGRAMA DE MEMBRESÍAS ====================
  const ProcesoMembresias = () => (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-slate-800">Programa de Membresias</h2>
        <p className="text-slate-500 mt-1">Estrategia de fidelizacion para mantener clientes recurrentes</p>
      </div>

      {/* Mecanica de puntos */}
      <div className="bg-gradient-to-r from-[#E91E8C]/10 to-[#8E44AD]/10 rounded-2xl p-6 border-2 border-[#E91E8C]/20">
        <h3 className="text-lg font-bold text-[#E91E8C] mb-4 text-center">MECANICA DE ACUMULACION DE PUNTOS</h3>
        <div className="flex flex-col md:flex-row items-center justify-center gap-4">
          <div className="bg-white rounded-xl p-4 border-2 border-slate-200 text-center">
            <DollarSign className="w-8 h-8 text-green-600 mx-auto mb-2" />
            <p className="font-bold text-slate-800">Cliente compra</p>
            <p className="text-sm text-slate-500">Cualquier destino o experiencia</p>
          </div>
          <ArrowRight className="w-6 h-6 text-[#E91E8C] hidden md:block" />
          <ArrowDown className="w-6 h-6 text-[#E91E8C] md:hidden" />
          <div className="bg-white rounded-xl p-4 border-2 border-[#E91E8C] text-center">
            <Award className="w-8 h-8 text-[#E91E8C] mx-auto mb-2" />
            <p className="font-bold text-slate-800">$1,000 MXN = 1 punto</p>
            <p className="text-sm text-slate-500">Se acumulan automaticamente</p>
          </div>
          <ArrowRight className="w-6 h-6 text-[#E91E8C] hidden md:block" />
          <ArrowDown className="w-6 h-6 text-[#E91E8C] md:hidden" />
          <div className="bg-white rounded-xl p-4 border-2 border-slate-200 text-center">
            <Gift className="w-8 h-8 text-[#8E44AD] mx-auto mb-2" />
            <p className="font-bold text-slate-800">Canjea puntos</p>
            <p className="text-sm text-slate-500">1 punto = $100 MXN de descuento</p>
          </div>
        </div>
      </div>

      {/* Niveles */}
      <h3 className="text-lg font-bold text-slate-700 text-center">NIVELES DE MEMBRESIA</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Silver */}
        <div className="bg-gradient-to-b from-slate-100 to-white rounded-2xl p-6 border-2 border-slate-300 relative">
          <div className="text-center mb-4">
            <span className="text-4xl">&#129352;</span>
            <h4 className="text-2xl font-bold text-slate-700 mt-2">Silver</h4>
            <p className="text-lg font-semibold text-[#E91E8C]">15 puntos</p>
            <p className="text-xs text-slate-500">= $15,000 MXN en compras</p>
          </div>
          <ul className="space-y-2 text-sm">
            {["5% descuento en destinos", "Atencion prioritaria", "Newsletter mensual", "Promociones especiales", "Sin costo de cancelacion"].map((b, i) => (
              <li key={i} className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-slate-500 flex-shrink-0" />
                <span className="text-slate-600">{b}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Gold */}
        <div className="bg-gradient-to-b from-yellow-50 to-white rounded-2xl p-6 border-2 border-yellow-400 relative ring-2 ring-yellow-400 ring-offset-2">
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-yellow-500 text-white px-4 py-1 rounded-full text-xs font-bold">MAS POPULAR</div>
          <div className="text-center mb-4">
            <span className="text-4xl">&#129351;</span>
            <h4 className="text-2xl font-bold text-yellow-700 mt-2">Gold</h4>
            <p className="text-lg font-semibold text-[#E91E8C]">50 puntos</p>
            <p className="text-xs text-slate-500">= $50,000 MXN en compras</p>
          </div>
          <ul className="space-y-2 text-sm">
            {["15% descuento en destinos", "Atencion VIP 24/7", "Upgrade de hotel (disp.)", "Acceso anticipado a ofertas", "Seguro de viaje basico", "Asesoria personalizada", "Cancelacion hasta 48hrs"].map((b, i) => (
              <li key={i} className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-yellow-600 flex-shrink-0" />
                <span className="text-slate-600">{b}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Premium */}
        <div className="bg-gradient-to-b from-purple-50 to-white rounded-2xl p-6 border-2 border-purple-400">
          <div className="text-center mb-4">
            <span className="text-4xl">&#128142;</span>
            <h4 className="text-2xl font-bold text-purple-700 mt-2">Premium</h4>
            <p className="text-lg font-semibold text-[#E91E8C]">110 puntos</p>
            <p className="text-xs text-slate-500">= $110,000 MXN en compras</p>
          </div>
          <ul className="space-y-2 text-sm">
            {["25% descuento en destinos", "Concierge personal 24/7", "Upgrade automatico suite", "Experiencias premium", "Seguro de viaje premium", "Tramitacion express gratis", "Lounge VIP aeropuertos", "Traslados privados", "Cancelacion gratuita", "1 viaje sorpresa anual"].map((b, i) => (
              <li key={i} className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-purple-600 flex-shrink-0" />
                <span className="text-slate-600">{b}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Ciclo de retencion */}
      <div className="bg-green-50 rounded-2xl p-6 border-2 border-green-200">
        <h3 className="text-lg font-bold text-green-700 mb-4 text-center">CICLO DE RETENCION Y FIDELIZACION</h3>
        <div className="flex flex-col md:flex-row items-center justify-center gap-3">
          {[
            { icon: ShoppingCart, text: "Cliente compra" },
            { icon: TrendingUp, text: "Gana puntos" },
            { icon: Award, text: "Sube de nivel" },
            { icon: Gift, text: "Obtiene beneficios" },
            { icon: Heart, text: "Se motiva a comprar mas" },
            { icon: Repeat, text: "Ciclo se repite" },
          ].map((paso, i) => (
            <div key={i} className="flex items-center gap-2">
              <div className="bg-white rounded-lg p-3 border border-green-300 text-center min-w-[100px]">
                <paso.icon className="w-5 h-5 text-green-600 mx-auto mb-1" />
                <p className="text-xs font-semibold text-green-800">{paso.text}</p>
              </div>
              {i < 5 && <ArrowRight className="w-4 h-4 text-green-400 hidden md:block flex-shrink-0" />}
              {i < 5 && <ArrowDown className="w-4 h-4 text-green-400 md:hidden" />}
            </div>
          ))}
        </div>
        <div className="mt-4 bg-white rounded-lg p-4 border border-green-200">
          <p className="text-sm text-green-700 text-center">
            <span className="font-bold">Regla de retencion:</span> El cliente debe hacer al menos 1 compra cada 6 meses para mantener su membresia activa. Esto incentiva compras recurrentes.
          </p>
        </div>
      </div>

      {/* Impacto en el negocio */}
      <div className="bg-[#8E44AD]/10 rounded-2xl p-6 border-2 border-[#8E44AD]/20">
        <h3 className="text-lg font-bold text-[#8E44AD] mb-4 text-center">IMPACTO EN EL NEGOCIO</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-white rounded-xl p-4 text-center border">
            <Repeat className="w-8 h-8 text-[#E91E8C] mx-auto mb-2" />
            <p className="font-bold text-slate-800 text-lg">+40%</p>
            <p className="text-xs text-slate-500">Tasa de recompra estimada</p>
          </div>
          <div className="bg-white rounded-xl p-4 text-center border">
            <DollarSign className="w-8 h-8 text-green-600 mx-auto mb-2" />
            <p className="font-bold text-slate-800 text-lg">+25%</p>
            <p className="text-xs text-slate-500">Incremento ticket promedio</p>
          </div>
          <div className="bg-white rounded-xl p-4 text-center border">
            <Users className="w-8 h-8 text-[#00BCD4] mx-auto mb-2" />
            <p className="font-bold text-slate-800 text-lg">-30%</p>
            <p className="text-xs text-slate-500">Reduccion churn rate</p>
          </div>
          <div className="bg-white rounded-xl p-4 text-center border">
            <Heart className="w-8 h-8 text-red-500 mx-auto mb-2" />
            <p className="font-bold text-slate-800 text-lg">+60%</p>
            <p className="text-xs text-slate-500">Satisfaccion del cliente</p>
          </div>
        </div>
      </div>
    </div>
  )

  // ==================== TRAMITES ====================
  const ProcesoTramites = () => (
    <div className="space-y-4">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-slate-800">Proceso de Tramites de Visas y Pasaportes</h2>
        <p className="text-slate-500 mt-1">Servicio complementario de alto valor agregado</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Visas */}
        <div className="space-y-3">
          <h3 className="text-lg font-bold text-[#E91E8C] flex items-center gap-2">
            <FileText className="w-5 h-5" /> Tramite de Visas
          </h3>
          <Nodo icon={Globe} titulo="1. Cliente necesita visa" descripcion="Para USA, Canada, UK, Australia, Schengen o Japon" highlight />
          <Flecha />
          <Nodo icon={FileText} titulo="2. Llena formulario en linea" descripcion="Nombre, pais destino, tipo de viaje, nacionalidad, fecha, email y telefono" />
          <Flecha />
          <Nodo icon={Headphones} titulo="3. Asesoria personalizada" descripcion="Mundo Travel contacta al cliente para guiarlo en el proceso" />
          <Flecha />
          <Nodo icon={FileText} titulo="4. Preparacion de documentos" descripcion="Se verifican requisitos: pasaporte vigente, fotos, comprobantes, itinerario" />
          <Flecha />
          <Nodo icon={Clock} titulo="5. Agendamiento de cita" descripcion="Se agenda cita en embajada/consulado correspondiente" />
          <Flecha />
          <Nodo icon={CheckCircle} titulo="6. Visa aprobada" descripcion="Cliente recibe su visa y puede viajar con paquetes de Mundo Travel" />

          <div className="bg-[#E91E8C]/10 border border-[#E91E8C]/20 rounded-lg p-3 mt-2">
            <p className="text-xs text-[#E91E8C] font-medium">Paises disponibles: USA, Canada, Reino Unido, Australia, Zona Schengen, Japon</p>
          </div>
        </div>

        {/* Pasaportes */}
        <div className="space-y-3">
          <h3 className="text-lg font-bold text-[#8E44AD] flex items-center gap-2">
            <Shield className="w-5 h-5" /> Tramite de Pasaportes
          </h3>
          <Nodo icon={Users} titulo="1. Cliente necesita pasaporte" descripcion="Puede ser para adulto o menor de edad" highlight />
          <Flecha />
          <Nodo icon={FileText} titulo="2. Llena formulario" descripcion="Nombre, CURP, fecha de nacimiento, tipo de pasaporte (3, 6 o 10 anos)" />
          <Flecha />
          <Nodo icon={DollarSign} titulo="3. Precios oficiales SRE" descripcion="3 anos: $1,345 MXN | 6 anos: $1,845 MXN | 10 anos: $2,840 MXN" />
          <Flecha />
          <Nodo icon={Gift} titulo="4. + Cargo por asesoria" descripcion="$500 MXN adicionales por asesoria y agendamiento de cita" />
          <Flecha />
          <Nodo icon={Clock} titulo="5. Agendamiento de cita SRE" descripcion="Se agenda cita en oficina de pasaportes de la Secretaria de Relaciones Exteriores" />
          <Flecha />
          <Nodo icon={CheckCircle} titulo="6. Pasaporte emitido" descripcion="Cliente recibe su pasaporte y puede comprar destinos internacionales" />

          <div className="bg-[#8E44AD]/10 border border-[#8E44AD]/20 rounded-lg p-3 mt-2">
            <p className="text-xs text-[#8E44AD] font-medium">Requisitos menores: Acta nacimiento, CURP, ID padres, presencia de ambos padres o carta notariada</p>
          </div>
        </div>
      </div>

      <div className="bg-amber-50 rounded-xl p-4 border border-amber-200 mt-4">
        <h4 className="font-bold text-amber-800 text-center mb-2">Valor para el negocio</h4>
        <p className="text-sm text-amber-700 text-center">Los tramites son un servicio de entrada que genera confianza y lleva al cliente a comprar destinos y experiencias. Un cliente que tramita su visa/pasaporte con Mundo Travel tiene un 70% mas de probabilidad de reservar un viaje.</p>
      </div>
    </div>
  )

  // ==================== GESTION ADMINISTRATIVA ====================
  const ProcesoAdmin = () => (
    <div className="space-y-4">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-slate-800">Proceso de Gestion Administrativa</h2>
        <p className="text-slate-500 mt-1">Flujo paso a paso de las operaciones diarias del administrador</p>
      </div>

      <div className="bg-white rounded-2xl shadow-xl p-6 md:p-10 overflow-x-auto">
        <div className="min-w-[700px]">
          <svg viewBox="0 0 800 1520" className="w-full" xmlns="http://www.w3.org/2000/svg">
            <rect width="800" height="1520" fill="#f8fafc" rx="16"/>

            {/* Definiciones */}
            <defs>
              <linearGradient id="gradAdmin" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#E91E8C"/>
                <stop offset="100%" stopColor="#8E44AD"/>
              </linearGradient>
              <marker id="flechaAbajo" viewBox="0 0 10 10" refX="5" refY="10" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 0 L 5 10 L 10 0 z" fill="#475569"/>
              </marker>
              <marker id="flechaRosa" viewBox="0 0 10 10" refX="5" refY="10" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 0 L 5 10 L 10 0 z" fill="#E91E8C"/>
              </marker>
            </defs>

            {/* PASO 1: Login */}
            <rect x="200" y="20" width="400" height="55" rx="12" fill="url(#gradAdmin)"/>
            <text x="295" y="43" fill="white" fontWeight="bold" fontSize="14">1. ADMIN INICIA SESION</text>
            <text x="265" y="62" fill="white" fontSize="10" opacity="0.8">sanchez.jimenez.kaled29@gmail.com / admin123</text>
            <line x1="400" y1="75" x2="400" y2="100" stroke="#475569" strokeWidth="2" markerEnd="url(#flechaAbajo)"/>
            <text x="410" y="93" fill="#94a3b8" fontSize="9">Credenciales validadas</text>

            {/* PASO 2: Dashboard */}
            <rect x="200" y="105" width="400" height="55" rx="12" fill="#E91E8C"/>
            <text x="300" y="128" fill="white" fontWeight="bold" fontSize="14">2. REVISA EL DASHBOARD</text>
            <text x="240" y="147" fill="white" fontSize="10" opacity="0.8">Ventas, reservas, usuarios activos, graficas</text>
            <line x1="400" y1="160" x2="400" y2="190" stroke="#475569" strokeWidth="2" markerEnd="url(#flechaAbajo)"/>
            <text x="410" y="180" fill="#94a3b8" fontSize="9">Identifica areas a gestionar</text>

            {/* DECISION 1 */}
            <polygon points="400,195 530,235 400,275 270,235" fill="white" stroke="#E91E8C" strokeWidth="2"/>
            <text x="315" y="232" fill="#1e293b" fontSize="10" fontWeight="bold">Actualizar</text>
            <text x="320" y="244" fill="#1e293b" fontSize="10" fontWeight="bold">catalogo?</text>
            <text x="540" y="240" fill="#4CAF50" fontSize="10" fontWeight="bold">No &rarr; Paso 7</text>
            <text x="215" y="240" fill="#E91E8C" fontSize="10" fontWeight="bold">Si</text>
            <line x1="400" y1="275" x2="400" y2="305" stroke="#E91E8C" strokeWidth="2" markerEnd="url(#flechaRosa)"/>

            {/* PASO 3: Destinos */}
            <rect x="200" y="310" width="400" height="55" rx="12" fill="#00BCD4"/>
            <text x="290" y="333" fill="white" fontWeight="bold" fontSize="14">3. GESTIONA DESTINOS</text>
            <text x="230" y="352" fill="white" fontSize="10" opacity="0.8">Ver 15+ destinos, buscar, agregar, editar, eliminar</text>
            <line x1="400" y1="365" x2="400" y2="395" stroke="#475569" strokeWidth="2" markerEnd="url(#flechaAbajo)"/>

            {/* PASO 4: Experiencias */}
            <rect x="200" y="400" width="400" height="55" rx="12" fill="#8E44AD"/>
            <text x="275" y="423" fill="white" fontWeight="bold" fontSize="14">4. GESTIONA EXPERIENCIAS</text>
            <text x="240" y="442" fill="white" fontSize="10" opacity="0.8">Ver 9+ experiencias, agregar, editar, eliminar</text>
            <line x1="400" y1="455" x2="400" y2="485" stroke="#475569" strokeWidth="2" markerEnd="url(#flechaAbajo)"/>

            {/* PASO 5: Precios */}
            <rect x="200" y="490" width="400" height="55" rx="12" fill="#795548"/>
            <text x="300" y="513" fill="white" fontWeight="bold" fontSize="14">5. AJUSTA PRECIOS</text>
            <text x="230" y="532" fill="white" fontSize="10" opacity="0.8">Modifica precios, temporada, margenes de ganancia</text>
            <line x1="400" y1="545" x2="400" y2="575" stroke="#475569" strokeWidth="2" markerEnd="url(#flechaAbajo)"/>

            {/* PASO 6: Ofertas */}
            <rect x="200" y="580" width="400" height="55" rx="12" fill="#FF5722"/>
            <text x="270" y="603" fill="white" fontWeight="bold" fontSize="14">6. CREA OFERTAS Y CUPONES</text>
            <text x="215" y="622" fill="white" fontSize="10" opacity="0.8">MUNDOTRAVEL20 (20%), VERANO2025 (15%), PRIMERAVEZ (10%)</text>
            <line x1="400" y1="635" x2="400" y2="665" stroke="#475569" strokeWidth="2" markerEnd="url(#flechaAbajo)"/>
            <text x="410" y="655" fill="#94a3b8" fontSize="9">Catalogo actualizado</text>

            {/* DECISION 2 */}
            <polygon points="400,670 530,710 400,750 270,710" fill="white" stroke="#FF9800" strokeWidth="2"/>
            <text x="325" y="707" fill="#1e293b" fontSize="10" fontWeight="bold">Reservas</text>
            <text x="320" y="719" fill="#1e293b" fontSize="10" fontWeight="bold">pendientes?</text>
            <text x="540" y="715" fill="#4CAF50" fontSize="10" fontWeight="bold">No &rarr; Paso 10</text>
            <text x="215" y="715" fill="#E91E8C" fontSize="10" fontWeight="bold">Si</text>
            <line x1="400" y1="750" x2="400" y2="780" stroke="#E91E8C" strokeWidth="2" markerEnd="url(#flechaRosa)"/>

            {/* PASO 7: Reservas */}
            <rect x="200" y="785" width="400" height="55" rx="12" fill="#FF9800"/>
            <text x="290" y="808" fill="white" fontWeight="bold" fontSize="14">7. REVISA RESERVAS</text>
            <text x="225" y="827" fill="white" fontSize="10" opacity="0.8">Confirmadas, pendientes, canceladas - cambiar estado</text>
            <line x1="400" y1="840" x2="400" y2="870" stroke="#475569" strokeWidth="2" markerEnd="url(#flechaAbajo)"/>

            {/* PASO 8: Usuarios */}
            <rect x="200" y="875" width="400" height="55" rx="12" fill="#4CAF50"/>
            <text x="280" y="898" fill="white" fontWeight="bold" fontSize="14">8. GESTIONA USUARIOS</text>
            <text x="225" y="917" fill="white" fontSize="10" opacity="0.8">Membresia, puntos, ultima compra, estado activo</text>
            <line x1="400" y1="930" x2="400" y2="960" stroke="#475569" strokeWidth="2" markerEnd="url(#flechaAbajo)"/>

            {/* PASO 9: Pagos */}
            <rect x="200" y="965" width="400" height="55" rx="12" fill="#607D8B"/>
            <text x="305" y="988" fill="white" fontWeight="bold" fontSize="14">9. REVISA PAGOS</text>
            <text x="230" y="1007" fill="white" fontSize="10" opacity="0.8">Transacciones, ingresos, pendientes, reembolsos</text>
            <line x1="400" y1="1020" x2="400" y2="1050" stroke="#475569" strokeWidth="2" markerEnd="url(#flechaAbajo)"/>
            <text x="410" y="1040" fill="#94a3b8" fontSize="9">Ventas y clientes al dia</text>

            {/* DECISION 3 */}
            <polygon points="400,1055 530,1095 400,1135 270,1095" fill="white" stroke="#2196F3" strokeWidth="2"/>
            <text x="335" y="1092" fill="#1e293b" fontSize="10" fontWeight="bold">Lanzar</text>
            <text x="325" y="1104" fill="#1e293b" fontSize="10" fontWeight="bold">campanas?</text>
            <text x="540" y="1100" fill="#4CAF50" fontSize="10" fontWeight="bold">No &rarr; Paso 12</text>
            <text x="215" y="1100" fill="#E91E8C" fontSize="10" fontWeight="bold">Si</text>
            <line x1="400" y1="1135" x2="400" y2="1165" stroke="#E91E8C" strokeWidth="2" markerEnd="url(#flechaRosa)"/>

            {/* PASO 10: Publicidad */}
            <rect x="200" y="1170" width="400" height="55" rx="12" fill="#2196F3"/>
            <text x="275" y="1193" fill="white" fontWeight="bold" fontSize="14">10. GESTIONA PUBLICIDAD</text>
            <text x="230" y="1212" fill="white" fontSize="10" opacity="0.8">Campanas, presupuestos, rendimiento, activar/desactivar</text>
            <line x1="400" y1="1225" x2="400" y2="1255" stroke="#475569" strokeWidth="2" markerEnd="url(#flechaAbajo)"/>

            {/* PASO 11: Reportes */}
            <rect x="200" y="1260" width="400" height="55" rx="12" fill="#9C27B0"/>
            <text x="290" y="1283" fill="white" fontWeight="bold" fontSize="14">11. GENERA REPORTES</text>
            <text x="230" y="1302" fill="white" fontSize="10" opacity="0.8">Ventas mensuales, usuarios, destinos populares, membresias</text>
            <line x1="400" y1="1315" x2="400" y2="1345" stroke="#475569" strokeWidth="2" markerEnd="url(#flechaAbajo)"/>
            <text x="410" y="1335" fill="#94a3b8" fontSize="9">Datos analizados</text>

            {/* PASO 12: Ciclo */}
            <rect x="150" y="1350" width="500" height="65" rx="12" fill="url(#gradAdmin)"/>
            <text x="230" y="1375" fill="white" fontWeight="bold" fontSize="14">12. TOMA DECISIONES Y REPITE CICLO</text>
            <text x="195" y="1400" fill="white" fontSize="10" opacity="0.8">Decide que promover, que precios ajustar, que campanas lanzar</text>

            {/* Flecha de retorno al dashboard */}
            <line x1="150" y1="1382" x2="100" y2="1382" stroke="#E91E8C" strokeWidth="2"/>
            <line x1="100" y1="1382" x2="100" y2="130" stroke="#E91E8C" strokeWidth="2" strokeDasharray="6"/>
            <line x1="100" y1="130" x2="200" y2="130" stroke="#E91E8C" strokeWidth="2" markerEnd="url(#flechaRosa)"/>
            <text x="40" y="750" fill="#E91E8C" fontSize="10" fontWeight="bold" transform="rotate(-90, 40, 750)">Repite el ciclo diariamente</text>

            {/* Resumen */}
            <rect x="150" y="1440" width="500" height="60" rx="12" fill="#0f172a"/>
            <text x="230" y="1465" fill="white" fontWeight="bold" fontSize="12">CICLO DIARIO: Dashboard &rarr; Catalogo &rarr; Reservas</text>
            <text x="230" y="1485" fill="#94a3b8" fontSize="11">&rarr; Clientes &rarr; Marketing &rarr; Reportes &rarr; Decisiones</text>
          </svg>
        </div>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-800 via-slate-900 to-slate-800 text-white py-8 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">Mapa de Procesos de Negocio</h1>
          <p className="text-slate-300">Mundo Travel by Mundo Visas</p>
        </div>
      </div>

      {/* Tabs de navegacion */}
      <div className="sticky top-0 z-40 bg-white border-b shadow-sm">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex gap-1 overflow-x-auto py-3 scrollbar-hide">
            {vistas.map((vista) => (
              <button
                key={vista.id}
                onClick={() => setVistaActual(vista.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${
                  vistaActual === vista.id
                    ? "bg-gradient-to-r from-[#E91E8C] to-[#8E44AD] text-white shadow-md"
                    : "text-slate-600 hover:bg-slate-100"
                }`}
              >
                <vista.icon className="w-4 h-4" />
                {vista.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Contenido */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        {vistaActual === "general" && <ProcesoGeneral />}
        {vistaActual === "venta-destinos" && <VentaDestinos />}
        {vistaActual === "venta-experiencias" && <VentaExperiencias />}
        {vistaActual === "membresias" && <ProcesoMembresias />}
        {vistaActual === "tramites" && <ProcesoTramites />}
        {vistaActual === "admin" && <ProcesoAdmin />}
      </div>
    </div>
  )
}
