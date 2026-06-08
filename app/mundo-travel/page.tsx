"use client"

import type React from "react"

import { useState, memo, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  MapPin,
  Calendar,
  Users,
  Star,
  Heart,
  ShoppingCart,
  Menu,
  X,
  Search,
  Filter,
  Globe,
  Plane,
  Briefcase,
  TrendingUp,
  DollarSign,
  LogOut,
  Home,
  Tag,
  CreditCard,
  FileText,
  ChevronDown,
  Edit,
  Trash2,
  Plus,
  Check,
  Mail,
  Phone,
  MapPinIcon,
  Download,
  BarChart3,
  PieChart,
  Save,
  XCircle,
  AlertCircle,
  Calculator,
  Clock,
  Percent,
  UserCheck,
  User as UserIcon,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react"
import Image from "next/image"
import dynamic from "next/dynamic"
import { loginUser, registerUser, generate2FACode, verify2FACode, ensureAdminExists } from "@/lib/auth"
import type { SessionUser } from "@/lib/auth"
import {
  getCurrentUser, saveCurrentUser, clearCurrentUser,
  getCart, saveCart, clearCart,
  addReserva, type CartItem as StoredCartItem, type Reserva as StoredReserva,
} from "@/lib/storage"

const AdminModule = dynamic(() => import("@/components/admin-module"), { ssr: false })
const TramitesModule = dynamic(() => import("@/components/tramites-module"), { ssr: false })
const CheckoutModule = dynamic(() => import("@/components/checkout-module"), { ssr: false })
const ChatbotWidget = dynamic(() => import("@/components/chatbot-module"), { ssr: false })
const UserDashboard = dynamic(() => import("@/components/user-dashboard"), { ssr: false })

// ==================== HELPER PARA FORMATO DE NUMEROS ====================
function formatNum(n: number): string {
  return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',')
}

// ==================== TIPOS DE DATOS ====================
interface Destino {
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

interface Experiencia {
  id: number
  nombre: string
  tipo: string
  precio: number
  imagen: string
  descripcion: string
  duracion: string
  rating: number
}

interface UserData {
  id?: string
  email: string
  nombre: string
  telefono?: string
  rol: "cliente" | "admin"
  puntos?: number
  membresia?: string
}

// ==================== DATOS DE DESTINOS (15) ====================
const destinosIniciales: Destino[] = [
  {
    id: 1,
    nombre: "París",
    pais: "Francia",
    precio: 25000,
    imagen: "/paris-eiffel-tower-romantic-sunset-france-travel.jpg",
    descripcion: "La ciudad del amor te espera con la Torre Eiffel, el Louvre y los Campos Elíseos",
    duracion: "7 días / 6 noches",
    rating: 4.9,
    incluye: ["Vuelo redondo", "Hotel 4 estrellas", "Desayunos", "Tours guiados"],
  },
  {
    id: 2,
    nombre: "Tokio",
    pais: "Japón",
    precio: 35000,
    imagen: "/tokyo-japan-neon-lights-shibuya-night-cityscape.jpg",
    descripcion: "Descubre la perfecta mezcla entre tradición y tecnología en la capital japonesa",
    duracion: "10 días / 9 noches",
    rating: 4.8,
    incluye: ["Vuelo redondo", "Hotel céntrico", "JR Pass", "Guía en español"],
  },
  {
    id: 3,
    nombre: "Cancún",
    pais: "México",
    precio: 15000,
    imagen: "/cancun-mexico-turquoise-beach-caribbean-paradise-r.jpg",
    descripcion: "Playas de ensueño, aguas turquesas y la mejor vida nocturna del Caribe",
    duracion: "5 días / 4 noches",
    rating: 4.7,
    incluye: ["Vuelo redondo", "Hotel todo incluido", "Traslados", "Actividades acuáticas"],
  },
  {
    id: 4,
    nombre: "Roma",
    pais: "Italia",
    precio: 28000,
    imagen: "/rome-italy-colosseum-ancient-ruins-sunset-golden-h.jpg",
    descripcion: "Viaja en el tiempo visitando el Coliseo, el Vaticano y la Fontana di Trevi",
    duracion: "8 días / 7 noches",
    rating: 4.9,
    incluye: ["Vuelo redondo", "Hotel boutique", "Desayunos italianos", "Tours arqueológicos"],
  },
  {
    id: 5,
    nombre: "Bali",
    pais: "Indonesia",
    precio: 32000,
    imagen: "/bali-indonesia-tropical-temple-rice-terraces-jungl.jpg",
    descripcion: "Templos sagrados, arrozales infinitos y playas paradisíacas te esperan",
    duracion: "12 días / 11 noches",
    rating: 4.8,
    incluye: ["Vuelo redondo", "Villa privada", "Desayunos", "Spa y yoga"],
  },
  {
    id: 6,
    nombre: "Nueva York",
    pais: "Estados Unidos",
    precio: 22000,
    imagen: "/new-york-manhattan-skyline-statue-of-liberty-sunse.jpg",
    descripcion: "La Gran Manzana con sus icónicos rascacielos, Broadway y la Estatua de la Libertad",
    duracion: "6 días / 5 noches",
    rating: 4.7,
    incluye: ["Vuelo redondo", "Hotel Manhattan", "New York Pass", "Tours opcionales"],
  },
  {
    id: 7,
    nombre: "Maldivas",
    pais: "Maldivas",
    precio: 45000,
    imagen: "/maldives-overwater-bungalow-crystal-blue-ocean-par.jpg",
    descripcion: "Bungalows sobre el agua cristalina en el paraíso tropical más exclusivo",
    duracion: "8 días / 7 noches",
    rating: 5.0,
    incluye: ["Vuelo redondo", "Water villa", "Todo incluido", "Snorkel y buceo"],
  },
  {
    id: 8,
    nombre: "Machu Picchu",
    pais: "Perú",
    precio: 18000,
    imagen: "/machu-picchu-peru-ancient-inca-ruins-mountains-fog.jpg",
    descripcion: "La ciudadela inca entre las nubes, una de las maravillas del mundo",
    duracion: "6 días / 5 noches",
    rating: 4.9,
    incluye: ["Vuelo redondo", "Hoteles en Cusco y Aguas Calientes", "Tren a Machu Picchu", "Guía experto"],
  },
  {
    id: 9,
    nombre: "Dubai",
    pais: "Emiratos Árabes",
    precio: 38000,
    imagen: "/dubai-burj-khalifa-skyline-luxury-desert-modern-ci.jpg",
    descripcion: "Lujo y modernidad en el desierto con el Burj Khalifa y islas artificiales",
    duracion: "7 días / 6 noches",
    rating: 4.8,
    incluye: ["Vuelo redondo", "Hotel 5 estrellas", "Safari desértico", "Tours de lujo"],
  },
  {
    id: 10,
    nombre: "Santorini",
    pais: "Grecia",
    precio: 30000,
    imagen: "/santorini-greece-white-houses-blue-domes-sunset-ro.jpg",
    descripcion: "Casas blancas con cúpulas azules y las puestas de sol más románticas del mundo",
    duracion: "7 días / 6 noches",
    rating: 4.9,
    incluye: ["Vuelo redondo", "Hotel con vista al mar", "Desayunos griegos", "Tour de viñedos"],
  },
  {
    id: 11,
    nombre: "Barcelona",
    pais: "España",
    precio: 26000,
    imagen: "/barcelona-spain-sagrada-familia-gaudi-mediterranea.jpg",
    descripcion: "Arte de Gaudí, playas mediterráneas y la mejor gastronomía catalana",
    duracion: "8 días / 7 noches",
    rating: 4.8,
    incluye: ["Vuelo redondo", "Hotel en Las Ramblas", "Desayunos", "Tours culturales"],
  },
  {
    id: 12,
    nombre: "Islandia",
    pais: "Islandia",
    precio: 40000,
    imagen: "/iceland-northern-lights-aurora-borealis-landscape-.jpg",
    descripcion: "Auroras boreales, géiseres y cascadas en la tierra de hielo y fuego",
    duracion: "10 días / 9 noches",
    rating: 4.9,
    incluye: ["Vuelo redondo", "Hotel y cabañas", "Renta de auto", "Tour de auroras boreales"],
  },
  {
    id: 13,
    nombre: "Río de Janeiro",
    pais: "Brasil",
    precio: 20000,
    imagen: "/rio-de-janeiro-brazil-christ-redeemer-copacabana-b.jpg",
    descripcion: "El Cristo Redentor, Copacabana y el carnaval más grande del mundo",
    duracion: "7 días / 6 noches",
    rating: 4.7,
    incluye: ["Vuelo redondo", "Hotel en Copacabana", "Desayunos", "Tours por la ciudad"],
  },
  {
    id: 14,
    nombre: "Londres",
    pais: "Reino Unido",
    precio: 27000,
    imagen: "/london-big-ben-tower-bridge-thames-river-sunset.jpg",
    descripcion: "Historia, cultura y modernidad con el Big Ben, Buckingham Palace y museos de clase mundial",
    duracion: "7 días / 6 noches",
    rating: 4.8,
    incluye: ["Vuelo redondo", "Hotel céntrico", "London Pass", "Tours en español"],
  },
  {
    id: 15,
    nombre: "Phuket",
    pais: "Tailandia",
    precio: 28000,
    imagen: "/phuket-thailand-tropical-beach-paradise-phi-phi-is.jpg",
    descripcion: "Playas tropicales, templos budistas y la hospitalidad tailandesa",
    duracion: "10 días / 9 noches",
    rating: 4.7,
    incluye: ["Vuelo redondo", "Resort en la playa", "Desayunos", "Tours a islas"],
  },
]

// ==================== DATOS DE EXPERIENCIAS (9) ====================
const experienciasIniciales: Experiencia[] = [
  {
    id: 1,
    nombre: "Safari en África",
    tipo: "Aventura",
    precio: 42000,
    imagen: "/safari-africa-lions-wildlife-savanna-adventure-ken.jpg",
    descripcion: "Observa los Cinco Grandes en su hábitat natural en Kenya y Tanzania",
    duracion: "10 días",
    rating: 5.0,
  },
  {
    id: 2,
    nombre: "Auroras Boreales",
    tipo: "Naturaleza",
    precio: 35000,
    imagen: "/northern-lights-aurora-borealis-norway-night-sky-s.jpg",
    descripcion: "Caza las luces del norte en Noruega con expertos astrofotógrafos",
    duracion: "7 días",
    rating: 4.9,
  },
  {
    id: 3,
    nombre: "Crucero Mediterráneo",
    tipo: "Relajación",
    precio: 38000,
    imagen: "/mediterranean-cruise-ship-luxury-ocean-greek-islan.jpg",
    descripcion: "Navega por el Mediterráneo visitando 7 países en un crucero de lujo",
    duracion: "14 días",
    rating: 4.8,
  },
  {
    id: 4,
    nombre: "Ruta del Vino en Toscana",
    tipo: "Gastronomía",
    precio: 28000,
    imagen: "/tuscany-wine-vineyards-italy-countryside-sunset-ro.jpg",
    descripcion: "Degusta los mejores vinos italianos mientras recorres viñedos centenarios",
    duracion: "8 días",
    rating: 4.9,
  },
  {
    id: 5,
    nombre: "Buceo en Gran Barrera",
    tipo: "Aventura Acuática",
    precio: 45000,
    imagen: "/great-barrier-reef-diving-coral-colorful-fish-aust.jpg",
    descripcion: "Explora el arrecife de coral más grande del mundo en Australia",
    duracion: "10 días",
    rating: 5.0,
  },
  {
    id: 6,
    nombre: "Trekking al Everest",
    tipo: "Aventura Extrema",
    precio: 50000,
    imagen: "/everest-base-camp-trek-himalayas-nepal-mountains-s.jpg",
    descripcion: "Alcanza el campamento base del monte más alto del mundo",
    duracion: "15 días",
    rating: 4.9,
  },
  {
    id: 7,
    nombre: "Tour Gastronómico Japón",
    tipo: "Gastronomía",
    precio: 38000,
    imagen: "/japan-food-sushi-ramen-tokyo-cuisine-street-market.jpg",
    descripcion: "Descubre la auténtica cocina japonesa de la mano de chefs locales",
    duracion: "10 días",
    rating: 4.8,
  },
  {
    id: 8,
    nombre: "Yoga y Meditación en India",
    tipo: "Bienestar",
    precio: 22000,
    imagen: "/india-yoga-meditation-retreat-spiritual-temple-ris.jpg",
    descripcion: "Retiro espiritual en ashrams tradicionales de Rishikesh",
    duracion: "12 días",
    rating: 4.7,
  },
  {
    id: 9,
    nombre: "Aventura en la Patagonia",
    tipo: "Aventura",
    precio: 35000,
    imagen: "/patagonia-mountains-glaciers-hiking-argentina-chil.jpg",
    descripcion: "Glaciares, montañas y lagos en el fin del mundo argentino-chileno",
    duracion: "12 días",
    rating: 4.9,
  },
]

// ==================== COMPONENTES DE FORMULARIOS ====================
const LoginForm = memo(({ onLogin2FAComplete }: { onLogin2FAComplete: (user: SessionUser) => void }) => {
  // Paso 1: credenciales  |  Paso 2: código 2FA
  const [step, setStep] = useState<"credentials" | "twofa">("credentials")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [twoFACode, setTwoFACode] = useState("")
  const [pendingUser, setPendingUser] = useState<SessionUser | null>(null)
  const [simulatedCode, setSimulatedCode] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)
  const [resendCooldown, setResendCooldown] = useState(0)

  // Cooldown de reenvío
  useEffect(() => {
    if (resendCooldown <= 0) return
    const t = setTimeout(() => setResendCooldown((c) => c - 1), 1000)
    return () => clearTimeout(t)
  }, [resendCooldown])

  const handleCredentials = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setLoading(true)
    const result = await loginUser(email, password)
    setLoading(false)
    if (!result.ok) {
      setError(result.error)
      return
    }
    // Credenciales válidas: generar y "enviar" código 2FA
    const code = generate2FACode(email)
    setSimulatedCode(code) // En producción real: solo se envía por email, nunca se muestra aquí
    setPendingUser(result.user)
    setStep("twofa")
    setResendCooldown(60)
  }

  const handleTwoFA = (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    const check = verify2FACode(email, twoFACode)
    if (!check.ok) {
      setError(check.error ?? "Código incorrecto.")
      return
    }
    if (pendingUser) onLogin2FAComplete(pendingUser)
  }

  const handleResend = () => {
    if (resendCooldown > 0) return
    const code = generate2FACode(email)
    setSimulatedCode(code)
    setResendCooldown(60)
    setError("")
  }

  if (step === "twofa") {
    return (
      <form onSubmit={handleTwoFA} className="space-y-6">
        {/* Banner informativo del 2FA */}
        <div className="bg-[#E91E8C]/5 border border-[#E91E8C]/20 rounded-xl p-4 flex items-start gap-3">
          <Mail className="w-5 h-5 text-[#E91E8C] shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-semibold text-slate-800">Verificación en dos pasos</p>
            <p className="text-xs text-slate-500 mt-0.5">
              Hemos enviado un código de 6 dígitos a{" "}
              <span className="font-medium text-slate-700">{email}</span>
            </p>
          </div>
        </div>

        {/* Simulación: mostrar el código generado (solo en entorno demo) */}
        <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 text-center">
          <p className="text-xs text-amber-700 font-medium mb-1">Simulación — código generado:</p>
          <p className="font-mono text-2xl font-bold tracking-[0.4em] text-amber-800">
            {simulatedCode}
          </p>
          <p className="text-xs text-amber-600 mt-1">
            En producción real este código solo llega al correo del usuario.
          </p>
        </div>

        <div>
          <Label htmlFor="twofa-code" className="text-slate-700 font-medium">
            Código de verificación
          </Label>
          <Input
            id="twofa-code"
            type="text"
            inputMode="numeric"
            pattern="\d{6}"
            maxLength={6}
            placeholder="000000"
            value={twoFACode}
            onChange={(e) => setTwoFACode(e.target.value.replace(/\D/g, "").slice(0, 6))}
            className="mt-2 text-center text-2xl font-mono tracking-[0.4em] border-2 border-[#00BCD4]/30 focus:border-[#E91E8C] transition-all"
            required
            autoFocus
          />
        </div>

        {error && (
          <div className="flex items-center gap-2 text-red-600 text-sm bg-red-50 border border-red-200 rounded-lg px-3 py-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            {error}
          </div>
        )}

        <Button
          type="submit"
          className="w-full bg-gradient-to-r from-[#E91E8C] via-[#8E44AD] to-[#00BCD4] text-white font-bold py-6 rounded-xl hover:opacity-90 transition-all duration-300 shadow-lg"
        >
          <UserCheck className="w-4 h-4 mr-2" />
          Verificar y entrar
        </Button>

        <div className="flex items-center justify-between text-sm text-slate-500">
          <button
            type="button"
            onClick={() => { setStep("credentials"); setError(""); setTwoFACode("") }}
            className="hover:text-slate-800 transition-colors"
          >
            Cambiar correo
          </button>
          <button
            type="button"
            onClick={handleResend}
            disabled={resendCooldown > 0}
            className={`transition-colors ${resendCooldown > 0 ? "opacity-40 cursor-not-allowed" : "hover:text-[#E91E8C]"}`}
          >
            {resendCooldown > 0 ? `Reenviar en ${resendCooldown}s` : "Reenviar código"}
          </button>
        </div>
      </form>
    )
  }

  return (
    <form onSubmit={handleCredentials} className="space-y-6">
      <div>
        <Label htmlFor="login-email" className="text-slate-700 font-medium">
          Correo electrónico
        </Label>
        <Input
          id="login-email"
          type="email"
          placeholder="tu@email.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="mt-2 border-2 border-[#00BCD4]/30 focus:border-[#E91E8C] transition-all"
          required
        />
      </div>
      <div>
        <Label htmlFor="login-password" className="text-slate-700 font-medium">
          Contraseña
        </Label>
        <Input
          id="login-password"
          type="password"
          placeholder="••••••••"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="mt-2 border-2 border-[#00BCD4]/30 focus:border-[#E91E8C] transition-all"
          required
        />
      </div>

      {error && (
        <div className="flex items-center gap-2 text-red-600 text-sm bg-red-50 border border-red-200 rounded-lg px-3 py-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          {error}
        </div>
      )}

      <div className="bg-slate-50 p-4 rounded-lg border border-slate-200 text-xs text-slate-500 space-y-1">
        <p className="font-semibold text-slate-600 text-sm">Credenciales de prueba:</p>
        <p><strong>Admin:</strong> admin@mundotravel.com / admin123</p>
        <p><strong>Cliente:</strong> crea una cuenta nueva con el formulario de registro.</p>
      </div>

      <Button
        type="submit"
        disabled={loading}
        className="w-full bg-gradient-to-r from-[#E91E8C] via-[#8E44AD] to-[#00BCD4] text-white font-bold py-6 rounded-xl hover:opacity-90 transition-all duration-300 transform hover:scale-105 shadow-lg disabled:opacity-60 disabled:scale-100"
      >
        {loading ? "Verificando..." : "Continuar"}
      </Button>
    </form>
  )
})
LoginForm.displayName = "LoginForm"

// ==================== COMPONENTE DE REGISTRO ====================
const RegisterForm = memo(function RegisterForm({
  onRegisterComplete,
}: {
  onRegisterComplete: (user: SessionUser) => void
}) {
  const [formData, setFormData] = useState({ nombre: "", email: "", password: "", confirmPassword: "", telefono: "" })
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)
  const [passwordStrength, setPasswordStrength] = useState(0)

  const calcStrength = (p: string) => {
    let s = 0
    if (p.length >= 6) s++
    if (p.length >= 10) s++
    if (/[A-Z]/.test(p)) s++
    if (/[0-9]/.test(p)) s++
    if (/[^A-Za-z0-9]/.test(p)) s++
    return s
  }

  const strengthLabel = ["", "Muy débil", "Débil", "Regular", "Fuerte", "Muy fuerte"]
  const strengthColor = ["", "bg-red-400", "bg-orange-400", "bg-yellow-400", "bg-green-400", "bg-green-600"]

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    if (formData.password !== formData.confirmPassword) {
      setError("Las contraseñas no coinciden.")
      return
    }
    setLoading(true)
    const result = await registerUser({
      nombre: formData.nombre,
      email: formData.email,
      password: formData.password,
      telefono: formData.telefono,
    })
    setLoading(false)
    if (!result.ok) {
      setError(result.error)
      return
    }
    onRegisterComplete(result.user)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <Label className="text-slate-700 font-medium">Nombre completo</Label>
        <Input
          type="text"
          placeholder="Juan Pérez"
          value={formData.nombre}
          onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
          className="mt-2 border-2 border-[#00BCD4]/30 focus:border-[#E91E8C] transition-all"
          required
        />
      </div>
      <div>
        <Label className="text-slate-700 font-medium">Correo electrónico</Label>
        <Input
          type="email"
          placeholder="tu@email.com"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          className="mt-2 border-2 border-[#00BCD4]/30 focus:border-[#E91E8C] transition-all"
          required
        />
      </div>
      <div>
        <Label className="text-slate-700 font-medium">
          Teléfono <span className="text-[#E91E8C]">*</span>
        </Label>
        <div className="relative mt-2">
          <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <Input
            type="tel"
            placeholder="+52 55 1234 5678"
            value={formData.telefono}
            onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
            className="pl-9 border-2 border-[#00BCD4]/30 focus:border-[#E91E8C] transition-all"
            required
          />
        </div>
        <p className="text-xs text-slate-400 mt-1">Formato: +52 55 1234 5678</p>
      </div>
      <div>
        <Label className="text-slate-700 font-medium">Contraseña</Label>
        <Input
          type="password"
          placeholder="Mínimo 6 caracteres"
          value={formData.password}
          onChange={(e) => {
            setFormData({ ...formData, password: e.target.value })
            setPasswordStrength(calcStrength(e.target.value))
          }}
          className="mt-2 border-2 border-[#00BCD4]/30 focus:border-[#E91E8C] transition-all"
          required
        />
        {formData.password && (
          <div className="mt-2 space-y-1">
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((i) => (
                <div
                  key={i}
                  className={`h-1.5 flex-1 rounded-full transition-colors ${i <= passwordStrength ? strengthColor[passwordStrength] : "bg-slate-200"}`}
                />
              ))}
            </div>
            <p className={`text-xs ${passwordStrength >= 4 ? "text-green-600" : "text-slate-500"}`}>
              {strengthLabel[passwordStrength]}
            </p>
          </div>
        )}
      </div>
      <div>
        <Label className="text-slate-700 font-medium">Confirmar contraseña</Label>
        <Input
          type="password"
          placeholder="Repite tu contraseña"
          value={formData.confirmPassword}
          onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
          className="mt-2 border-2 border-[#00BCD4]/30 focus:border-[#E91E8C] transition-all"
          required
        />
      </div>

      {error && (
        <div className="flex items-center gap-2 text-red-600 text-sm bg-red-50 border border-red-200 rounded-lg px-3 py-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          {error}
        </div>
      )}

      <div className="bg-gradient-to-r from-[#E91E8C]/10 to-[#00BCD4]/10 p-4 rounded-xl border border-[#E91E8C]/20">
        <p className="text-sm text-slate-600 text-center">
          <Star className="w-4 h-4 inline-block text-[#E91E8C] mr-1" />
          Al registrarte comenzarás sin membresía. Acumula puntos con tus compras para desbloquear beneficios.
        </p>
      </div>

      <Button
        type="submit"
        disabled={loading}
        className="w-full bg-gradient-to-r from-[#E91E8C] via-[#8E44AD] to-[#00BCD4] text-white font-bold py-6 rounded-xl hover:opacity-90 transition-all duration-300 transform hover:scale-105 shadow-lg disabled:opacity-60 disabled:scale-100"
      >
        {loading ? "Creando cuenta..." : "Crear Cuenta"}
      </Button>
    </form>
  )
})
RegisterForm.displayName = "RegisterForm"

// ==================== CALCULADORA DE PUNTOS ====================
const CalculadoraPuntos = memo(function CalculadoraPuntos() {
  const [gasto, setGasto] = useState("")
  const valor = Number.parseInt(gasto.replace(/[^0-9]/g, "")) || 0
  const puntos = Math.floor(valor / 1000)
  let membresia = "Sigue acumulando..."
  if (puntos >= 110) membresia = "Premium"
  else if (puntos >= 50) membresia = "Gold"
  else if (puntos >= 15) membresia = "Silver"

  return (
    <Card className="border-2 border-[#00BCD4]">
      <CardHeader className="bg-gradient-to-r from-[#00BCD4] to-[#8E44AD] text-white">
        <CardTitle className="text-2xl text-center flex items-center justify-center gap-3">
          <Calculator className="w-6 h-6" />
          Calculadora de Puntos
        </CardTitle>
      </CardHeader>
      <CardContent className="p-8">
        <div className="max-w-md mx-auto text-center">
          <p className="text-slate-600 mb-6">
            Ingresa cuánto planeas gastar y te mostramos cuántos puntos acumularás:
          </p>
          <div className="flex items-center gap-4 justify-center mb-6">
            <span className="text-slate-700 font-medium">$</span>
            <input
              type="number"
              min="0"
              placeholder="10,000"
              value={gasto}
              onChange={(e) => setGasto(e.target.value)}
              className="w-40 p-3 border-2 border-[#00BCD4]/30 rounded-lg text-center text-xl font-bold focus:border-[#E91E8C] outline-none transition-all"
            />
            <span className="text-slate-700 font-medium">MXN</span>
          </div>
          <div className="bg-slate-100 rounded-xl p-6">
            <p className="text-slate-600 mb-2">Puntos que acumularás:</p>
            <p className="text-5xl font-bold text-[#E91E8C]">{puntos}</p>
            <p className="text-slate-600 mt-4">Membresía alcanzable:</p>
            <p className="text-xl font-bold text-[#8E44AD] mt-2">{membresia}</p>
            {valor > 0 && (
              <p className="text-xs text-slate-500 mt-3">
                Acumulas 1 punto por cada $1,000 MXN de compra
              </p>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  )
})
CalculadoraPuntos.displayName = "CalculadoraPuntos"

// ==================== COMPONENTE PRINCIPAL ====================
export default function MundoTravel() {
  const [paginaActual, setPaginaActual] = useState("inicio")
  const [usuario, setUsuario] = useState<UserData | null>(() => {
    if (typeof window !== "undefined") return getCurrentUser()
    return null
  })
  const [menuAbierto, setMenuAbierto] = useState(false)
  const [busqueda, setBusqueda] = useState("")
  // Carrito inicializado desde el carrito del usuario actual (aislado por email)
  const [carrito, setCarrito] = useState<any[]>(() => {
    if (typeof window !== "undefined") {
      const saved = getCurrentUser()
      return saved ? getCart(saved.email) : []
    }
    return []
  })
  const [favoritos, setFavoritos] = useState<number[]>([])
  const [destinoSeleccionado, setDestinoSeleccionado] = useState<Destino | null>(null)
  const [experienciaSeleccionada, setExperienciaSeleccionada] = useState<Experiencia | null>(null)
  const [moduloAdmin, setModuloAdmin] = useState("dashboard")
  const [sidebarAdminAbierto, setSidebarAdminAbierto] = useState(false)
  const [historialCompras, setHistorialCompras] = useState<any[]>([])

  // Asegurar que el admin por defecto exista al montar la app
  useEffect(() => { ensureAdminExists() }, [])

  // Persistir sesión del usuario con saveCurrentUser / clearCurrentUser
  useEffect(() => {
    if (typeof window === "undefined") return
    if (usuario) {
      saveCurrentUser(usuario as SessionUser)
    } else {
      clearCurrentUser()
    }
  }, [usuario])

  // Persistir carrito aislado por email al cambiar
  useEffect(() => {
    if (typeof window === "undefined" || !usuario) return
    saveCart(usuario.email, carrito)
  }, [carrito, usuario])

  // Estados para datos editables en admin
  const [destinos, setDestinos] = useState(destinosIniciales)
  const [experiencias, setExperiencias] = useState(experienciasIniciales)

  const cambiarPagina = (pagina: string) => {
    setPaginaActual(pagina)
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  // ==================== MODAL DE EDICIÓN UNIVERSAL (ADMIN) ====================
  const [showModalEdicion, setShowModalEdicion] = useState(false)
  const [editando, setEditando] = useState<{ tipo: string; item: any | null }>({ tipo: "", item: null })

  // Constante para email de administrador
  const ADMIN_EMAIL = "admin@mundotravel.com"

  // Funciones de autenticación (delegadas a lib/auth.ts)
  const handleLogin2FAComplete = (user: SessionUser) => {
    setUsuario({
      id: user.id,
      nombre: user.nombre,
      email: user.email,
      telefono: user.telefono,
      rol: user.rol,
      puntos: user.puntos,
      membresia: user.membresia,
    })
    // Cargar el carrito específico de este usuario (aislado por email)
    setCarrito(getCart(user.email))
    if (user.rol === "admin") {
      setPaginaActual("admin")
    } else {
      setPaginaActual("inicio")
    }
  }

  const handleRegisterComplete = (user: SessionUser) => {
    setUsuario({
      id: user.id,
      nombre: user.nombre,
      email: user.email,
      telefono: user.telefono,
      rol: user.rol,
      puntos: user.puntos,
      membresia: user.membresia,
    })
    // Nuevo usuario: carrito vacío (aún no tiene items en localStorage)
    setCarrito(getCart(user.email))
    setPaginaActual("inicio")
  }

  const handleLogout = () => {
    // Guardar el carrito actual antes de cerrar sesión (persistido por email)
    if (usuario) saveCart(usuario.email, carrito)
    setUsuario(null)
    setCarrito([])   // Vaciar carrito en memoria — no mezclar con otro usuario
    clearCurrentUser()
    setPaginaActual("inicio")
  }

  const registrarCompra = (items: any[]) => {
    const nuevasCompras = items.map((item: any) => {
      const folio = `MT-${Date.now()}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`
      const compra = {
        id: Date.now() + Math.random(),
        tipo: item.tipo || "destino",
        nombre: item.item?.nombre || item.nombre || "Paquete",
        fecha: new Date().toLocaleDateString("es-MX"),
        total: item.total || 0,
        estado: "Confirmada",
        imagen: item.item?.imagen || "",
        duracion: item.item?.duracion || "",
        folio,
      }

      // Persistir en el arreglo de reservas de localStorage (aislado por userId)
      if (usuario) {
        addReserva({
          id: `r-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
          userId: usuario.id ?? usuario.email,
          userEmail: usuario.email,
          userNombre: usuario.nombre,
          folio,
          tipo: item.tipo || "destino",
          titulo: item.item?.nombre || item.nombre || "Paquete",
          detalles: {
            destino: item.item?.nombre,
            personas: item.personas || 1,
            duracion: item.item?.duracion,
          },
          total: item.total || 0,
          estado: "confirmada",
          metodoPago: item.metodoPago || "tarjeta",
          creadoEn: new Date().toISOString(),
        })
      }

      return compra
    })
    setHistorialCompras((prev: any[]) => [...prev, ...nuevasCompras])
    // Vaciar carrito en memoria y en localStorage (para este usuario)
    setCarrito([])
    if (usuario) clearCart(usuario.email)
  }

  const agregarAlCarrito = (item: any) => {
    setCarrito([...carrito, item])
  }

  const eliminarDelCarrito = (index: number) => {
    setCarrito(carrito.filter((_, i) => i !== index))
  }

  const toggleFavorito = (id: number) => {
    if (favoritos.includes(id)) {
      setFavoritos(favoritos.filter((f) => f !== id))
    } else {
      setFavoritos([...favoritos, id])
    }
  }

  // ==================== HEADER/NAVEGACIÓN ====================
  const [menuMovilAbierto, setMenuMovilAbierto] = useState(false)
  
  const Header = () => (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center cursor-pointer" onClick={() => cambiarPagina("inicio")}>
            <Image src="/images/image.png" alt="Mundo Travel" width={180} height={60} style={{ height: 'auto', width: 'auto', maxHeight: '48px' }} className="md:max-h-12" />
          </div>

          {/* Navegación Desktop */}
          <nav className="hidden lg:flex items-center gap-8">
            {["inicio", "destinos", "experiencias", "tramites", "membresias", "sobre-nosotros"].map((page) => (
              <button
                key={page}
                onClick={() => cambiarPagina(page)}
                className={`text-sm font-medium transition-colors ${
                  paginaActual === page ? "text-[#E91E8C]" : "text-slate-600 hover:text-[#E91E8C]"
                }`}
              >
                {page === "inicio"
                  ? "Inicio"
                  : page === "sobre-nosotros"
                    ? "Sobre Nosotros"
                    : page.charAt(0).toUpperCase() + page.slice(1)}
              </button>
            ))}
          </nav>

          {/* Botones Desktop */}
          <div className="hidden md:flex items-center gap-4">
            <button
              onClick={() => cambiarPagina("carrito")}
              className="relative p-2 text-slate-600 hover:text-[#E91E8C] transition-colors"
            >
              <ShoppingCart className="w-6 h-6" />
              {carrito.length > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-[#E91E8C] text-white text-xs rounded-full flex items-center justify-center">
                  {carrito.length}
                </span>
              )}
            </button>

            {usuario ? (
              <div className="flex items-center gap-3">
                {usuario.rol === "admin" ? (
                  <Button
                    onClick={() => cambiarPagina("admin")}
                    size="sm"
                    className="bg-gradient-to-r from-[#8E44AD] to-[#E91E8C] text-white"
                  >
                    <Briefcase className="w-4 h-4 mr-1" />
                    Admin
                  </Button>
                ) : (
                  <Button
                    onClick={() => cambiarPagina("mi-cuenta")}
                    size="sm"
                    variant="outline"
                    className="border-[#8E44AD] text-[#8E44AD] bg-transparent hover:bg-[#8E44AD] hover:text-white"
                  >
                    <UserIcon className="w-4 h-4 mr-1" />
                    {usuario.nombre.split(" ")[0]}
                  </Button>
                )}
                <Button
                  onClick={handleLogout}
                  size="sm"
                  variant="outline"
                  className="border-[#E91E8C] text-[#E91E8C] bg-transparent"
                >
                  <LogOut className="w-4 h-4 mr-1" />
                  Salir
                </Button>
              </div>
            ) : (
              <Button
                onClick={() => cambiarPagina("login")}
                className="bg-gradient-to-r from-[#E91E8C] to-[#8E44AD] text-white"
              >
                Iniciar Sesión
              </Button>
            )}
          </div>

          {/* Botones Móvil */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={() => cambiarPagina("carrito")}
              className="relative p-2 text-slate-600 hover:text-[#E91E8C] transition-colors"
            >
              <ShoppingCart className="w-5 h-5" />
              {carrito.length > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#E91E8C] text-white text-[10px] rounded-full flex items-center justify-center">
                  {carrito.length}
                </span>
              )}
            </button>
            <button
              onClick={() => setMenuMovilAbierto(!menuMovilAbierto)}
              className="p-2 text-slate-600 hover:text-[#E91E8C] transition-colors"
            >
              {menuMovilAbierto ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Menú Móvil Desplegable */}
        {menuMovilAbierto && (
          <div className="md:hidden mt-4 pb-4 border-t border-slate-100 pt-4 animate-fade-in">
            <nav className="flex flex-col gap-2">
              {["inicio", "destinos", "experiencias", "tramites", "membresias", "sobre-nosotros"].map((page) => (
                <button
                  key={page}
                  onClick={() => {
                    cambiarPagina(page)
                    setMenuMovilAbierto(false)
                  }}
                  className={`text-left px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                    paginaActual === page 
                      ? "bg-gradient-to-r from-[#E91E8C]/10 to-[#8E44AD]/10 text-[#E91E8C]" 
                      : "text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  {page === "inicio"
                    ? "Inicio"
                    : page === "sobre-nosotros"
                      ? "Sobre Nosotros"
                      : page.charAt(0).toUpperCase() + page.slice(1)}
                </button>
              ))}
            </nav>
            <div className="mt-4 pt-4 border-t border-slate-100 px-4">
              {usuario ? (
                <div className="flex flex-col gap-2">
                  {/* Info del usuario */}
                  <div className="flex items-center gap-3 px-2 py-2 bg-slate-50 rounded-lg mb-1">
                    <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#E91E8C] to-[#8E44AD] flex items-center justify-center text-white font-bold text-sm">
                      {usuario.nombre.charAt(0).toUpperCase()}
                    </div>
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-slate-800 truncate">{usuario.nombre}</div>
                      <div className="text-xs text-slate-500 truncate">{usuario.email}</div>
                    </div>
                  </div>
                  {usuario.rol === "admin" ? (
                    <Button
                      onClick={() => { cambiarPagina("admin"); setMenuMovilAbierto(false) }}
                      className="w-full bg-gradient-to-r from-[#8E44AD] to-[#E91E8C] text-white"
                    >
                      <Briefcase className="w-4 h-4 mr-2" />
                      Panel Admin
                    </Button>
                  ) : (
                    <Button
                      onClick={() => { cambiarPagina("mi-cuenta"); setMenuMovilAbierto(false) }}
                      variant="outline"
                      className="w-full border-[#8E44AD] text-[#8E44AD] bg-transparent"
                    >
                      <UserIcon className="w-4 h-4 mr-2" />
                      Mi Cuenta
                    </Button>
                  )}
                  <Button
                    onClick={() => { handleLogout(); setMenuMovilAbierto(false) }}
                    variant="outline"
                    className="w-full border-[#E91E8C] text-[#E91E8C] bg-transparent"
                  >
                    <LogOut className="w-4 h-4 mr-2" />
                    Cerrar Sesión
                  </Button>
                </div>
              ) : (
                <Button
                  onClick={() => { cambiarPagina("login"); setMenuMovilAbierto(false) }}
                  className="w-full bg-gradient-to-r from-[#E91E8C] to-[#8E44AD] text-white"
                >
                  Iniciar Sesión
                </Button>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  )

  // ==================== PÁGINA DE INICIO ====================
  const PaginaInicio = () => (
    <div className="min-h-screen">
      <section className="relative h-[600px] overflow-hidden">
        <Image src="/hero-travel-world-destinations-adventure.jpg" alt="Hero Travel" fill className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-br from-[#E91E8C]/80 via-[#8E44AD]/70 to-[#00BCD4]/80"></div>
        <div className="relative z-10 flex items-center justify-center h-full text-white text-center px-4">
          <div className="max-w-4xl mx-auto space-y-6 animate-fade-in">
            <h1 className="text-6xl md:text-7xl font-bold mb-4 drop-shadow-2xl">
              Descubre el Mundo con
              <span className="block mt-2 text-yellow-300">Mundo Travel</span>
            </h1>
            <p className="text-2xl md:text-3xl text-white/95 font-light">
              Tu agencia de viajes de confianza desde 2008
            </p>
                <p className="text-xl text-white/90">Ponemos el sueño de viajar en tus manos</p>
            <div className="flex gap-4 justify-center mt-8 flex-wrap">
              <Button
                onClick={() => cambiarPagina("destinos")}
                size="lg"
                className="bg-white text-[#E91E8C] hover:bg-white/90 font-bold text-lg px-8 py-6 rounded-xl shadow-2xl transform hover:scale-105 transition-all"
              >
                <Plane className="w-5 h-5 mr-2" />
                Explorar Destinos
              </Button>
              <Button
                onClick={() => cambiarPagina("experiencias")}
                size="lg"
                variant="outline"
                className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-[#E91E8C] font-bold text-lg px-8 py-6 rounded-xl shadow-2xl transform hover:scale-105 transition-all"
              >
                <Star className="w-5 h-5 mr-2" />
                Ver Experiencias
              </Button>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent"></div>
      </section>

      <section className="py-16 px-4 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-4">
            Destinos <span className="text-[#E91E8C]">Más Populares</span>
          </h2>
          <p className="text-xl text-slate-600">Los lugares favoritos de nuestros viajeros</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {destinos.slice(0, 6).map((destino) => (
            <Card
              key={destino.id}
              className="group hover:shadow-2xl transition-all duration-300 overflow-hidden border-2 border-transparent hover:border-[#E91E8C] cursor-pointer transform hover:scale-105"
              onClick={() => {
                setDestinoSeleccionado(destino)
                cambiarPagina("destino-detalle")
              }}
            >
              <div className="relative h-56 overflow-hidden">
                <Image
                  src={destino.imagen || "/placeholder.svg"}
                  alt={destino.nombre}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    toggleFavorito(destino.id)
                  }}
                  className="absolute top-4 right-4 p-2 bg-white rounded-full shadow-lg hover:scale-110 transition-transform"
                >
                  <Heart
                    className={`w-5 h-5 ${favoritos.includes(destino.id) ? "fill-[#E91E8C] text-[#E91E8C]" : "text-slate-400"}`}
                  />
                </button>
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                  <div className="flex items-center gap-1 text-yellow-400">
                    <Star className="w-4 h-4 fill-current" />
                    <span className="text-white font-semibold">{destino.rating}</span>
                  </div>
                </div>
              </div>
              <CardHeader>
                <CardTitle className="text-2xl text-slate-800 group-hover:text-[#E91E8C] transition-colors">
                  {destino.nombre}, {destino.pais}
                </CardTitle>
                <CardDescription className="text-slate-600 line-clamp-2">{destino.descripcion}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-sm text-slate-500">Desde</p>
                    <p className="text-3xl font-bold text-[#E91E8C]">
                      ${destino.precio.toLocaleString("en-US")}
                      <span className="text-sm text-slate-500"> MXN</span>
                    </p>
                  </div>
                  <Button className="bg-gradient-to-r from-[#00BCD4] to-[#8E44AD] text-white hover:opacity-90">
                    Ver más
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button
            onClick={() => cambiarPagina("destinos")}
            size="lg"
            className="bg-gradient-to-r from-[#E91E8C] via-[#8E44AD] to-[#00BCD4] text-white hover:opacity-90 px-12 py-6 text-lg font-bold rounded-xl transform hover:scale-105 transition-all"
          >
            Ver Todos los Destinos
            <ChevronDown className="w-5 h-5 ml-2 rotate-[-90deg]" />
          </Button>
        </div>
      </section>

      <section className="py-16 px-4 bg-gradient-to-br from-[#00BCD4]/10 to-[#8E44AD]/10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-4">
              Experiencias <span className="text-[#00BCD4]">Únicas</span>
            </h2>
            <p className="text-xl text-slate-600">Vive aventuras que recordarás para siempre</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {experiencias.slice(0, 3).map((exp) => (
              <Card
                key={exp.id}
                className="group hover:shadow-2xl transition-all duration-300 overflow-hidden border-2 border-transparent hover:border-[#00BCD4] cursor-pointer transform hover:scale-105"
                onClick={() => {
                  setExperienciaSeleccionada(exp)
                  cambiarPagina("experiencia-detalle")
                }}
              >
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={exp.imagen || "/placeholder.svg"}
                    alt={exp.nombre}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4 bg-[#00BCD4] text-white px-4 py-2 rounded-full font-semibold text-sm">
                    {exp.tipo}
                  </div>
                </div>
                <CardHeader>
                  <CardTitle className="text-xl text-slate-800 group-hover:text-[#00BCD4] transition-colors">
                    {exp.nombre}
                  </CardTitle>
                  <CardDescription className="text-slate-600">{exp.descripcion}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="text-2xl font-bold text-[#00BCD4]">
                        ${exp.precio.toLocaleString("en-US")}
                        <span className="text-sm text-slate-500"> MXN</span>
                      </p>
                      <p className="text-sm text-slate-500">{exp.duracion}</p>
                    </div>
                    <Button className="bg-gradient-to-r from-[#00BCD4] to-[#8E44AD] text-white hover:opacity-90">
                      Reservar
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button
              onClick={() => cambiarPagina("experiencias")}
              size="lg"
              className="bg-gradient-to-r from-[#00BCD4] to-[#8E44AD] text-white hover:opacity-90 px-12 py-6 text-lg font-bold rounded-xl transform hover:scale-105 transition-all"
            >
              Ver Todas las Experiencias
              <ChevronDown className="w-5 h-5 ml-2 rotate-[-90deg]" />
            </Button>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-4">
            ¿Por Qué Elegir <span className="text-[#8E44AD]">Mundo Travel?</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {[
            {
              icon: Star,
              title: "16 Años de Experiencia",
              desc: "Desde 2008 creando viajes inolvidables",
              color: "from-[#E91E8C] to-[#8E44AD]",
            },
            {
              icon: Globe,
              title: "Destinos Mundiales",
              desc: "Más de 100 destinos en los 5 continentes",
              color: "from-[#00BCD4] to-[#8E44AD]",
            },
            {
              icon: Users,
              title: "Atención Personalizada",
              desc: "Asesoría experta 24/7 para diseñar tu viaje",
              color: "from-[#8E44AD] to-[#E91E8C]",
            },
            {
              icon: Briefcase,
              title: "Trámites Incluidos",
              desc: "Gestionamos tus visas y pasaportes",
              color: "from-[#E91E8C] to-[#00BCD4]",
            },
          ].map((item, idx) => (
            <Card
              key={idx}
              className="text-center hover:shadow-xl transition-shadow border-2 border-transparent hover:border-[#E91E8C]"
            >
              <CardHeader>
                <div
                  className={`w-16 h-16 bg-gradient-to-br ${item.color} rounded-full flex items-center justify-center mx-auto mb-4`}
                >
                  <item.icon className="w-8 h-8 text-white" />
                </div>
                <CardTitle className="text-xl text-slate-800">{item.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-600">{item.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  )

  // ==================== PÁGINA DE DESTINOS ====================
  const PaginaDestinos = () => (
    <div className="min-h-screen py-12 px-4 max-w-7xl mx-auto">
      <div className="mb-12">
        <h1 className="text-5xl font-bold text-slate-800 mb-4">
          Explora Nuestros <span className="text-[#E91E8C]">Destinos</span>
        </h1>
        <p className="text-xl text-slate-600">{destinos.length} destinos increíbles esperando por ti</p>
      </div>

      <div className="mb-8 flex flex-col md:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
          <Input
            type="text"
            placeholder="Buscar destinos..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            className="pl-10 py-6 border-2 border-slate-200 focus:border-[#E91E8C]"
          />
        </div>
        <Button variant="outline" className="border-2 border-slate-200 hover:border-[#E91E8C] bg-transparent">
          <Filter className="w-5 h-5 mr-2" />
          Filtros
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {destinos
          .filter(
            (d) =>
              d.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
              d.pais.toLowerCase().includes(busqueda.toLowerCase()),
          )
          .map((destino) => (
            <Card
              key={destino.id}
              className="group hover:shadow-2xl transition-all duration-300 overflow-hidden border-2 border-transparent hover:border-[#E91E8C] cursor-pointer transform hover:scale-105"
              onClick={() => {
                setDestinoSeleccionado(destino)
                cambiarPagina("destino-detalle")
              }}
            >
              <div className="relative h-56 overflow-hidden">
                <Image
                  src={destino.imagen || "/placeholder.svg"}
                  alt={destino.nombre}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    toggleFavorito(destino.id)
                  }}
                  className="absolute top-4 right-4 p-2 bg-white rounded-full shadow-lg hover:scale-110 transition-transform"
                >
                  <Heart
                    className={`w-5 h-5 ${favoritos.includes(destino.id) ? "fill-[#E91E8C] text-[#E91E8C]" : "text-slate-400"}`}
                  />
                </button>
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                  <div className="flex items-center gap-1 text-yellow-400">
                    <Star className="w-4 h-4 fill-current" />
                    <span className="text-white font-semibold">{destino.rating}</span>
                  </div>
                </div>
              </div>
              <CardHeader>
                <CardTitle className="text-2xl text-slate-800 group-hover:text-[#E91E8C] transition-colors">
                  {destino.nombre}, {destino.pais}
                </CardTitle>
                <CardDescription className="text-slate-600 line-clamp-2">{destino.descripcion}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <Calendar className="w-4 h-4 text-[#00BCD4]" />
                    <span>{destino.duracion}</span>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-sm text-slate-500">Desde</p>
                    <p className="text-3xl font-bold text-[#E91E8C]">
                      ${destino.precio.toLocaleString("en-US")}
                      <span className="text-sm text-slate-500"> MXN</span>
                    </p>
                  </div>
                  <Button className="bg-gradient-to-r from-[#00BCD4] to-[#8E44AD] text-white hover:opacity-90">
                    Ver detalles
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
      </div>
    </div>
  )

  // ==================== PÁGINA DE EXPERIENCIAS ====================
  const PaginaExperiencias = () => (
    <div className="min-h-screen py-12 px-4 max-w-7xl mx-auto">
      <div className="mb-12">
        <h1 className="text-5xl font-bold text-slate-800 mb-4">
          Experiencias <span className="text-[#00BCD4]">Inolvidables</span>
        </h1>
        <p className="text-xl text-slate-600">{experiencias.length} aventuras únicas diseñadas para ti</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {experiencias.map((exp) => (
          <Card
            key={exp.id}
            className="group hover:shadow-2xl transition-all duration-300 overflow-hidden border-2 border-transparent hover:border-[#00BCD4] cursor-pointer transform hover:scale-105"
            onClick={() => {
              setExperienciaSeleccionada(exp)
              cambiarPagina("experiencia-detalle")
            }}
          >
            <div className="relative h-64 overflow-hidden">
              <Image
                src={exp.imagen || "/placeholder.svg"}
                alt={exp.nombre}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute top-4 left-4 bg-[#00BCD4] text-white px-4 py-2 rounded-full font-semibold text-sm">
                {exp.tipo}
              </div>
              <div className="absolute bottom-4 right-4 flex items-center gap-1 bg-white/90 px-3 py-1 rounded-full">
                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                <span className="font-semibold text-slate-800">{exp.rating}</span>
              </div>
            </div>
            <CardHeader>
              <CardTitle className="text-xl text-slate-800 group-hover:text-[#00BCD4] transition-colors">
                {exp.nombre}
              </CardTitle>
              <CardDescription className="text-slate-600">{exp.descripcion}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-2xl font-bold text-[#00BCD4]">
                    ${exp.precio.toLocaleString("en-US")}
                    <span className="text-sm text-slate-500"> MXN</span>
                  </p>
                  <p className="text-sm text-slate-500">{exp.duracion}</p>
                </div>
                <Button className="bg-gradient-to-r from-[#00BCD4] to-[#8E44AD] text-white hover:opacity-90">
                  Reservar
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )

  // ==================== PÁGINA DETALLE DESTINO ====================
  const PaginaDestinoDetalle = () => {
    const [adultos, setAdultos] = useState(2)
    const [ninos, setNinos] = useState(0)
    const [infantes, setInfantes] = useState(0)
    const [fechaSalida, setFechaSalida] = useState("")
    const [codigoCupon, setCodigoCupon] = useState("")
    const [descuento, setDescuento] = useState(0)

    if (!destinoSeleccionado) return null

    const cupones: Record<string, number> = {
      MUNDO20: 20,
      VIAJERO10: 10,
      PREMIUM30: 30,
      VERANO25: 25,
      BIENVENIDO15: 15,
    }

    const aplicarCupon = () => {
      const cuponUpper = codigoCupon.toUpperCase()
      if (cupones[cuponUpper]) {
        setDescuento(cupones[cuponUpper])
        alert(`Cupón aplicado: ${cupones[cuponUpper]}% de descuento`)
      } else {
        alert("Cupón no válido")
        setDescuento(0)
      }
    }

    const precioAdultos = destinoSeleccionado.precio * adultos
    const precioNinos = destinoSeleccionado.precio * ninos * 0.8
    const subtotal = precioAdultos + precioNinos
    const montoDescuento = subtotal * (descuento / 100)
    const total = subtotal - montoDescuento

    return (
      <div className="min-h-screen">
        <div className="relative h-96 bg-slate-900">
          <Image
            src={destinoSeleccionado.imagen || "/placeholder.svg"}
            alt={destinoSeleccionado.nombre}
            fill
            className="object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
          <div className="absolute bottom-8 left-0 right-0 px-4">
            <div className="max-w-7xl mx-auto">
              <Button
                onClick={() => cambiarPagina("destinos")}
                variant="ghost"
                className="text-white mb-4 hover:bg-white/20"
              >
                ← Volver a destinos
              </Button>
              <h1 className="text-5xl md:text-6xl font-bold text-white mb-2">{destinoSeleccionado.nombre}</h1>
              <p className="text-2xl text-white/90">{destinoSeleccionado.pais}</p>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              <Card>
                <CardHeader>
                  <CardTitle className="text-3xl text-slate-800">Descripción</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-lg text-slate-600 leading-relaxed mb-6">{destinoSeleccionado.descripcion}</p>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1">
                      <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                      <span className="font-bold text-lg">{destinoSeleccionado.rating}</span>
                      <span className="text-slate-500">/ 5.0</span>
                    </div>
                    <div className="flex items-center gap-2 text-slate-600">
                      <Calendar className="w-5 h-5 text-[#00BCD4]" />
                      <span>{destinoSeleccionado.duracion}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-3xl text-slate-800">¿Qué incluye?</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {destinoSeleccionado.incluye.map((item, index) => (
                      <div key={index} className="flex items-start gap-3">
                        <div className="w-6 h-6 rounded-full bg-[#00BCD4]/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <Check className="w-4 h-4 text-[#00BCD4]" />
                        </div>
                        <span className="text-slate-700">{item}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            <div>
              <Card className="sticky top-24 border-2 border-[#E91E8C] shadow-xl">
                <CardHeader>
                  <CardTitle className="text-2xl text-slate-800">Reserva tu viaje</CardTitle>
                  <CardDescription>Personaliza tu experiencia</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <Label className="text-slate-700 font-semibold">Adultos (12+ años)</Label>
                    <div className="flex items-center gap-4 mt-2">
                      <Button
                        onClick={() => setAdultos(Math.max(1, adultos - 1))}
                        size="sm"
                        variant="outline"
                        className="border-2 border-[#E91E8C] text-[#E91E8C] hover:bg-[#E91E8C] hover:text-white"
                      >
                        -
                      </Button>
                      <span className="text-xl font-bold min-w-[40px] text-center">{adultos}</span>
                      <Button
                        onClick={() => setAdultos(adultos + 1)}
                        size="sm"
                        variant="outline"
                        className="border-2 border-[#E91E8C] text-[#E91E8C] hover:bg-[#E91E8C] hover:text-white"
                      >
                        +
                      </Button>
                      <span className="text-sm text-slate-600 ml-auto">${precioAdultos.toLocaleString("en-US")}</span>
                    </div>
                  </div>

                  <div>
                    <Label className="text-slate-700 font-semibold">
                      Niños (4-11 años) <span className="text-[#00BCD4]">-20%</span>
                    </Label>
                    <div className="flex items-center gap-4 mt-2">
                      <Button
                        onClick={() => setNinos(Math.max(0, ninos - 1))}
                        size="sm"
                        variant="outline"
                        className="border-2 border-[#00BCD4] text-[#00BCD4] hover:bg-[#00BCD4] hover:text-white"
                      >
                        -
                      </Button>
                      <span className="text-xl font-bold min-w-[40px] text-center">{ninos}</span>
                      <Button
                        onClick={() => setNinos(ninos + 1)}
                        size="sm"
                        variant="outline"
                        className="border-2 border-[#00BCD4] text-[#00BCD4] hover:bg-[#00BCD4] hover:text-white"
                      >
                        +
                      </Button>
                      <span className="text-sm text-slate-600 ml-auto">${precioNinos.toLocaleString("en-US")}</span>
                    </div>
                  </div>

                  <div>
                    <Label className="text-slate-700 font-semibold">
                      Infantes (0-3 años) <span className="text-green-600">GRATIS</span>
                    </Label>
                    <div className="flex items-center gap-4 mt-2">
                      <Button
                        onClick={() => setInfantes(Math.max(0, infantes - 1))}
                        size="sm"
                        variant="outline"
                        className="border-2 border-green-600 text-green-600 hover:bg-green-600 hover:text-white"
                      >
                        -
                      </Button>
                      <span className="text-xl font-bold min-w-[40px] text-center">{infantes}</span>
                      <Button
                        onClick={() => setInfantes(infantes + 1)}
                        size="sm"
                        variant="outline"
                        className="border-2 border-green-600 text-green-600 hover:bg-green-600 hover:text-white"
                      >
                        +
                      </Button>
                      <span className="text-sm text-green-600 ml-auto font-semibold">$0</span>
                    </div>
                  </div>

                  <div className="border-t pt-4">
                    <Label className="text-slate-700 font-semibold">Fecha de salida</Label>
                    <Input
                      type="date"
                      value={fechaSalida}
                      onChange={(e) => setFechaSalida(e.target.value)}
                      min={new Date().toISOString().split("T")[0]}
                      className="mt-2 border-2 border-slate-200 focus:border-[#E91E8C]"
                    />
                  </div>

                  <div>
                    <Label className="text-slate-700 font-semibold">Código de cupón</Label>
                    <div className="flex gap-2 mt-2">
                      <Input
                        type="text"
                        value={codigoCupon}
                        onChange={(e) => setCodigoCupon(e.target.value.toUpperCase())}
                        placeholder="MUNDO20"
                        className="border-2 border-slate-200 focus:border-[#E91E8C] uppercase"
                      />
                      <Button
                        onClick={aplicarCupon}
                        variant="outline"
                        className="border-2 border-[#8E44AD] text-[#8E44AD] hover:bg-[#8E44AD] hover:text-white bg-transparent"
                      >
                        Aplicar
                      </Button>
                    </div>
                    {descuento > 0 && (
                      <p className="text-sm text-green-600 font-semibold mt-2">Descuento del {descuento}% aplicado</p>
                    )}
                    <p className="text-xs text-slate-500 mt-2">
                      Cupones: MUNDO20, VIAJERO10, PREMIUM30, VERANO25, BIENVENIDO15
                    </p>
                  </div>

                  <div className="border-t pt-4 space-y-2">
                    <div className="flex justify-between text-slate-600">
                      <span>Subtotal:</span>
                      <span className="font-semibold">${subtotal.toLocaleString("en-US")} MXN</span>
                    </div>
                    {descuento > 0 && (
                      <div className="flex justify-between text-green-600">
                        <span>Descuento ({descuento}%):</span>
                        <span className="font-semibold">-${montoDescuento.toLocaleString("en-US")} MXN</span>
                      </div>
                    )}
                    <div className="flex justify-between text-2xl font-bold text-[#E91E8C]">
                      <span>Total:</span>
                      <span>${total.toLocaleString("en-US")} MXN</span>
                    </div>
                  </div>

                  <Button
                    onClick={() => {
                      agregarAlCarrito({
                        tipo: "destino",
                        item: destinoSeleccionado,
                        adultos,
                        ninos,
                        infantes,
                        fechaSalida,
                        total,
                      })
                      cambiarPagina("pago")
                    }}
                    className="w-full bg-gradient-to-r from-[#E91E8C] via-[#8E44AD] to-[#00BCD4] text-white font-bold py-6 text-lg rounded-xl hover:opacity-90 transform hover:scale-105 transition-all"
                  >
                    <CreditCard className="w-5 h-5 mr-2" />
                    Reservar y Pagar
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    )
  }

  // ==================== PÁGINA DETALLE EXPERIENCIA ====================
  const PaginaExperienciaDetalle = () => {
    const [personas, setPersonas] = useState(2)

    if (!experienciaSeleccionada) return null

    return (
      <div className="min-h-screen">
        <div className="relative h-96 bg-slate-900">
          <Image
            src={experienciaSeleccionada.imagen || "/placeholder.svg"}
            alt={experienciaSeleccionada.nombre}
            fill
            className="object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
          <div className="absolute bottom-8 left-0 right-0 px-4">
            <div className="max-w-7xl mx-auto">
              <Button
                onClick={() => cambiarPagina("experiencias")}
                variant="ghost"
                className="text-white mb-4 hover:bg-white/20"
              >
                ← Volver a experiencias
              </Button>
              <div className="flex items-center gap-3 mb-4">
                <span className="bg-[#00BCD4] text-white px-4 py-2 rounded-full font-semibold">
                  {experienciaSeleccionada.tipo}
                </span>
                <div className="flex items-center gap-1 bg-white/90 px-3 py-1 rounded-full">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <span className="font-semibold">{experienciaSeleccionada.rating}</span>
                </div>
              </div>
              <h1 className="text-5xl md:text-6xl font-bold text-white mb-2">{experienciaSeleccionada.nombre}</h1>
              <p className="text-2xl text-white/90">{experienciaSeleccionada.duracion}</p>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle className="text-3xl text-slate-800">Sobre esta experiencia</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-lg text-slate-600 leading-relaxed">{experienciaSeleccionada.descripcion}</p>
                </CardContent>
              </Card>
            </div>

            <div>
              <Card className="sticky top-24 border-2 border-[#00BCD4] shadow-xl">
                <CardHeader>
                  <CardTitle className="text-2xl text-slate-800">Reserva</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <Label className="text-slate-700 font-semibold">Número de personas</Label>
                    <div className="flex items-center gap-4 mt-2">
                      <Button
                        onClick={() => setPersonas(Math.max(1, personas - 1))}
                        size="sm"
                        variant="outline"
                        className="border-2 border-[#00BCD4] text-[#00BCD4] hover:bg-[#00BCD4] hover:text-white"
                      >
                        -
                      </Button>
                      <span className="text-2xl font-bold">{personas}</span>
                      <Button
                        onClick={() => setPersonas(personas + 1)}
                        size="sm"
                        variant="outline"
                        className="border-2 border-[#00BCD4] text-[#00BCD4] hover:bg-[#00BCD4] hover:text-white"
                      >
                        +
                      </Button>
                    </div>
                  </div>

                  <div className="border-t pt-4">
                    <div className="flex justify-between text-3xl font-bold text-[#00BCD4] mb-6">
                      <span>Total:</span>
                      <span>${(experienciaSeleccionada.precio * personas).toLocaleString("en-US")} MXN</span>
                    </div>
                  </div>

                  <Button
                    onClick={() => {
                      agregarAlCarrito({
                        tipo: "experiencia",
                        item: experienciaSeleccionada,
                        personas,
                        total: experienciaSeleccionada.precio * personas,
                      })
                      cambiarPagina("pago")
                    }}
                    className="w-full bg-gradient-to-r from-[#00BCD4] to-[#8E44AD] text-white font-bold py-6 text-lg rounded-xl hover:opacity-90 transform hover:scale-105 transition-all"
                  >
                    <CreditCard className="w-5 h-5 mr-2" />
                    Reservar y Pagar
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    )
  }

  // ==================== PÁGINA DE TRÁMITES (SOLO VISA AMERICANA Y PASAPORTE MEXICANO) ====================
  const PaginaTramites = () => {
    const [tipoTramite, setTipoTramite] = useState<"visa" | "pasaporte">("visa")

    return (
      <div className="min-h-screen py-12 px-4 max-w-7xl mx-auto">
        <div className="mb-12 text-center">
          <h1 className="text-5xl font-bold text-slate-800 mb-4">
            Trámites de <span className="text-[#8E44AD]">Visas y Pasaportes</span>
          </h1>
          <p className="text-xl text-slate-600">Te ayudamos con todos tus trámites migratorios</p>
        </div>

        <Tabs value={tipoTramite} onValueChange={(v) => setTipoTramite(v as "visa" | "pasaporte")} className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-8">
            <TabsTrigger value="visa" className="text-lg">
              Visa Americana
            </TabsTrigger>
            <TabsTrigger value="pasaporte" className="text-lg">
              Pasaporte Mexicano
            </TabsTrigger>
          </TabsList>

          <TabsContent value="visa">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <Card>
                <CardHeader>
                  <div className="relative h-48 -mt-6 -mx-6 mb-4 overflow-hidden rounded-t-lg">
                    <Image
                      src="/usa-visa-american-flag-passport-document.jpg"
                      alt="Visa Americana"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <CardTitle className="text-2xl text-slate-800">Requisitos para Visa Americana (B1/B2)</CardTitle>
                  <CardDescription>Documentos necesarios para tu trámite de visa de turista</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {[
                      "Pasaporte mexicano vigente (mínimo 6 meses)",
                      "Acta de nacimiento certificada",
                      "Comprobante de domicilio (no mayor a 3 meses)",
                      "Comprobantes de ingresos (3 últimos meses)",
                      "Estados de cuenta bancarios",
                      "Fotografía digital formato específico",
                      "CURP actualizada",
                      "Carta de empleo o constancia laboral",
                      "Documentos que demuestren arraigo en México",
                      "Formato DS-160 completado",
                    ].map((req, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <Check className="w-5 h-5 text-[#00BCD4] flex-shrink-0 mt-0.5" />
                        <span className="text-slate-700">{req}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl text-slate-800">Solicitud de Visa Americana</CardTitle>
                  <CardDescription>Completa tus datos para el trámite</CardDescription>
                </CardHeader>
                <CardContent>
                  <form className="space-y-4">
                    <div>
                      <Label>Nombre completo (como aparece en pasaporte)</Label>
                      <Input placeholder="Juan Pérez García" className="mt-2" />
                    </div>
                    <div>
                      <Label>CURP</Label>
                      <Input placeholder="PEGJ900101HDFRNN08" className="mt-2" maxLength={18} />
                    </div>
                    <div>
                      <Label>Número de pasaporte</Label>
                      <Input placeholder="G12345678" className="mt-2" />
                    </div>
                    <div>
                      <Label>Fecha de nacimiento</Label>
                      <Input type="date" className="mt-2" />
                    </div>
                    <div>
                      <Label>Email</Label>
                      <Input type="email" placeholder="tu@email.com" className="mt-2" />
                    </div>
                    <div>
                      <Label>Teléfono</Label>
                      <Input type="tel" placeholder="+52 55 1234 5678" className="mt-2" />
                    </div>
                    <div>
                      <Label>Motivo del viaje</Label>
                      <textarea
                        className="w-full mt-2 p-3 border-2 border-slate-200 rounded-lg focus:border-[#E91E8C] min-h-[100px]"
                        placeholder="Describe el motivo de tu viaje a Estados Unidos..."
                      />
                    </div>

                    <div className="bg-yellow-50 p-4 rounded-lg border-2 border-yellow-200">
                      <p className="text-sm font-semibold text-yellow-800 mb-2">Costo del trámite:</p>
                      <p className="text-2xl font-bold text-yellow-900">$160 USD + $3,500 MXN (asesoría)</p>
                      <p className="text-xs text-yellow-700 mt-2">
                        * Costo de la visa ante la Embajada de EE.UU. más nuestro servicio de asesoría completa
                      </p>
                    </div>

                    <Button
                      type="button"
                      className="w-full bg-gradient-to-r from-[#E91E8C] to-[#8E44AD] text-white font-bold py-6 text-lg"
                    >
                      Solicitar Trámite de Visa
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="pasaporte">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <Card>
                <CardHeader>
                  <div className="relative h-48 -mt-6 -mx-6 mb-4 overflow-hidden rounded-t-lg">
                    <Image
                      src="/mexican-passport-green-official-document.jpg"
                      alt="Pasaporte Mexicano"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <CardTitle className="text-2xl text-slate-800">Requisitos para Pasaporte Mexicano</CardTitle>
                  <CardDescription>Lo que necesitas para tramitar tu pasaporte</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    <div>
                      <h4 className="font-semibold text-lg text-[#E91E8C] mb-3">Para mayores de 18 años:</h4>
                      <ul className="space-y-2">
                        {[
                          "Acta de nacimiento certificada (original y copia)",
                          "Identificación oficial vigente (INE/IFE)",
                          "CURP actualizada",
                          "Comprobante de pago de derechos",
                          "Correo electrónico personal",
                        ].map((req, idx) => (
                          <li key={idx} className="flex items-start gap-3">
                            <Check className="w-5 h-5 text-[#00BCD4] flex-shrink-0 mt-0.5" />
                            <span className="text-slate-700">{req}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-semibold text-lg text-[#8E44AD] mb-3">Para menores de 18 años:</h4>
                      <ul className="space-y-2">
                        {[
                          "Acta de nacimiento certificada del menor",
                          "CURP del menor",
                          "Identificación oficial de ambos padres",
                          "Presencia de ambos padres o carta notariada",
                          "Comprobante de pago de derechos",
                        ].map((req, idx) => (
                          <li key={idx} className="flex items-start gap-3">
                            <Check className="w-5 h-5 text-[#00BCD4] flex-shrink-0 mt-0.5" />
                            <span className="text-slate-700">{req}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl text-slate-800">Solicitud de Pasaporte</CardTitle>
                  <CardDescription>Agenda tu cita para trámite de pasaporte</CardDescription>
                </CardHeader>
                <CardContent>
                  <form className="space-y-4">
                    <div>
                      <Label>Nombre completo</Label>
                      <Input placeholder="Juan Pérez García" className="mt-2" />
                    </div>
                    <div>
                      <Label>CURP</Label>
                      <Input placeholder="PEGJ900101HDFRNN08" className="mt-2" maxLength={18} />
                    </div>
                    <div>
                      <Label>Fecha de nacimiento</Label>
                      <Input type="date" className="mt-2" />
                    </div>
                    <div>
                      <Label>Email</Label>
                      <Input type="email" placeholder="tu@email.com" className="mt-2" />
                    </div>
                    <div>
                      <Label>Teléfono</Label>
                      <Input type="tel" placeholder="+52 55 1234 5678" className="mt-2" />
                    </div>
                    <div>
                      <Label>Tipo de pasaporte</Label>
                      <select className="w-full mt-2 p-3 border-2 border-slate-200 rounded-lg focus:border-[#E91E8C]">
                        <option>3 años - $1,345 MXN</option>
                        <option>6 años - $1,845 MXN</option>
                        <option>10 años - $2,840 MXN (solo mayores de edad)</option>
                      </select>
                    </div>
                    <div>
                      <Label>¿Es para menor de edad?</Label>
                      <select className="w-full mt-2 p-3 border-2 border-slate-200 rounded-lg focus:border-[#E91E8C]">
                        <option>No, soy mayor de edad</option>
                        <option>Sí, es para un menor</option>
                      </select>
                    </div>

                    <div className="bg-blue-50 p-4 rounded-lg border-2 border-blue-200">
                      <p className="text-sm font-semibold text-blue-800 mb-2">Precios oficiales SRE:</p>
                      <ul className="text-sm text-blue-700 space-y-1">
                        <li>3 años: $1,345 MXN</li>
                        <li>6 años: $1,845 MXN</li>
                        <li>10 años: $2,840 MXN (solo +18)</li>
                      </ul>
                      <p className="text-xs text-blue-600 mt-2">+ $500 MXN por asesoría y agendamiento</p>
                    </div>

                    <Button
                      type="button"
                      className="w-full bg-gradient-to-r from-[#00BCD4] to-[#8E44AD] text-white font-bold py-6 text-lg"
                    >
                      Agendar Cita para Pasaporte
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    )
  }

  // ==================== PÁGINA DE MEMBRESÍAS ====================
  const PaginaMembresias = () => (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-bold text-slate-800 mb-4">
            Programa de <span className="text-[#E91E8C]">Membresías</span>
          </h1>
          <p className="text-xl text-slate-600 mb-6">Acumula puntos y desbloquea beneficios exclusivos</p>

          {/* Sistema de puntos explicación */}
          <div className="bg-gradient-to-r from-[#E91E8C]/10 via-[#8E44AD]/10 to-[#00BCD4]/10 rounded-2xl p-8 max-w-3xl mx-auto border-2 border-[#E91E8C]/20">
            <div className="flex items-center justify-center gap-4 mb-4">
              <div className="w-16 h-16 bg-gradient-to-br from-[#E91E8C] to-[#8E44AD] rounded-full flex items-center justify-center">
                <Star className="w-8 h-8 text-white" />
              </div>
              <div className="text-left">
                <h3 className="text-2xl font-bold text-slate-800">¿Cómo funciona?</h3>
                <p className="text-slate-600">
                  Por cada <span className="font-bold text-[#E91E8C]">$1,000 MXN</span> que gastes ={" "}
                  <span className="font-bold text-[#8E44AD]">1 punto</span>
                </p>
              </div>
            </div>
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mt-4">
              <p className="text-amber-800 font-medium flex items-center gap-2">
                <AlertCircle className="w-5 h-5" />
                <span>
                  Importante: Para mantener tu membresía activa, debes realizar al menos una compra cada 6 meses. De lo
                  contrario, tu membresía se cancelará automáticamente.
                </span>
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {[
            {
              name: "Silver",
              puntos: 15,
              color: "from-slate-400 to-slate-500",
              border: "border-slate-300",
              icon: "🥈",
              benefits: [
                "5% de descuento en destinos",
                "Atención prioritaria",
                "Newsletter mensual",
                "Promociones especiales",
                "Sin costo de cancelación",
              ],
            },
            {
              name: "Gold",
              puntos: 50,
              color: "from-yellow-500 to-yellow-600",
              border: "border-yellow-500",
              popular: true,
              icon: "🥇",
              benefits: [
                "15% de descuento en destinos",
                "Atención VIP 24/7",
                "Upgrade de hotel (disp.)",
                "Acceso anticipado a ofertas",
                "Seguro de viaje básico",
                "Asesoría personalizada",
                "Cancelación hasta 48hrs",
              ],
            },
            {
              name: "Premium",
              puntos: 110,
              color: "from-purple-500 to-purple-700",
              border: "border-purple-500",
              icon: "💎",
              benefits: [
                "25% de descuento en destinos",
                "Concierge personal 24/7",
                "Upgrade automático suite",
                "Experiencias premium",
                "Seguro de viaje premium",
                "Tramitación express gratis",
                "Lounge VIP aeropuertos",
                "Traslados privados",
                "Cancelación gratuita",
                "1 viaje sorpresa anual",
              ],
            },
          ].map((plan, idx) => (
            <Card
              key={idx}
              className={`border-4 ${plan.border} hover:shadow-2xl transition-all duration-300 transform hover:scale-105 relative`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-yellow-500 text-white px-6 py-2 rounded-full font-bold text-sm shadow-lg">
                  MÁS POPULAR
                </div>
              )}
              <CardHeader className={`bg-gradient-to-br ${plan.color} text-white rounded-t-lg pb-8`}>
                <div className="text-center">
                  <span className="text-5xl mb-2 block">{plan.icon}</span>
                  <CardTitle className="text-3xl font-bold mb-2">{plan.name}</CardTitle>
                  <div className="flex items-baseline justify-center gap-2 mb-2">
                    <span className="text-5xl font-bold">{plan.puntos}</span>
                    <span className="text-lg">puntos</span>
                  </div>
                  <p className="text-white/80 text-sm">
                    Equivalente a ${(plan.puntos * 1000).toLocaleString("en-US")} MXN en compras
                  </p>
                </div>
              </CardHeader>
              <CardContent className="pt-8">
                <ul className="space-y-4 mb-8">
                  {plan.benefits.map((b, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <Check
                        className={`w-5 h-5 ${plan.name === "Gold" ? "text-yellow-600" : plan.name === "Premium" ? "text-purple-600" : "text-slate-600"} flex-shrink-0 mt-1`}
                      />
                      <span className="text-slate-700">{b}</span>
                    </li>
                  ))}
                </ul>
                <div className="text-center text-sm text-slate-500 mb-4">
                  Acumula {plan.puntos} puntos para desbloquear
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Simulador de puntos */}
        <div className="mb-16">
          <CalculadoraPuntos />
        </div>

        <Card className="border-2 border-[#E91E8C]">
          <CardHeader className="bg-gradient-to-r from-[#E91E8C] via-[#8E44AD] to-[#00BCD4] text-white">
            <CardTitle className="text-3xl text-center">Comparativa de Membresías</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-slate-100">
                  <tr>
                    <th className="p-4 text-left font-semibold text-slate-700">Beneficio</th>
                    <th className="text-center p-4 font-semibold text-slate-700">Silver (15 pts)</th>
                    <th className="text-center p-4 font-semibold text-yellow-700">Gold (50 pts)</th>
                    <th className="text-center p-4 font-semibold text-purple-700">Premium (110 pts)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {[
                    { b: "Puntos requeridos", s: "15 puntos", g: "50 puntos", p: "110 puntos" },
                    { b: "Inversión equivalente", s: "$15,000 MXN", g: "$50,000 MXN", p: "$110,000 MXN" },
                    { b: "Descuento en destinos", s: "5%", g: "15%", p: "25%" },
                    { b: "Atención al cliente", s: "Prioritaria", g: "VIP 24/7", p: "Concierge 24/7" },
                    { b: "Seguro de viaje", s: "-", g: "Básico", p: "Premium" },
                    { b: "Upgrade de hotel", s: "-", g: "Disponibilidad", p: "Automático" },
                    { b: "Cancelación gratuita", s: "-", g: "48hrs antes", p: "Cualquier momento" },
                    { b: "Tramitación de visas", s: "Costo normal", g: "50% desc.", p: "Gratis" },
                    { b: "Vigencia sin compras", s: "6 meses", g: "6 meses", p: "6 meses" },
                  ].map((row, idx) => (
                    <tr key={idx} className="hover:bg-slate-50">
                      <td className="p-4 font-medium text-slate-700">{row.b}</td>
                      <td className="p-4 text-center text-slate-600">{row.s}</td>
                      <td className="p-4 text-center text-yellow-700 font-semibold">{row.g}</td>
                      <td className="p-4 text-center text-purple-700 font-semibold">{row.p}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Aviso de vigencia */}
        <div className="mt-8 bg-gradient-to-r from-amber-50 to-orange-50 border-2 border-amber-200 rounded-xl p-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-amber-500 rounded-full flex items-center justify-center flex-shrink-0">
              <Clock className="w-6 h-6 text-white" />
            </div>
            <div>
              <h4 className="text-xl font-bold text-amber-800 mb-2">Mantén tu membresía activa</h4>
              <p className="text-amber-700">
                Para conservar los beneficios de tu membresía, es necesario realizar al menos una compra cada{" "}
                <strong>6 meses</strong>. Si transcurren 6 meses sin actividad, tu membresía se cancelará
                automáticamente y deberás volver a acumular puntos desde cero.
              </p>
              <p className="text-amber-700 mt-2">
                <strong>Tip:</strong> Puedes comprar cualquier producto o servicio (destinos, experiencias, trámites)
                para mantener tu membresía activa.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )

  // ==================== PÁGINA SOBRE NOSOTROS ====================
  const PaginaSobreNosotros = () => (
    <div className="min-h-screen">
      <section className="relative h-96 overflow-hidden">
        <Image src="/travel-team-agency-office-professionals.jpg" alt="Sobre Nosotros" fill className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-br from-[#E91E8C]/80 via-[#8E44AD]/70 to-[#00BCD4]/80"></div>
        <div className="relative z-10 flex items-center justify-center h-full text-white text-center px-4">
          <div>
            <h1 className="text-6xl font-bold mb-4">Sobre Nosotros</h1>
            <p className="text-2xl">Creando recuerdos desde 2008</p>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 py-16 space-y-16">
        <section>
          <Card className="border-2 border-[#E91E8C]">
            <CardHeader>
              <CardTitle className="text-4xl text-[#E91E8C]">¿Quiénes Somos?</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-lg text-slate-700 leading-relaxed mb-4">
                En Mundo Travel somos una agencia de viajes que nace con el propósito de transformar la manera en que
                las personas viven y disfrutan sus viajes. Nuestro objetivo es brindar un servicio personalizado,
                cercano y confiable, acompañando a cada cliente en la planeación y organización de sus aventuras.
              </p>
              <p className="text-lg text-slate-700 leading-relaxed">
                Desde 2008, hemos ayudado a miles de familias mexicanas a crear recuerdos inolvidables en los destinos
                más increíbles del mundo.
              </p>
            </CardContent>
          </Card>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Card className="border-2 border-[#00BCD4]">
            <CardHeader>
              <div className="w-16 h-16 bg-[#00BCD4] rounded-full flex items-center justify-center mb-4">
                <Star className="w-8 h-8 text-white" />
              </div>
              <CardTitle className="text-3xl text-[#00BCD4]">Nuestra Misión</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-lg text-slate-700 leading-relaxed">
                En Mundo Travel nuestra misión es iniciar este camino ofreciendo experiencias de viaje personalizadas y
                memorables, brindando un servicio cercano, asesoría experta y atención de calidad. Queremos que cada
                cliente viva no solo un viaje, sino una experiencia única que le deje recuerdos para toda la vida.
              </p>
            </CardContent>
          </Card>

          <Card className="border-2 border-[#8E44AD]">
            <CardHeader>
              <div className="w-16 h-16 bg-[#8E44AD] rounded-full flex items-center justify-center mb-4">
                <TrendingUp className="w-8 h-8 text-white" />
              </div>
              <CardTitle className="text-3xl text-[#8E44AD]">Nuestra Visión</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-lg text-slate-700 leading-relaxed">
                Nuestra visión es consolidarnos como una agencia de viajes confiable y recomendada, reconocida por la
                excelencia en la planeación y organización de viajes. Aspiramos a ser líderes en el sector turístico,
                distinguiéndonos desde nuestros primeros pasos por la creatividad, la innovación y el compromiso con
                superar las expectativas de nuestros clientes.
              </p>
            </CardContent>
          </Card>
        </section>

        <section>
          <h2 className="text-4xl font-bold text-slate-800 text-center mb-12">
            Nuestros <span className="text-[#E91E8C]">Valores</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { icon: Heart, title: "Pasión", desc: "Amamos lo que hacemos", color: "from-[#E91E8C] to-[#8E44AD]" },
              { icon: Users, title: "Cercanía", desc: "Cada cliente es familia", color: "from-[#00BCD4] to-[#8E44AD]" },
              {
                icon: Star,
                title: "Excelencia",
                desc: "Perfección en cada detalle",
                color: "from-[#8E44AD] to-[#E91E8C]",
              },
              {
                icon: Briefcase,
                title: "Profesionalismo",
                desc: "Experiencia y conocimiento",
                color: "from-[#E91E8C] to-[#00BCD4]",
              },
            ].map((v, idx) => (
              <Card
                key={idx}
                className="text-center hover:shadow-xl transition-shadow border-2 border-transparent hover:border-[#E91E8C]"
              >
                <CardHeader>
                  <div
                    className={`w-16 h-16 bg-gradient-to-br ${v.color} rounded-full flex items-center justify-center mx-auto mb-4`}
                  >
                    <v.icon className="w-8 h-8 text-white" />
                  </div>
                  <CardTitle className="text-xl text-slate-800">{v.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-slate-600">{v.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section className="bg-gradient-to-r from-[#E91E8C] via-[#8E44AD] to-[#00BCD4] text-white rounded-3xl p-12">
          <h2 className="text-4xl font-bold text-center mb-12">Mundo Travel en Números</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            {[
              { n: "16+", l: "Años de experiencia" },
              { n: "15K+", l: "Clientes felices" },
              { n: "100+", l: "Destinos disponibles" },
              { n: "98%", l: "Satisfacción del cliente" },
            ].map((s, idx) => (
              <div key={idx}>
                <p className="text-6xl font-bold mb-2">{s.n}</p>
                <p className="text-xl text-white/90">{s.l}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  )

  // ==================== PÁGINA DE LOGIN ====================
  const PaginaLogin = () => (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#00BCD4]/20 via-[#8E44AD]/20 to-[#E91E8C]/20 p-4">
      <Card className="w-full max-w-md border-4 border-[#00BCD4]/30 shadow-2xl">
        <CardHeader className="text-center space-y-4 pb-8">
          <Image src="/images/image.png" alt="Mundo Travel Logo" width={200} height={80} className="mx-auto" />
          <CardTitle className="text-3xl text-slate-800">Bienvenido a Mundo Travel</CardTitle>
          <CardDescription className="text-lg">Inicia sesión o crea tu cuenta</CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="login" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-6">
              <TabsTrigger value="login" className="text-lg">
                Iniciar Sesión
              </TabsTrigger>
              <TabsTrigger value="register" className="text-lg">
                Crear Cuenta
              </TabsTrigger>
            </TabsList>
            <TabsContent value="login">
              <LoginForm onLogin2FAComplete={handleLogin2FAComplete} />
            </TabsContent>
            <TabsContent value="register">
              <RegisterForm onRegisterComplete={handleRegisterComplete} />
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )

  // ==================== PANEL DE ADMINISTRACIÓN ====================
  const PanelAdmin = () => {
    // Estados para modal de edición
    // const [editItem, setEditItem] = useState<any>(null)
    // const [editType, setEditType] = useState<string>("")
    // const [showModal, setShowModal] = useState(false) // Renombrado a setShowModalEdicion

    // const [editReserva, setEditReserva] = useState<any>(null)
    // const [editUsuario, setEditUsuario] = useState<any>(null)
    // const [editPublicidad, setEditPublicidad] = useState<any>(null)
    // const [editPrecio, setEditPrecio] = useState<any>(null)
    // const [editOferta, setEditOferta] = useState<any>(null)

    // Datos de ejemplo para módulos
    const [reservasData, setReservasData] = useState([
      {
        id: 1,
        cliente: "Juan Pérez",
        destino: "Cancún",
        fecha: "15/01/2025",
        personas: 2,
        total: 35000,
        estado: "Confirmada",
      },
      {
        id: 2,
        cliente: "María García",
        destino: "París",
        fecha: "20/02/2025",
        personas: 4,
        total: 120000,
        estado: "Pendiente",
      },
      {
        id: 3,
        cliente: "Carlos López",
        destino: "Tokio",
        fecha: "10/03/2025",
        personas: 1,
        total: 45000,
        estado: "Confirmada",
      },
      {
        id: 4,
        cliente: "Ana Martínez",
        destino: "Roma",
        fecha: "05/04/2025",
        personas: 3,
        total: 75000,
        estado: "Cancelada",
      },
      {
        id: 5,
        cliente: "Roberto Sánchez",
        destino: "Maldivas",
        fecha: "25/05/2025",
        personas: 2,
        total: 180000,
        estado: "Pendiente",
      },
    ])

    const [usuariosData, setUsuariosData] = useState([
      {
        id: 1,
        nombre: "Juan Pérez",
        email: "juan@email.com",
        membresia: "Gold",
        puntos: 52,
        ultimaCompra: "10/12/2024",
        estado: "Activo",
      },
      {
        id: 2,
        nombre: "María García",
        email: "maria@email.com",
        membresia: "Premium",
        puntos: 125,
        ultimaCompra: "05/12/2024",
        estado: "Activo",
      },
      {
        id: 3,
        nombre: "Carlos López",
        email: "carlos@email.com",
        membresia: "Silver",
        puntos: 18,
        ultimaCompra: "01/11/2024",
        estado: "Activo",
      },
      {
        id: 4,
        nombre: "Ana Martínez",
        email: "ana@email.com",
        membresia: "Sin membresía",
        puntos: 5,
        ultimaCompra: "15/08/2024",
        estado: "Inactivo",
      },
      {
        id: 5,
        nombre: "Roberto Sánchez",
        email: "roberto@email.com",
        membresia: "Gold",
        puntos: 67,
        ultimaCompra: "20/12/2024",
        estado: "Activo",
      },
    ])

    const [publicidadData, setPublicidadData] = useState([
      {
        id: 1,
        nombre: "Promo Verano",
        plataforma: "Facebook",
        presupuesto: 15000,
        impresiones: 125000,
        clicks: 3200,
        conversiones: 45,
        estado: "Activa",
      },
      {
        id: 2,
        nombre: "Descuento París",
        plataforma: "Google",
        presupuesto: 20000,
        impresiones: 200000,
        clicks: 5600,
        conversiones: 78,
        estado: "Activa",
      },
      {
        id: 3,
        nombre: "Tokio Express",
        plataforma: "Instagram",
        presupuesto: 10000,
        impresiones: 85000,
        clicks: 2100,
        conversiones: 32,
        estado: "Pausada",
      },
      {
        id: 4,
        nombre: "Caribe Mágico",
        plataforma: "TikTok",
        presupuesto: 8000,
        impresiones: 150000,
        clicks: 4500,
        conversiones: 28,
        estado: "Activa",
      },
    ])

    const [preciosData, setPreciosData] = useState([
      { id: 1, destino: "París", precioBase: 22000, margen: 15, precioFinal: 25300, temporada: "Alta" },
      { id: 2, destino: "Cancún", precioBase: 12000, margen: 20, precioFinal: 14400, temporada: "Alta" },
      { id: 3, destino: "Tokio", precioBase: 30000, margen: 18, precioFinal: 35400, temporada: "Media" },
      { id: 4, destino: "Roma", precioBase: 18000, margen: 15, precioFinal: 20700, temporada: "Alta" },
      { id: 5, destino: "Maldivas", precioBase: 40000, margen: 25, precioFinal: 50000, temporada: "Alta" },
    ])

    const [ofertasData, setOfertasData] = useState([
      {
        id: 1,
        codigo: "MUNDO20",
        descuento: 20,
        tipo: "Porcentaje",
        usos: 156,
        limite: 500,
        vigencia: "31/01/2025",
        estado: "Activo",
      },
      {
        id: 2,
        codigo: "VIAJERO10",
        descuento: 10,
        tipo: "Porcentaje",
        usos: 89,
        limite: 200,
        vigencia: "28/02/2025",
        estado: "Activo",
      },
      {
        id: 3,
        codigo: "PREMIUM30",
        descuento: 30,
        tipo: "Porcentaje",
        usos: 23,
        limite: 50,
        vigencia: "15/01/2025",
        estado: "Activo",
      },
      {
        id: 4,
        codigo: "VERANO25",
        descuento: 25,
        tipo: "Porcentaje",
        usos: 200,
        limite: 200,
        vigencia: "01/12/2024",
        estado: "Expirado",
      },
      {
        id: 5,
        codigo: "BIENVENIDO15",
        descuento: 15,
        tipo: "Porcentaje",
        usos: 412,
        limite: 1000,
        vigencia: "31/12/2025",
        estado: "Activo",
      },
    ])

    const pagosEjemplo = [
      { id: 1001, cliente: "Juan Pérez", monto: 35000, metodo: "Tarjeta", estado: "Completado", fecha: "10/12/2024" },
      {
        id: 1002,
        cliente: "María García",
        monto: 120000,
        metodo: "Transferencia",
        estado: "Pendiente",
        fecha: "12/12/2024",
      },
      { id: 1003, cliente: "Carlos López", monto: 45000, metodo: "PayPal", estado: "Completado", fecha: "08/12/2024" },
      {
        id: 1004,
        cliente: "Ana Martínez",
        monto: 75000,
        metodo: "Tarjeta",
        estado: "Reembolsado",
        fecha: "05/12/2024",
      },
      {
        id: 1005,
        cliente: "Roberto Sánchez",
        monto: 180000,
        metodo: "Tarjeta",
        estado: "Completado",
        fecha: "15/12/2024",
      },
    ]

    // Función para guardar ediciones (reemplaza guardarEdicion y las llamadas a setEditItem/setEditReserva/etc.)
    const guardarEdicion = () => {
      if (editando.tipo === "destino" && editando.item) {
        setDestinos(destinos.map((d) => (d.id === editando.item.id ? editando.item : d)))
      } else if (editando.tipo === "experiencia" && editando.item) {
        setExperiencias(experiencias.map((e) => (e.id === editando.item.id ? editando.item : e)))
      } else if (editando.tipo === "reserva" && editando.item) {
        setReservasData(reservasData.map((r) => (r.id === editando.item.id ? editando.item : r)))
      } else if (editando.tipo === "usuario" && editando.item) {
        setUsuariosData(usuariosData.map((u) => (u.id === editando.item.id ? editando.item : u)))
      } else if (editando.tipo === "publicidad" && editando.item) {
        setPublicidadData(publicidadData.map((p) => (p.id === editando.item.id ? editando.item : p)))
      } else if (editando.tipo === "precio" && editando.item) {
        const nuevoMargen = editando.item.margen
        const nuevoPrecioFinal = Math.round(editando.item.precioBase * (1 + nuevoMargen / 100))
        setPreciosData(
          preciosData.map((p) => (p.id === editando.item.id ? { ...editando.item, precioFinal: nuevoPrecioFinal } : p)),
        )
      } else if (editando.tipo === "oferta" && editando.item) {
        setOfertasData(ofertasData.map((o) => (o.id === editando.item.id ? editando.item : o)))
      }
      setShowModalEdicion(false)
      setEditando({ tipo: "", item: null })
    }

    // Funciones para eliminar (adaptadas para usar editando.item)
    const eliminarItem = (id: number, tipo: string) => {
      switch (tipo) {
        case "reserva":
          setReservasData(reservasData.filter((r) => r.id !== id))
          break
        case "usuario":
          setUsuariosData(usuariosData.filter((u) => u.id !== id))
          break
        case "publicidad":
          setPublicidadData(publicidadData.filter((p) => p.id !== id))
          break
        case "precio":
          setPreciosData(preciosData.filter((p) => p.id !== id))
          break
        case "oferta":
          setOfertasData(ofertasData.filter((o) => o.id !== id))
          break
        case "destino":
          setDestinos(destinos.filter((d) => d.id !== id))
          break
        case "experiencia":
          setExperiencias(experiencias.filter((e) => e.id !== id))
          break
        default:
          break
      }
    }

    if (!usuario || usuario.rol !== "admin") {
      return (
        <div className="min-h-screen flex items-center justify-center">
          <Card className="p-8 text-center">
            <XCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-slate-800 mb-2">Acceso Denegado</h2>
            <p className="text-slate-600 mb-4">No tienes permisos para acceder a esta sección</p>
            <Button onClick={() => cambiarPagina("login")} className="bg-[#E91E8C]">
              Iniciar Sesión
            </Button>
          </Card>
        </div>
      )
    }

    return (
      <div className="min-h-screen bg-slate-100">
        {/* Modal de Edición Universal */}
        {showModalEdicion && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
            <Card className="w-full max-w-lg max-h-[90vh] overflow-y-auto">
              <CardHeader className="bg-gradient-to-r from-[#E91E8C] to-[#8E44AD] text-white">
                <CardTitle>
                  {editando.item ? "Editar" : "Agregar"}{" "}
                  {editando.tipo.charAt(0).toUpperCase() + editando.tipo.slice(1)}
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-4">
                {/* Modal para Destinos */}
                {editando.tipo === "destino" && (
                  <>
                    <div>
                      <Label>Nombre</Label>
                      <Input
                        value={editando.item?.nombre || ""}
                        onChange={(e) =>
                          setEditando({ ...editando, item: { ...editando.item, nombre: e.target.value } })
                        }
                      />
                    </div>
                    <div>
                      <Label>País</Label>
                      <Input
                        value={editando.item?.pais || ""}
                        onChange={(e) => setEditando({ ...editando, item: { ...editando.item, pais: e.target.value } })}
                      />
                    </div>
                    <div>
                      <Label>Precio (MXN)</Label>
                      <Input
                        type="number"
                        value={editando.item?.precio || ""}
                        onChange={(e) =>
                          setEditando({ ...editando, item: { ...editando.item, precio: Number(e.target.value) } })
                        }
                      />
                    </div>
                    <div>
                      <Label>Duración</Label>
                      <Input
                        value={editando.item?.duracion || ""}
                        onChange={(e) =>
                          setEditando({ ...editando, item: { ...editando.item, duracion: e.target.value } })
                        }
                      />
                    </div>
                    <div>
                      <Label>Rating</Label>
                      <Input
                        type="number"
                        step="0.1"
                        min="0"
                        max="5"
                        value={editando.item?.rating || ""}
                        onChange={(e) =>
                          setEditando({ ...editando, item: { ...editando.item, rating: Number(e.target.value) } })
                        }
                      />
                    </div>
                    {/* Imagen y descripción podrían añadirse aquí */}
                  </>
                )}

                {/* Modal para Experiencias */}
                {editando.tipo === "experiencia" && (
                  <>
                    <div>
                      <Label>Nombre</Label>
                      <Input
                        value={editando.item?.nombre || ""}
                        onChange={(e) =>
                          setEditando({ ...editando, item: { ...editando.item, nombre: e.target.value } })
                        }
                      />
                    </div>
                    <div>
                      <Label>Tipo</Label>
                      <Input
                        value={editando.item?.tipo || ""}
                        onChange={(e) => setEditando({ ...editando, item: { ...editando.item, tipo: e.target.value } })}
                      />
                    </div>
                    <div>
                      <Label>Precio (MXN)</Label>
                      <Input
                        type="number"
                        value={editando.item?.precio || ""}
                        onChange={(e) =>
                          setEditando({ ...editando, item: { ...editando.item, precio: Number(e.target.value) } })
                        }
                      />
                    </div>
                    <div>
                      <Label>Duración</Label>
                      <Input
                        value={editando.item?.duracion || ""}
                        onChange={(e) =>
                          setEditando({ ...editando, item: { ...editando.item, duracion: e.target.value } })
                        }
                      />
                    </div>
                  </>
                )}

                {/* Modal para Reservas */}
                {editando.tipo === "reserva" && (
                  <>
                    <div>
                      <Label>Cliente</Label>
                      <Input
                        value={editando.item?.cliente || ""}
                        onChange={(e) =>
                          setEditando({ ...editando, item: { ...editando.item, cliente: e.target.value } })
                        }
                      />
                    </div>
                    <div>
                      <Label>Destino</Label>
                      <Input
                        value={editando.item?.destino || ""}
                        onChange={(e) =>
                          setEditando({ ...editando, item: { ...editando.item, destino: e.target.value } })
                        }
                      />
                    </div>
                    <div>
                      <Label>Fecha</Label>
                      <Input
                        value={editando.item?.fecha || ""}
                        onChange={(e) =>
                          setEditando({ ...editando, item: { ...editando.item, fecha: e.target.value } })
                        }
                      />
                    </div>
                    <div>
                      <Label>Personas</Label>
                      <Input
                        type="number"
                        value={editando.item?.personas || ""}
                        onChange={(e) =>
                          setEditando({ ...editando, item: { ...editando.item, personas: Number(e.target.value) } })
                        }
                      />
                    </div>
                    <div>
                      <Label>Total (MXN)</Label>
                      <Input
                        type="number"
                        value={editando.item?.total || ""}
                        onChange={(e) =>
                          setEditando({ ...editando, item: { ...editando.item, total: Number(e.target.value) } })
                        }
                      />
                    </div>
                    <div>
                      <Label>Estado</Label>
                      <select
                        value={editando.item?.estado || "Pendiente"}
                        onChange={(e) =>
                          setEditando({ ...editando, item: { ...editando.item, estado: e.target.value } })
                        }
                        className="w-full p-2 border rounded-lg"
                      >
                        <option value="Confirmada">Confirmada</option>
                        <option value="Pendiente">Pendiente</option>
                        <option value="Cancelada">Cancelada</option>
                      </select>
                    </div>
                  </>
                )}

                {/* Modal para Usuarios */}
                {editando.tipo === "usuario" && (
                  <>
                    <div>
                      <Label>Nombre</Label>
                      <Input
                        value={editando.item?.nombre || ""}
                        onChange={(e) =>
                          setEditando({ ...editando, item: { ...editando.item, nombre: e.target.value } })
                        }
                      />
                    </div>
                    <div>
                      <Label>Email</Label>
                      <Input
                        value={editando.item?.email || ""}
                        onChange={(e) =>
                          setEditando({ ...editando, item: { ...editando.item, email: e.target.value } })
                        }
                      />
                    </div>
                    <div>
                      <Label>Membresía</Label>
                      <select
                        value={editando.item?.membresia || "Sin membresía"}
                        onChange={(e) =>
                          setEditando({ ...editando, item: { ...editando.item, membresia: e.target.value } })
                        }
                        className="w-full p-2 border rounded-lg"
                      >
                        <option value="Sin membresía">Sin membresía</option>
                        <option value="Silver">Silver</option>
                        <option value="Gold">Gold</option>
                        <option value="Premium">Premium</option>
                      </select>
                    </div>
                    <div>
                      <Label>Puntos</Label>
                      <Input
                        type="number"
                        value={editando.item?.puntos || ""}
                        onChange={(e) =>
                          setEditando({ ...editando, item: { ...editando.item, puntos: Number(e.target.value) } })
                        }
                      />
                    </div>
                    <div>
                      <Label>Estado</Label>
                      <select
                        value={editando.item?.estado || "Activo"}
                        onChange={(e) =>
                          setEditando({ ...editando, item: { ...editando.item, estado: e.target.value } })
                        }
                        className="w-full p-2 border rounded-lg"
                      >
                        <option value="Activo">Activo</option>
                        <option value="Inactivo">Inactivo</option>
                      </select>
                    </div>
                  </>
                )}

                {/* Modal para Publicidad */}
                {editando.tipo === "publicidad" && (
                  <>
                    <div>
                      <Label>Nombre de Campaña</Label>
                      <Input
                        value={editando.item?.nombre || ""}
                        onChange={(e) =>
                          setEditando({ ...editando, item: { ...editando.item, nombre: e.target.value } })
                        }
                      />
                    </div>
                    <div>
                      <Label>Plataforma</Label>
                      <select
                        value={editando.item?.plataforma || "Facebook"}
                        onChange={(e) =>
                          setEditando({ ...editando, item: { ...editando.item, plataforma: e.target.value } })
                        }
                        className="w-full p-2 border rounded-lg"
                      >
                        <option value="Facebook">Facebook</option>
                        <option value="Google">Google</option>
                        <option value="Instagram">Instagram</option>
                        <option value="TikTok">TikTok</option>
                      </select>
                    </div>
                    <div>
                      <Label>Presupuesto (MXN)</Label>
                      <Input
                        type="number"
                        value={editando.item?.presupuesto || ""}
                        onChange={(e) =>
                          setEditando({ ...editando, item: { ...editando.item, presupuesto: Number(e.target.value) } })
                        }
                      />
                    </div>
                    <div>
                      <Label>Estado</Label>
                      <select
                        value={editando.item?.estado || "Activa"}
                        onChange={(e) =>
                          setEditando({ ...editando, item: { ...editando.item, estado: e.target.value } })
                        }
                        className="w-full p-2 border rounded-lg"
                      >
                        <option value="Activa">Activa</option>
                        <option value="Pausada">Pausada</option>
                        <option value="Finalizada">Finalizada</option>
                      </select>
                    </div>
                  </>
                )}

                {/* Modal para Precios */}
                {editando.tipo === "precio" && (
                  <>
                    <div>
                      <Label>Destino</Label>
                      <Input
                        value={editando.item?.destino || ""}
                        onChange={(e) =>
                          setEditando({ ...editando, item: { ...editando.item, destino: e.target.value } })
                        }
                      />
                    </div>
                    <div>
                      <Label>Precio Base (MXN)</Label>
                      <Input
                        type="number"
                        value={editando.item?.precioBase || ""}
                        onChange={(e) =>
                          setEditando({ ...editando, item: { ...editando.item, precioBase: Number(e.target.value) } })
                        }
                      />
                    </div>
                    <div>
                      <Label>Margen (%)</Label>
                      <Input
                        type="number"
                        value={editando.item?.margen || ""}
                        onChange={(e) =>
                          setEditando({ ...editando, item: { ...editando.item, margen: Number(e.target.value) } })
                        }
                      />
                    </div>
                    <div>
                      <Label>Temporada</Label>
                      <select
                        value={editando.item?.temporada || "Alta"}
                        onChange={(e) =>
                          setEditando({ ...editando, item: { ...editando.item, temporada: e.target.value } })
                        }
                        className="w-full p-2 border rounded-lg"
                      >
                        <option value="Alta">Alta</option>
                        <option value="Media">Media</option>
                        <option value="Baja">Baja</option>
                      </select>
                    </div>
                  </>
                )}

                {/* Modal para Ofertas */}
                {editando.tipo === "oferta" && (
                  <>
                    <div>
                      <Label>Código</Label>
                      <Input
                        value={editando.item?.codigo || ""}
                        onChange={(e) =>
                          setEditando({ ...editando, item: { ...editando.item, codigo: e.target.value } })
                        }
                      />
                    </div>
                    <div>
                      <Label>Descuento (%)</Label>
                      <Input
                        type="number"
                        value={editando.item?.descuento || ""}
                        onChange={(e) =>
                          setEditando({ ...editando, item: { ...editando.item, descuento: Number(e.target.value) } })
                        }
                      />
                    </div>
                    <div>
                      <Label>Límite de Usos</Label>
                      <Input
                        type="number"
                        value={editando.item?.limite || ""}
                        onChange={(e) =>
                          setEditando({ ...editando, item: { ...editando.item, limite: Number(e.target.value) } })
                        }
                      />
                    </div>
                    <div>
                      <Label>Vigencia</Label>
                      <Input
                        value={editando.item?.vigencia || ""}
                        onChange={(e) =>
                          setEditando({ ...editando, item: { ...editando.item, vigencia: e.target.value } })
                        }
                      />
                    </div>
                    <div>
                      <Label>Estado</Label>
                      <select
                        value={editando.item?.estado || "Activo"}
                        onChange={(e) =>
                          setEditando({ ...editando, item: { ...editando.item, estado: e.target.value } })
                        }
                        className="w-full p-2 border rounded-lg"
                      >
                        <option value="Activo">Activo</option>
                        <option value="Expirado">Expirado</option>
                        <option value="Pausado">Pausado</option>
                      </select>
                    </div>
                  </>
                )}

                <div className="flex gap-3 pt-4">
                  <Button
                    onClick={guardarEdicion}
                    className="flex-1 bg-gradient-to-r from-[#E91E8C] to-[#8E44AD] text-white"
                  >
                    <Save className="w-4 h-4 mr-2" />
                    Guardar
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => {
                      setShowModalEdicion(false)
                      setEditando({ tipo: "", item: null })
                    }}
                    className="flex-1"
                  >
                    Cancelar
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Sidebar */}
        <div className="flex">
          {sidebarAdminAbierto && (
            <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setSidebarAdminAbierto(false)} />
          )}

          <div
            className={`
            w-64 bg-gradient-to-b from-slate-800 to-slate-900 h-screen fixed left-0 top-0 z-50
            flex flex-col
            transform transition-transform duration-300 ease-in-out
            ${sidebarAdminAbierto ? "translate-x-0" : "-translate-x-full"}
            lg:translate-x-0
          `}
          >
            <button
              onClick={() => setSidebarAdminAbierto(false)}
              className="absolute top-4 right-4 text-white lg:hidden"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="flex items-center gap-3 p-4 pt-6">
              <div className="w-10 h-10 bg-gradient-to-br from-[#E91E8C] to-[#8E44AD] rounded-full flex items-center justify-center">
                <Briefcase className="w-5 h-5 text-white" />
              </div>
              <div>
                <h2 className="text-white font-bold">Admin Panel</h2>
                <p className="text-slate-400 text-sm">Mundo Travel</p>
              </div>
            </div>

            <nav className="flex-1 overflow-y-auto space-y-2 px-4 py-4">
              {[
                { id: "dashboard", icon: Home, label: "Dashboard" },
                { id: "destinos", icon: MapPin, label: "Destinos" },
                { id: "experiencias", icon: Star, label: "Experiencias" },
                { id: "reservas", icon: Calendar, label: "Reservas" },
                { id: "usuarios", icon: Users, label: "Usuarios" },
                { id: "publicidad", icon: TrendingUp, label: "Publicidad" },
                { id: "precios", icon: DollarSign, label: "Precios" },
                { id: "ofertas", icon: Tag, label: "Ofertas" },
                { id: "pagos", icon: CreditCard, label: "Pagos" },
                { id: "reportes", icon: FileText, label: "Reportes" },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setModuloAdmin(item.id)
                    setSidebarAdminAbierto(false)
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                    moduloAdmin === item.id
                      ? "bg-gradient-to-r from-[#E91E8C] to-[#8E44AD] text-white"
                      : "text-slate-400 hover:bg-slate-700 hover:text-white"
                  }`}
                >
                  <item.icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </button>
              ))}
            </nav>

            <div className="p-4 border-t border-slate-700">
              <Button
                onClick={() => {
                  cambiarPagina("inicio")
                  setUsuario(null)
                }}
                variant="ghost"
                className="w-full text-red-400 hover:text-white hover:bg-red-600/30 bg-transparent"
              >
                <LogOut className="w-5 h-5 mr-2" />
                Cerrar Sesión
              </Button>
            </div>
          </div>

          {/* Contenido Principal */}
          <div className="w-full lg:ml-64 flex-1 min-h-screen bg-slate-100">
            {/* Header móvil fijo */}
            <div className="lg:hidden fixed top-0 left-0 right-0 flex items-center justify-between bg-slate-800 px-4 py-3 z-[60] shadow-lg">
              <button
                onClick={() => setSidebarAdminAbierto(true)}
                className="text-white p-2 hover:bg-slate-700 rounded-lg"
              >
                <Menu className="w-6 h-6" />
              </button>
              <h2 className="text-white font-bold">Admin Panel</h2>
              <div className="w-10" />
            </div>

            {/* Contenido con padding-top para el header fijo en móvil */}
            <div className="p-4 lg:p-8 pt-20 lg:pt-8">
              {/* Dashboard con gráficas completas */}
              {moduloAdmin === "dashboard" && (
                <div className="space-y-6">
                  <h1 className="text-4xl font-bold text-slate-800">Dashboard</h1>

                  {/* KPIs principales */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <Card className="bg-gradient-to-br from-[#E91E8C] to-[#8E44AD] text-white">
                      <CardContent className="p-6">
                        <div className="flex justify-between items-start">
                          <div>
                            <p className="text-white/80 text-sm">Ventas Totales</p>
                            <p className="text-3xl font-bold mt-1">$2.4M</p>
                            <p className="text-sm text-green-200 flex items-center mt-2">
                              <ArrowUpRight className="w-4 h-4 mr-1" />
                              +15% vs mes anterior
                            </p>
                          </div>
                          <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                            <DollarSign className="w-6 h-6" />
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="bg-gradient-to-br from-[#00BCD4] to-[#0097A7] text-white">
                      <CardContent className="p-6">
                        <div className="flex justify-between items-start">
                          <div>
                            <p className="text-white/80 text-sm">Reservas</p>
                            <p className="text-3xl font-bold mt-1">847</p>
                            <p className="text-sm text-green-200 flex items-center mt-2">
                              <ArrowUpRight className="w-4 h-4 mr-1" />
                              +23% vs mes anterior
                            </p>
                          </div>
                          <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                            <Calendar className="w-6 h-6" />
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="bg-gradient-to-br from-[#8E44AD] to-[#6C3483] text-white">
                      <CardContent className="p-6">
                        <div className="flex justify-between items-start">
                          <div>
                            <p className="text-white/80 text-sm">Usuarios Activos</p>
                            <p className="text-3xl font-bold mt-1">3,542</p>
                            <p className="text-sm text-green-200 flex items-center mt-2">
                              <ArrowUpRight className="w-4 h-4 mr-1" />
                              +8% vs mes anterior
                            </p>
                          </div>
                          <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                            <Users className="w-6 h-6" />
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="bg-gradient-to-br from-emerald-500 to-emerald-600 text-white">
                      <CardContent className="p-6">
                        <div className="flex justify-between items-start">
                          <div>
                            <p className="text-white/80 text-sm">Tasa Conversión</p>
                            <p className="text-3xl font-bold mt-1">4.8%</p>
                            <p className="text-sm text-red-200 flex items-center mt-2">
                              <ArrowDownRight className="w-4 h-4 mr-1" />
                              -2% vs mes anterior
                            </p>
                          </div>
                          <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                            <Percent className="w-6 h-6" />
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Gráficas principales */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Gráfica de Ventas Mensuales */}
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <BarChart3 className="w-5 h-5 text-[#E91E8C]" />
                          Ventas Mensuales 2024
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="h-64 flex items-end justify-around gap-2 pt-4">
                          {[
                            { mes: "Ene", valor: 180, meta: 150 },
                            { mes: "Feb", valor: 220, meta: 180 },
                            { mes: "Mar", valor: 150, meta: 200 },
                            { mes: "Abr", valor: 280, meta: 220 },
                            { mes: "May", valor: 320, meta: 250 },
                            { mes: "Jun", valor: 250, meta: 280 },
                            { mes: "Jul", valor: 380, meta: 300 },
                            { mes: "Ago", valor: 420, meta: 350 },
                            { mes: "Sep", valor: 350, meta: 380 },
                            { mes: "Oct", valor: 480, meta: 400 },
                            { mes: "Nov", valor: 520, meta: 450 },
                            { mes: "Dic", valor: 600, meta: 500 },
                          ].map((item, i) => (
                            <div key={i} className="flex flex-col items-center gap-1 flex-1">
                              <div className="relative w-full flex justify-center gap-1">
                                <div
                                  className="w-3 bg-gradient-to-t from-[#E91E8C] to-[#8E44AD] rounded-t transition-all hover:opacity-80"
                                  style={{ height: `${item.valor / 3}px` }}
                                  title={`Ventas: $${item.valor}K`}
                                />
                                <div
                                  className="w-3 bg-slate-300 rounded-t transition-all hover:opacity-80"
                                  style={{ height: `${item.meta / 3}px` }}
                                  title={`Meta: $${item.meta}K`}
                                />
                              </div>
                              <span className="text-xs text-slate-600">{item.mes}</span>
                            </div>
                          ))}
                        </div>
                        <div className="flex justify-center gap-6 mt-4">
                          <div className="flex items-center gap-2">
                            <div className="w-3 h-3 bg-gradient-to-r from-[#E91E8C] to-[#8E44AD] rounded" />
                            <span className="text-sm text-slate-600">Ventas</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="w-3 h-3 bg-slate-300 rounded" />
                            <span className="text-sm text-slate-600">Meta</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Gráfica de Destinos Populares */}
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <PieChart className="w-5 h-5 text-[#00BCD4]" />
                          Destinos Más Vendidos
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="flex items-center justify-center">
                          <div className="relative w-48 h-48">
                            {/* Círculo del gráfico de pie simulado */}
                            <svg viewBox="0 0 100 100" className="w-full h-full transform -rotate-90">
                              <circle
                                cx="50"
                                cy="50"
                                r="40"
                                fill="none"
                                stroke="#E91E8C"
                                strokeWidth="20"
                                strokeDasharray="75.4 175.9"
                              />
                              <circle
                                cx="50"
                                cy="50"
                                r="40"
                                fill="none"
                                stroke="#8E44AD"
                                strokeWidth="20"
                                strokeDasharray="50.3 200"
                                strokeDashoffset="-75.4"
                              />
                              <circle
                                cx="50"
                                cy="50"
                                r="40"
                                fill="none"
                                stroke="#00BCD4"
                                strokeWidth="20"
                                strokeDasharray="37.7 213.6"
                                strokeDashoffset="-125.7"
                              />
                              <circle
                                cx="50"
                                cy="50"
                                r="40"
                                fill="none"
                                stroke="#FFC107"
                                strokeWidth="20"
                                strokeDasharray="25.1 226.2"
                                strokeDashoffset="-163.4"
                              />
                              <circle
                                cx="50"
                                cy="50"
                                r="40"
                                fill="none"
                                stroke="#4CAF50"
                                strokeWidth="20"
                                strokeDasharray="62.8 188.5"
                                strokeDashoffset="-188.5"
                              />
                            </svg>
                            <div className="absolute inset-0 flex items-center justify-center">
                              <div className="text-center">
                                <p className="text-2xl font-bold text-slate-800">847</p>
                                <p className="text-sm text-slate-600">Total</p>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-3 mt-6">
                          {[
                            { nombre: "Cancún", porcentaje: 30, color: "bg-[#E91E8C]", ventas: 254 },
                            { nombre: "París", porcentaje: 20, color: "bg-[#8E44AD]", ventas: 169 },
                            { nombre: "Tokio", porcentaje: 15, color: "bg-[#00BCD4]", ventas: 127 },
                            { nombre: "Roma", porcentaje: 10, color: "bg-[#FFC107]", ventas: 85 },
                            { nombre: "Otros", porcentaje: 25, color: "bg-[#4CAF50]", ventas: 212 },
                          ].map((item) => (
                            <div key={item.nombre} className="flex items-center gap-2">
                              <div className={`w-3 h-3 rounded ${item.color}`} />
                              <span className="text-sm text-slate-700">{item.nombre}</span>
                              <span className="text-sm text-slate-500 ml-auto">{item.porcentaje}%</span>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Más gráficas */}
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Rendimiento por Membresía */}
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg">Usuarios por Membresía</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        {[
                          { tipo: "Premium", cantidad: 245, color: "from-purple-500 to-purple-700", porcentaje: 7 },
                          { tipo: "Gold", cantidad: 892, color: "from-yellow-500 to-yellow-600", porcentaje: 25 },
                          { tipo: "Silver", cantidad: 1205, color: "from-slate-400 to-slate-500", porcentaje: 34 },
                          {
                            tipo: "Sin membresía",
                            cantidad: 1200,
                            color: "from-slate-200 to-slate-300",
                            porcentaje: 34,
                          },
                        ].map((item) => (
                          <div key={item.tipo}>
                            <div className="flex justify-between mb-1">
                              <span className="text-sm font-medium text-slate-700">{item.tipo}</span>
                              <span className="text-sm text-slate-600">
                                {item.cantidad} ({item.porcentaje}%)
                              </span>
                            </div>
                            <div className="w-full bg-slate-200 rounded-full h-2">
                              <div
                                className={`h-2 rounded-full bg-gradient-to-r ${item.color}`}
                                style={{ width: `${item.porcentaje}%` }}
                              />
                            </div>
                          </div>
                        ))}
                      </CardContent>
                    </Card>

                    {/* Actividad Reciente */}
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg">Actividad Reciente</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          {[
                            {
                              accion: "Nueva reserva",
                              usuario: "Juan P.",
                              tiempo: "Hace 5 min",
                              icon: Calendar,
                              color: "text-[#E91E8C]",
                            },
                            {
                              accion: "Pago recibido",
                              usuario: "María G.",
                              tiempo: "Hace 12 min",
                              icon: CreditCard,
                              color: "text-green-500",
                            },
                            {
                              accion: "Usuario registrado",
                              usuario: "Carlos L.",
                              tiempo: "Hace 30 min",
                              icon: UserCheck,
                              color: "text-[#00BCD4]",
                            },
                            {
                              accion: "Cancelación",
                              usuario: "Ana M.",
                              tiempo: "Hace 1 hr",
                              icon: XCircle,
                              color: "text-red-500",
                            },
                            {
                              accion: "Nueva reseña",
                              usuario: "Roberto S.",
                              tiempo: "Hace 2 hr",
                              icon: Star,
                              color: "text-yellow-500",
                            },
                          ].map((item, i) => (
                            <div key={i} className="flex items-center gap-3">
                              <div
                                className={`w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center ${item.color}`}
                              >
                                <item.icon className="w-4 h-4" />
                              </div>
                              <div className="flex-1">
                                <p className="text-sm font-medium text-slate-800">{item.accion}</p>
                                <p className="text-xs text-slate-500">{item.usuario}</p>
                              </div>
                              <span className="text-xs text-slate-400">{item.tiempo}</span>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>

                    {/* Métricas de Conversión */}
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg">Métricas Clave</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-6">
                        <div className="text-center">
                          <div className="relative w-32 h-32 mx-auto">
                            <svg viewBox="0 0 100 100" className="w-full h-full transform -rotate-90">
                              <circle cx="50" cy="50" r="40" fill="none" stroke="#e5e7eb" strokeWidth="8" />
                              <circle
                                cx="50"
                                cy="50"
                                r="40"
                                fill="none"
                                stroke="url(#gradient)"
                                strokeWidth="8"
                                strokeDasharray="201"
                                strokeDashoffset="80"
                                strokeLinecap="round"
                              />
                              <defs>
                                <linearGradient id="gradient">
                                  <stop offset="0%" stopColor="#E91E8C" />
                                  <stop offset="100%" stopColor="#00BCD4" />
                                </linearGradient>
                              </defs>
                            </svg>
                            <div className="absolute inset-0 flex items-center justify-center">
                              <span className="text-2xl font-bold text-slate-800">68%</span>
                            </div>
                          </div>
                          <p className="text-sm text-slate-600 mt-2">Satisfacción del Cliente</p>
                        </div>
                        <div className="grid grid-cols-2 gap-4 text-center">
                          <div>
                            <p className="text-2xl font-bold text-[#E91E8C]">$28.5K</p>
                            <p className="text-xs text-slate-600">Ticket Promedio</p>
                          </div>
                          <div>
                            <p className="text-2xl font-bold text-[#00BCD4]">4.2</p>
                            <p className="text-xs text-slate-600">Días para Cerrar</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              )}

              {/* Módulo Destinos */}
              {moduloAdmin === "destinos" && (
                <div className="space-y-6">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <h1 className="text-2xl lg:text-4xl font-bold text-slate-800">Gestión de Destinos</h1>
                    <Button
                      onClick={() => {
                        setEditando({ tipo: "destino", item: null })
                        setShowModalEdicion(true)
                      }}
                      className="bg-gradient-to-r from-[#E91E8C] to-[#8E44AD] text-white w-full sm:w-auto"
                    >
                      <Plus className="w-5 h-5 mr-2" />
                      Nuevo Destino
                    </Button>
                  </div>
                  <Card className="overflow-hidden">
                    <CardContent className="p-0">
                      <div className="overflow-x-auto">
                        <table className="w-full min-w-[600px]">
                          <thead className="bg-slate-100">
                            <tr>
                              <th className="p-4 text-left">Destino</th>
                              <th className="p-4 text-left">País</th>
                              <th className="p-4 text-left">Precio</th>
                              <th className="p-4 text-left">Rating</th>
                              <th className="p-4 text-left">Acciones</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y">
                            {destinos.map((destino) => (
                              <tr key={destino.id} className="hover:bg-slate-50">
                                <td className="p-4 font-semibold">{destino.nombre}</td>
                                <td className="p-4">{destino.pais}</td>
                                <td className="p-4">${destino.precio.toLocaleString("en-US")}</td>
                                <td className="p-4">
                                  <span className="flex items-center gap-1">
                                    <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                                    {destino.rating}
                                  </span>
                                </td>
                                <td className="p-4">
                                  <div className="flex gap-2">
                                    <Button
                                      size="sm"
                                      variant="outline"
                                      className="border-[#00BCD4] text-[#00BCD4] hover:bg-[#00BCD4] hover:text-white bg-transparent"
                                      onClick={() => {
                                        setEditando({ tipo: "destino", item: destino })
                                        setShowModalEdicion(true)
                                      }}
                                    >
                                      <Edit className="w-4 h-4" />
                                    </Button>
                                    <Button
                                      size="sm"
                                      variant="outline"
                                      className="border-red-500 text-red-500 hover:bg-red-500 hover:text-white bg-transparent"
                                      onClick={() => eliminarItem(destino.id, "destino")}
                                    >
                                      <Trash2 className="w-4 h-4" />
                                    </Button>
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

              {/* Módulo Experiencias - igual con scroll horizontal */}
              {moduloAdmin === "experiencias" && (
                <div className="space-y-6">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <h1 className="text-2xl lg:text-4xl font-bold text-slate-800">Gestión de Experiencias</h1>
                    <Button
                      onClick={() => {
                        setEditando({ tipo: "experiencia", item: null })
                        setShowModalEdicion(true)
                      }}
                      className="bg-gradient-to-r from-[#00BCD4] to-[#8E44AD] text-white w-full sm:w-auto"
                    >
                      <Plus className="w-5 h-5 mr-2" />
                      Nueva Experiencia
                    </Button>
                  </div>
                  <Card className="overflow-hidden">
                    <CardContent className="p-0">
                      <div className="overflow-x-auto">
                        <table className="w-full min-w-[600px]">
                          <thead className="bg-slate-100">
                            <tr>
                              <th className="p-4 text-left">Experiencia</th>
                              <th className="p-4 text-left">Tipo</th>
                              <th className="p-4 text-left">Precio</th>
                              <th className="p-4 text-left">Duración</th>
                              <th className="p-4 text-left">Acciones</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y">
                            {experiencias.map((exp) => (
                              <tr key={exp.id} className="hover:bg-slate-50">
                                <td className="p-4 font-semibold">{exp.nombre}</td>
                                <td className="p-4">{exp.tipo}</td>
                                <td className="p-4">${exp.precio.toLocaleString("en-US")}</td>
                                <td className="p-4">{exp.duracion}</td>
                                <td className="p-4">
                                  <div className="flex gap-2">
                                    <Button
                                      size="sm"
                                      variant="outline"
                                      className="border-[#00BCD4] text-[#00BCD4] hover:bg-[#00BCD4] hover:text-white bg-transparent"
                                      onClick={() => {
                                        setEditando({ tipo: "experiencia", item: exp })
                                        setShowModalEdicion(true)
                                      }}
                                    >
                                      <Edit className="w-4 h-4" />
                                    </Button>
                                    <Button
                                      size="sm"
                                      variant="outline"
                                      className="border-red-500 text-red-500 hover:bg-red-500 hover:text-white bg-transparent"
                                      onClick={() => eliminarItem(exp.id, "experiencia")}
                                    >
                                      <Trash2 className="w-4 h-4" />
                                    </Button>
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

              {/* Módulo Reservas */}
              {moduloAdmin === "reservas" && (
                <div className="space-y-6">
                  <h1 className="text-2xl lg:text-4xl font-bold text-slate-800">Reservas</h1>
                  <Card className="overflow-hidden">
                    <CardContent className="p-0">
                      <div className="overflow-x-auto">
                        <table className="w-full min-w-[700px]">
                          <thead className="bg-slate-100">
                            <tr>
                              <th className="p-4 text-left">ID</th>
                              <th className="p-4 text-left">Cliente</th>
                              <th className="p-4 text-left">Destino</th>
                              <th className="p-4 text-left">Fecha</th>
                              <th className="p-4 text-left">Personas</th>
                              <th className="p-4 text-left">Total</th>
                              <th className="p-4 text-left">Estado</th>
                              <th className="p-4 text-left">Acciones</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y">
                            {reservasData.map((reserva) => (
                              <tr key={reserva.id} className="hover:bg-slate-50">
                                <td className="p-4">#{reserva.id}</td>
                                <td className="p-4 font-semibold">{reserva.cliente}</td>
                                <td className="p-4">{reserva.destino}</td>
                                <td className="p-4">{reserva.fecha}</td>
                                <td className="p-4">{reserva.personas}</td>
                                <td className="p-4 font-semibold">${reserva.total.toLocaleString("en-US")}</td>
                                <td className="p-4">
                                  <span
                                    className={`px-3 py-1 rounded-full text-sm font-semibold ${
                                      reserva.estado === "Confirmada"
                                        ? "bg-green-100 text-green-700"
                                        : reserva.estado === "Pendiente"
                                          ? "bg-yellow-100 text-yellow-700"
                                          : "bg-red-100 text-red-700"
                                    }`}
                                  >
                                    {reserva.estado}
                                  </span>
                                </td>
                                <td className="p-4">
                                  <div className="flex gap-2">
                                    <Button
                                      size="sm"
                                      variant="outline"
                                      className="border-[#00BCD4] text-[#00BCD4] hover:bg-[#00BCD4] hover:text-white bg-transparent"
                                      onClick={() => {
                                        setEditando({ tipo: "reserva", item: reserva })
                                        setShowModalEdicion(true)
                                      }}
                                    >
                                      <Edit className="w-4 h-4" />
                                    </Button>
                                    <Button
                                      size="sm"
                                      variant="outline"
                                      className="border-red-500 text-red-500 hover:bg-red-500 hover:text-white bg-transparent"
                                      onClick={() => eliminarItem(reserva.id, "reserva")}
                                    >
                                      <Trash2 className="w-4 h-4" />
                                    </Button>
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

              {/* Módulo Usuarios */}
              {moduloAdmin === "usuarios" && (
                <div className="space-y-6">
                  <h1 className="text-2xl lg:text-4xl font-bold text-slate-800">Usuarios</h1>
                  <Card className="overflow-hidden">
                    <CardContent className="p-0">
                      <div className="overflow-x-auto">
                        <table className="w-full min-w-[600px]">
                          <thead className="bg-slate-100">
                            <tr>
                              <th className="p-4 text-left">Usuario</th>
                              <th className="p-4 text-left">Email</th>
                              <th className="p-4 text-left">Membresía</th>
                              <th className="p-4 text-left">Puntos</th>
                              <th className="p-4 text-left">Última Compra</th>
                              <th className="p-4 text-left">Estado</th>
                              <th className="p-4 text-left">Acciones</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y">
                            {usuariosData.map((usuario) => (
                              <tr key={usuario.id} className="hover:bg-slate-50">
                                <td className="p-4 font-semibold">{usuario.nombre}</td>
                                <td className="p-4">{usuario.email}</td>
                                <td className="p-4">
                                  <span
                                    className={`px-3 py-1 rounded-full text-sm font-semibold ${
                                      usuario.membresia === "Premium"
                                        ? "bg-purple-100 text-purple-700"
                                        : usuario.membresia === "Gold"
                                          ? "bg-yellow-100 text-yellow-700"
                                          : usuario.membresia === "Silver"
                                            ? "bg-slate-200 text-slate-700"
                                            : "bg-slate-100 text-slate-500"
                                    }`}
                                  >
                                    {usuario.membresia}
                                  </span>
                                </td>
                                <td className="p-4">{usuario.puntos}</td>
                                <td className="p-4">{usuario.ultimaCompra}</td>
                                <td className="p-4">
                                  <span
                                    className={`px-3 py-1 rounded-full text-sm font-semibold ${
                                      usuario.estado === "Activo"
                                        ? "bg-green-100 text-green-700"
                                        : "bg-red-100 text-red-700"
                                    }`}
                                  >
                                    {usuario.estado}
                                  </span>
                                </td>
                                <td className="p-4">
                                  <div className="flex gap-2">
                                    <Button
                                      size="sm"
                                      variant="outline"
                                      className="border-[#00BCD4] text-[#00BCD4] hover:bg-[#00BCD4] hover:text-white bg-transparent"
                                      onClick={() => {
                                        setEditando({ tipo: "usuario", item: usuario })
                                        setShowModalEdicion(true)
                                      }}
                                    >
                                      <Edit className="w-4 h-4" />
                                    </Button>
                                    <Button
                                      size="sm"
                                      variant="outline"
                                      className="border-red-500 text-red-500 hover:bg-red-500 hover:text-white bg-transparent"
                                      onClick={() => eliminarItem(usuario.id, "usuario")}
                                    >
                                      <Trash2 className="w-4 h-4" />
                                    </Button>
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

              {/* Módulo Publicidad */}
              {moduloAdmin === "publicidad" && (
                <div className="space-y-6">
                  <h1 className="text-2xl lg:text-4xl font-bold text-slate-800">Publicidad</h1>
                  <Card className="overflow-hidden">
                    <CardContent className="p-0">
                      <div className="overflow-x-auto">
                        <table className="w-full min-w-[800px]">
                          <thead className="bg-slate-100">
                            <tr>
                              <th className="p-4 text-left">Campaña</th>
                              <th className="p-4 text-left">Plataforma</th>
                              <th className="p-4 text-left">Presupuesto</th>
                              <th className="p-4 text-left">Impresiones</th>
                              <th className="p-4 text-left">Clicks</th>
                              <th className="p-4 text-left">Conv.</th>
                              <th className="p-4 text-left">Estado</th>
                              <th className="p-4 text-left">Acciones</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y">
                            {publicidadData.map((pub) => (
                              <tr key={pub.id} className="hover:bg-slate-50">
                                <td className="p-4 font-semibold">{pub.nombre}</td>
                                <td className="p-4">{pub.plataforma}</td>
                                <td className="p-4">${pub.presupuesto.toLocaleString("en-US")}</td>
                                <td className="p-4">{pub.impresiones.toLocaleString("en-US")}</td>
                                <td className="p-4">{pub.clicks.toLocaleString("en-US")}</td>
                                <td className="p-4 font-semibold text-[#E91E8C]">{pub.conversiones}</td>
                                <td className="p-4">
                                  <span
                                    className={`px-3 py-1 rounded-full text-sm font-semibold ${
                                      pub.estado === "Activa"
                                        ? "bg-green-100 text-green-700"
                                        : "bg-yellow-100 text-yellow-700"
                                    }`}
                                  >
                                    {pub.estado}
                                  </span>
                                </td>
                                <td className="p-4">
                                  <div className="flex gap-2">
                                    <Button
                                      size="sm"
                                      variant="outline"
                                      className="border-[#00BCD4] text-[#00BCD4] hover:bg-[#00BCD4] hover:text-white bg-transparent"
                                      onClick={() => {
                                        setEditando({ tipo: "publicidad", item: pub })
                                        setShowModalEdicion(true)
                                      }}
                                    >
                                      <Edit className="w-4 h-4" />
                                    </Button>
                                    <Button
                                      size="sm"
                                      variant="outline"
                                      className="border-red-500 text-red-500 hover:bg-red-500 hover:text-white bg-transparent"
                                      onClick={() => eliminarItem(pub.id, "publicidad")}
                                    >
                                      <Trash2 className="w-4 h-4" />
                                    </Button>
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

              {/* Módulo Precios */}
              {moduloAdmin === "precios" && (
                <div className="space-y-6">
                  <h1 className="text-2xl lg:text-4xl font-bold text-slate-800">Gestión de Precios</h1>
                  <Card className="overflow-hidden">
                    <CardContent className="p-0">
                      <div className="overflow-x-auto">
                        <table className="w-full min-w-[700px]">
                          <thead className="bg-slate-100">
                            <tr>
                              <th className="p-4 text-left">Destino</th>
                              <th className="p-4 text-left">Precio Base</th>
                              <th className="p-4 text-left">Margen</th>
                              <th className="p-4 text-left">Precio Final</th>
                              <th className="p-4 text-left">Temporada</th>
                              <th className="p-4 text-left">Acciones</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y">
                            {preciosData.map((precio) => (
                              <tr key={precio.id} className="hover:bg-slate-50">
                                <td className="p-4 font-semibold">{precio.destino}</td>
                                <td className="p-4">${precio.precioBase.toLocaleString("en-US")}</td>
                                <td className="p-4">{precio.margen}%</td>
                                <td className="p-4 font-bold text-[#E91E8C]">${precio.precioFinal.toLocaleString("en-US")}</td>
                                <td className="p-4">
                                  <span
                                    className={`px-3 py-1 rounded-full text-sm font-semibold ${
                                      precio.temporada === "Alta"
                                        ? "bg-red-100 text-red-700"
                                        : precio.temporada === "Media"
                                          ? "bg-yellow-100 text-yellow-700"
                                          : "bg-green-100 text-green-700"
                                    }`}
                                  >
                                    {precio.temporada}
                                  </span>
                                </td>
                                <td className="p-4">
                                  <div className="flex gap-2">
                                    <Button
                                      size="sm"
                                      variant="outline"
                                      className="border-[#00BCD4] text-[#00BCD4] hover:bg-[#00BCD4] hover:text-white bg-transparent"
                                      onClick={() => {
                                        setEditando({ tipo: "precio", item: precio })
                                        setShowModalEdicion(true)
                                      }}
                                    >
                                      <Edit className="w-4 h-4" />
                                    </Button>
                                    <Button
                                      size="sm"
                                      variant="outline"
                                      className="border-red-500 text-red-500 hover:bg-red-500 hover:text-white bg-transparent"
                                      onClick={() => eliminarItem(precio.id, "precio")}
                                    >
                                      <Trash2 className="w-4 h-4" />
                                    </Button>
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

              {/* Módulo Ofertas */}
              {moduloAdmin === "ofertas" && (
                <div className="space-y-6">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <h1 className="text-2xl lg:text-4xl font-bold text-slate-800">Ofertas y Cupones</h1>
                    <Button
                      onClick={() => {
                        setEditando({ tipo: "oferta", item: null })
                        setShowModalEdicion(true)
                      }}
                      className="bg-gradient-to-r from-[#E91E8C] to-[#8E44AD] text-white w-full sm:w-auto"
                    >
                      <Plus className="w-5 h-5 mr-2" />
                      Nuevo Cupón
                    </Button>
                  </div>
                  <Card className="overflow-hidden">
                    <CardContent className="p-0">
                      <div className="overflow-x-auto">
                        <table className="w-full min-w-[600px]">
                          <thead className="bg-slate-100">
                            <tr>
                              <th className="p-4 text-left">Código</th>
                              <th className="p-4 text-left">Descuento</th>
                              <th className="p-4 text-left">Usos</th>
                              <th className="p-4 text-left">Límite</th>
                              <th className="p-4 text-left">Vigencia</th>
                              <th className="p-4 text-left">Estado</th>
                              <th className="p-4 text-left">Acciones</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y">
                            {ofertasData.map((oferta) => (
                              <tr key={oferta.id} className="hover:bg-slate-50">
                                <td className="p-4 font-mono font-bold text-[#E91E8C]">{oferta.codigo}</td>
                                <td className="p-4">{oferta.descuento}%</td>
                                <td className="p-4">{oferta.usos}</td>
                                <td className="p-4">{oferta.limite}</td>
                                <td className="p-4">{oferta.vigencia}</td>
                                <td className="p-4">
                                  <span
                                    className={`px-3 py-1 rounded-full text-sm font-semibold ${
                                      oferta.estado === "Activo"
                                        ? "bg-green-100 text-green-700"
                                        : "bg-red-100 text-red-700"
                                    }`}
                                  >
                                    {oferta.estado}
                                  </span>
                                </td>
                                <td className="p-4">
                                  <div className="flex gap-2">
                                    <Button
                                      size="sm"
                                      variant="outline"
                                      className="border-[#00BCD4] text-[#00BCD4] hover:bg-[#00BCD4] hover:text-white bg-transparent"
                                      onClick={() => {
                                        setEditando({ tipo: "oferta", item: oferta })
                                        setShowModalEdicion(true)
                                      }}
                                    >
                                      <Edit className="w-4 h-4" />
                                    </Button>
                                    <Button
                                      size="sm"
                                      variant="outline"
                                      className="border-red-500 text-red-500 hover:bg-red-500 hover:text-white bg-transparent"
                                      onClick={() => eliminarItem(oferta.id, "oferta")}
                                    >
                                      <Trash2 className="w-4 h-4" />
                                    </Button>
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

              {/* Módulo Pagos */}
              {moduloAdmin === "pagos" && (
                <div className="space-y-6">
                  <h1 className="text-2xl lg:text-4xl font-bold text-slate-800">Pagos</h1>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                    <Card className="bg-green-50 border-green-200">
                      <CardContent className="p-4">
                        <p className="text-green-800 font-semibold">Completados</p>
                        <p className="text-3xl font-bold text-green-600">$2.4M</p>
                      </CardContent>
                    </Card>
                    <Card className="bg-yellow-50 border-yellow-200">
                      <CardContent className="p-4">
                        <p className="text-yellow-800 font-semibold">Pendientes</p>
                        <p className="text-3xl font-bold text-yellow-600">$180K</p>
                      </CardContent>
                    </Card>
                    <Card className="bg-red-50 border-red-200">
                      <CardContent className="p-4">
                        <p className="text-red-800 font-semibold">Reembolsos</p>
                        <p className="text-3xl font-bold text-red-600">$25K</p>
                      </CardContent>
                    </Card>
                  </div>
                  <Card>
                    <CardContent className="p-0">
                      <div className="overflow-x-auto">
                        <table className="w-full min-w-[700px]">
                          <thead className="bg-slate-100">
                            <tr>
                              <th className="p-4 text-left">ID</th>
                              <th className="p-4 text-left">Cliente</th>
                              <th className="p-4 text-left">Monto</th>
                              <th className="p-4 text-left">Método</th>
                              <th className="p-4 text-left">Estado</th>
                              <th className="p-4 text-left">Fecha</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y">
                            {pagosEjemplo.map((p) => (
                              <tr key={p.id} className="hover:bg-slate-50">
                                <td className="p-4">#{p.id}</td>
                                <td className="p-4">{p.cliente}</td>
                                <td className="p-4 font-semibold">${p.monto.toLocaleString("en-US")}</td>
                                <td className="p-4">{p.metodo}</td>
                                <td className="p-4">
                                  <span
                                    className={`px-3 py-1 rounded-full text-sm font-semibold ${
                                      p.estado === "Completado"
                                        ? "bg-green-100 text-green-700"
                                        : p.estado === "Pendiente"
                                          ? "bg-yellow-100 text-yellow-700"
                                          : "bg-red-100 text-red-700"
                                    }`}
                                  >
                                    {p.estado}
                                  </span>
                                </td>
                                <td className="p-4">{p.fecha}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              )}

              {/* Módulo Reportes */}
              {moduloAdmin === "reportes" && (
                <div className="space-y-6">
                  <h1 className="text-4xl font-bold text-slate-800">Reportes</h1>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <BarChart3 className="w-6 h-6 text-[#E91E8C]" />
                          Ventas Mensuales
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="h-64 flex items-end justify-around gap-2">
                          {[65, 80, 45, 90, 70, 85].map((h, i) => (
                            <div key={i} className="flex flex-col items-center gap-2">
                              <div
                                className="w-12 bg-gradient-to-t from-[#E91E8C] to-[#8E44AD] rounded-t-lg"
                                style={{ height: `${h * 2}px` }}
                              />
                              <span className="text-xs text-slate-600">
                                {["Ene", "Feb", "Mar", "Abr", "May", "Jun"][i]}
                              </span>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <PieChart className="w-6 h-6 text-[#00BCD4]" />
                          Destinos Populares
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          {[
                            { n: "Cancún", p: 35 },
                            { n: "París", p: 25 },
                            { n: "Tokio", p: 20 },
                            { n: "Otros", p: 20 },
                          ].map((d, i) => (
                            <div key={i}>
                              <div className="flex justify-between mb-1">
                                <span className="text-sm font-semibold">{d.n}</span>
                                <span className="text-sm text-slate-600">{d.p}%</span>
                              </div>
                              <div className="w-full bg-slate-200 rounded-full h-3">
                                <div
                                  className={`h-3 rounded-full ${i === 0 ? "bg-[#E91E8C]" : i === 1 ? "bg-[#8E44AD]" : i === 2 ? "bg-[#00BCD4]" : "bg-slate-400"}`}
                                  style={{ width: `${d.p}%` }}
                                ></div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                  <Card>
                    <CardHeader>
                      <CardTitle>Descargar Reportes</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {["Ventas Mensuales", "Reservas", "Usuarios"].map((r) => (
                          <Button
                            key={r}
                            variant="outline"
                            className="h-20 flex flex-col gap-2 border-2 border-[#8E44AD] text-[#8E44AD] hover:bg-[#8E44AD] hover:text-white bg-transparent"
                          >
                            <Download className="w-6 h-6" />
                            <span>{r}</span>
                          </Button>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    )
  }

  // ==================== PÁGINA DE CARRITO ====================
  const PaginaCarrito = () => {
    const [cupon, setCupon] = useState("")
    const [descuentoAplicado, setDescuentoAplicado] = useState(0)
    const [cuponValido, setCuponValido] = useState<string | null>(null)

    const cupones: Record<string, number> = {
      MUNDO20: 20,
      VIAJERO10: 10,
      PREMIUM30: 30,
      VERANO25: 25,
      BIENVENIDO15: 15,
    }

    const aplicarCupon = () => {
      const descuento = cupones[cupon.toUpperCase()]
      if (descuento) {
        setDescuentoAplicado(descuento)
        setCuponValido(cupon.toUpperCase())
      } else {
        alert("Cupón no válido")
      }
    }

    const subtotal = carrito.reduce((acc, item) => acc + (item.total || 0), 0)
    const descuentoMonto = subtotal * (descuentoAplicado / 100)
    const total = subtotal - descuentoMonto

    if (carrito.length === 0) {
      return (
        <div className="min-h-screen py-12 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-3xl p-16 shadow-xl">
              <ShoppingCart className="w-24 h-24 text-slate-300 mx-auto mb-6" />
              <h1 className="text-4xl font-bold text-slate-800 mb-4">Tu carrito está vacío</h1>
              <p className="text-xl text-slate-600 mb-8">
                Explora nuestros destinos y experiencias para comenzar a planear tu próximo viaje
              </p>
              <div className="flex gap-4 justify-center">
                <Button
                  onClick={() => cambiarPagina("destinos")}
                  className="bg-gradient-to-r from-[#E91E8C] to-[#8E44AD] text-white px-8 py-6 text-lg rounded-xl"
                >
                  <MapPin className="w-5 h-5 mr-2" />
                  Ver Destinos
                </Button>
                <Button
                  onClick={() => cambiarPagina("experiencias")}
                  variant="outline"
                  className="border-2 border-[#00BCD4] text-[#00BCD4] px-8 py-6 text-lg rounded-xl hover:bg-[#00BCD4] hover:text-white"
                >
                  <Star className="w-5 h-5 mr-2" />
                  Ver Experiencias
                </Button>
              </div>
            </div>
          </div>
        </div>
      )
    }

    return (
      <div className="min-h-screen py-12 px-4 bg-gradient-to-br from-slate-50 to-white">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-5xl font-bold text-slate-800 mb-2 text-center">
            Tu <span className="text-[#E91E8C]">Carrito</span>
          </h1>
          <p className="text-xl text-slate-600 mb-8 text-center">
            {carrito.length} {carrito.length === 1 ? "item" : "items"} en tu carrito
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Lista de items */}
            <div className="lg:col-span-2 space-y-4">
              {carrito.map((item, index) => (
                <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow">
                  <CardContent className="p-0">
                    <div className="flex flex-col md:flex-row">
                      <div className="w-full md:w-48 h-48 relative">
                        <Image
                          src={item.item?.imagen || "/placeholder.svg?height=200&width=200&query=travel destination"}
                          alt={item.item?.nombre || "Item"}
                          fill
                          className="object-cover"
                        />
                        <div className="absolute top-2 left-2">
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-bold text-white ${item.tipo === "destino" ? "bg-[#E91E8C]" : "bg-[#00BCD4]"}`}
                          >
                            {item.tipo === "destino" ? "Destino" : "Experiencia"}
                          </span>
                        </div>
                      </div>
                      <div className="flex-1 p-6">
                        <div className="flex justify-between items-start">
                          <div>
                            <h3 className="text-xl font-bold text-slate-800">{item.item?.nombre}</h3>
                            <p className="text-slate-600">{item.item?.pais || item.item?.tipo}</p>
                          </div>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => eliminarDelCarrito(index)}
                            className="text-red-500 hover:text-red-700 hover:bg-red-50"
                          >
                            <Trash2 className="w-5 h-5" />
                          </Button>
                        </div>

                        <div className="mt-4 space-y-2 text-sm text-slate-600">
                          {item.tipo === "destino" && (
                            <>
                              <p className="flex items-center gap-2">
                                <Users className="w-4 h-4 text-[#E91E8C]" />
                                {item.adultos} adulto(s)
                                {item.ninos > 0 && `, ${item.ninos} niño(s) (-20%)`}
                                {item.infantes > 0 && `, ${item.infantes} infante(s) (gratis)`}
                              </p>
                              <p className="flex items-center gap-2">
                                <Calendar className="w-4 h-4 text-[#00BCD4]" />
                                Salida: {item.fechaSalida || "Por definir"}
                              </p>
                            </>
                          )}
                          {item.tipo === "experiencia" && (
                            <p className="flex items-center gap-2">
                              <Users className="w-4 h-4 text-[#E91E8C]" />
                              {item.personas} persona(s)
                            </p>
                          )}
                        </div>

                        <div className="mt-4 text-right">
                          <span className="text-2xl font-bold text-[#E91E8C]">${item.total?.toLocaleString("en-US")} MXN</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Resumen */}
            <div className="lg:col-span-1">
              <Card className="sticky top-24 shadow-xl">
                <CardHeader className="bg-gradient-to-r from-[#E91E8C] to-[#8E44AD] text-white rounded-t-lg">
                  <CardTitle className="text-2xl">Resumen de Compra</CardTitle>
                </CardHeader>
                <CardContent className="p-6 space-y-6">
                  <div className="space-y-3">
                    <div className="flex justify-between text-slate-600">
                      <span>Subtotal</span>
                      <span>${subtotal.toLocaleString("en-US")} MXN</span>
                    </div>
                    {descuentoAplicado > 0 && (
                      <div className="flex justify-between text-green-600">
                        <span className="flex items-center gap-1">
                          <Tag className="w-4 h-4" />
                          Descuento ({cuponValido})
                        </span>
                        <span>-${descuentoMonto.toLocaleString("en-US")} MXN</span>
                      </div>
                    )}
                    <div className="border-t pt-3 flex justify-between text-xl font-bold text-slate-800">
                      <span>Total</span>
                      <span className="text-[#E91E8C]">${total.toLocaleString("en-US")} MXN</span>
                    </div>
                  </div>

                  {/* Cupón */}
                  <div className="space-y-2">
                    <Label className="text-slate-700 font-medium">¿Tienes un cupón?</Label>
                    <div className="flex gap-2">
                      <Input
                        placeholder="Código de cupón"
                        value={cupon}
                        onChange={(e) => setCupon(e.target.value)}
                        className="border-2 border-slate-200 focus:border-[#E91E8C]"
                      />
                      <Button
                        onClick={aplicarCupon}
                        variant="outline"
                        className="border-[#E91E8C] text-[#E91E8C] hover:bg-[#E91E8C] hover:text-white bg-transparent"
                      >
                        Aplicar
                      </Button>
                    </div>
                    <p className="text-xs text-slate-500">Prueba: MUNDO20, VIAJERO10, BIENVENIDO15</p>
                  </div>

                  {/* Puntos a ganar */}
                  <div className="bg-gradient-to-r from-[#E91E8C]/10 to-[#00BCD4]/10 p-4 rounded-xl">
                    <p className="text-sm text-slate-700 flex items-center gap-2">
                      <Star className="w-5 h-5 text-[#E91E8C]" />
                      Con esta compra ganarás{" "}
                      <span className="font-bold text-[#8E44AD]">{Math.floor(total / 1000)} puntos</span>
                    </p>
                  </div>

                  <Button className="w-full bg-gradient-to-r from-[#E91E8C] via-[#8E44AD] to-[#00BCD4] text-white font-bold py-6 text-lg rounded-xl hover:opacity-90 transition-all">
                    <CreditCard className="w-5 h-5 mr-2" />
                    Proceder al Pago
                  </Button>

                  <Button variant="ghost" onClick={() => cambiarPagina("destinos")} className="w-full text-slate-600">
                    Seguir comprando
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    )
  }

  // ==================== FOOTER ====================
  const Footer = () => (
    <footer className="bg-gradient-to-br from-slate-800 via-slate-900 to-slate-800 text-white py-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <Image src="/images/image.png" alt="Mundo Travel Logo" width={180} height={60} className="mb-4" />
            <p className="text-slate-300 text-sm leading-relaxed">
              Tu agencia de viajes de confianza desde 2008. Ponemos el sueño de viajar en tus manos.
            </p>
          </div>
          <div>
            <h4 className="text-[#E91E8C] font-bold text-lg mb-4">Enlaces</h4>
            <ul className="space-y-2">
              {["Destinos", "Experiencias", "Membresías", "Sobre Nosotros"].map((link) => (
                <li key={link}>
                  <button
                    onClick={() => cambiarPagina(link.toLowerCase().replace(" ", "-"))}
                    className="text-slate-300 hover:text-[#00BCD4] transition-colors"
                  >
                    {link}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-[#E91E8C] font-bold text-lg mb-4">Contacto</h4>
            <ul className="space-y-3 text-slate-300">
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#00BCD4]" />
                <span>info@mundotravel.com</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#00BCD4]" />
                <span>+52 55 1234 5678</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPinIcon className="w-4 h-4 text-[#00BCD4]" />
                <span>Ciudad de México, México</span>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-[#E91E8C] font-bold text-lg mb-4">Síguenos</h4>
            <div className="flex gap-3">
              {["facebook", "instagram", "twitter"].map((social) => (
                <button
                  key={social}
                  className="w-10 h-10 rounded-full bg-gradient-to-br from-[#E91E8C] to-[#00BCD4] flex items-center justify-center hover:opacity-80 transition-opacity"
                >
                  <Globe className="w-5 h-5" />
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className="border-t border-slate-700 pt-8 text-center text-slate-400 text-sm">
          <p>© 2008 - 2025 Mundo Travel by Mundo Visas. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  )

  // ==================== RENDER PRINCIPAL ====================
  return (
    <div className="min-h-screen bg-white">
      {paginaActual !== "login" && paginaActual !== "admin" && <Header />}

      {paginaActual === "inicio" && <PaginaInicio />}
      {paginaActual === "destinos" && <PaginaDestinos />}
      {paginaActual === "experiencias" && <PaginaExperiencias />}
      {paginaActual === "destino-detalle" && <PaginaDestinoDetalle />}
      {paginaActual === "experiencia-detalle" && <PaginaExperienciaDetalle />}
      {paginaActual === "mi-cuenta" && usuario && (
        <UserDashboard
          usuario={usuario}
          historialCompras={historialCompras}
          onUpdateUsuario={(data) => setUsuario(data as any)}
          onCambiarPagina={cambiarPagina}
        />
      )}
      {paginaActual === "mi-cuenta" && !usuario && (
        <div className="text-center py-20">
          <p className="text-slate-500 mb-4">Debes iniciar sesion para ver tu cuenta.</p>
          <Button onClick={() => cambiarPagina("login")} className="bg-gradient-to-r from-[#E91E8C] to-[#8E44AD] text-white">
            Iniciar Sesion
          </Button>
        </div>
      )}
      {paginaActual === "tramites" && (
        <div className="max-w-5xl mx-auto px-4 py-8">
          <TramitesModule usuarioRol={usuario?.rol} currentUser={usuario as SessionUser | null} />
        </div>
      )}
      {paginaActual === "pago" && (
        <CheckoutModule
          destino={destinoSeleccionado?.nombre ?? "Destino"}
          precio={destinoSeleccionado?.precio ?? 15000}
          duracion={destinoSeleccionado?.duracion ?? "7 días"}
          personas={2}
          carritoItems={carrito}
          onClose={() => cambiarPagina("mi-cuenta")}
          onPagoExitoso={(payload) => {
            // TRANSACCION ATOMICA:
            // Paso A — copiar artículos del carrito al historial del usuario
            const nuevaCompra = {
              id: Date.now() + Math.random(),
              tipo: destinoSeleccionado ? "destino" : "paquete",
              nombre: payload.destino,
              fecha: payload.fecha,
              total: payload.total,
              estado: "Confirmada",
              imagen: destinoSeleccionado?.imagen ?? "",
              duracion: payload.duracion,
              folio: payload.folio,
              metodo: payload.metodo,
              personas: payload.personas,
            }
            setHistorialCompras((prev: any[]) => [...prev, nuevaCompra])
            // Paso B — vaciar el carrito (limpiar estado + localStorage de forma atomica)
            setCarrito([])
            if (typeof window !== "undefined") {
              localStorage.removeItem("mt_carrito")
            }
            // Redirigir inmediatamente al modulo de usuario para ver el viaje nuevo
            cambiarPagina("mi-cuenta")
          }}
        />
      )}
      {paginaActual === "membresias" && <PaginaMembresias />}
      {paginaActual === "sobre-nosotros" && <PaginaSobreNosotros />}
      {paginaActual === "login" && <PaginaLogin />}
      {paginaActual === "admin" && (
        <AdminModule destinos={destinos} setDestinos={setDestinos} onLogout={handleLogout} />
      )}
      {paginaActual === "carrito" && <PaginaCarrito />}

      {paginaActual !== "login" && paginaActual !== "admin" && paginaActual !== "pago" && <Footer />}

      {/* Chatbot flotante — visible en todas las páginas excepto login y admin */}
      {paginaActual !== "login" && paginaActual !== "admin" && <ChatbotWidget />}
    </div>
  )
}
