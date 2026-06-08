"use client"

import { useState, useRef, useEffect, useCallback } from "react"
import { MessageCircle, X, Send, Bot, User, ChevronRight, MapPin, Plane } from "lucide-react"

// ==================== BASE DE CONOCIMIENTO ====================
const KB: { triggers: string[]; response: string }[] = [
  {
    triggers: ["hola", "buenas", "buenos", "saludos", "hey", "hi"],
    response: "Hola, soy MundoBot, tu asistente de viajes virtual. Puedo ayudarte con destinos, precios, visas, paquetes y mas. ¿Que te gustaria saber?"
  },
  {
    triggers: ["destinos", "donde", "adonde", "lugares", "disponibles"],
    response: "Tenemos mas de 15 destinos disponibles: París, Tokio, Cancún, Roma, Bali, Nueva York, Maldivas, Machu Picchu, Dubai, Santorini, Barcelona, Islandia, Río de Janeiro, Safari Kenia y Sydney. ¿Sobre cuál quieres saber más?"
  },
  {
    triggers: ["paris", "francia"],
    response: "París es uno de nuestros destinos estrella. 7 días / 6 noches desde $25,000 MXN por persona. Incluye vuelo redondo, hotel 4 estrellas, desayunos y tours guiados. Ideal para parejas y amantes del arte. ¿Te gustaría reservar?"
  },
  {
    triggers: ["tokio", "japon", "japón"],
    response: "Tokio te espera con su mezcla única de tradición y modernidad. Paquete de 10 días / 9 noches desde $35,000 MXN. Incluye vuelo redondo, hotel céntrico, JR Pass y guía en español. ¿Te interesa?"
  },
  {
    triggers: ["cancun", "cancún", "mexico", "méxico", "caribe"],
    response: "Cancún es el paraíso caribeño perfecto. 5 días / 4 noches desde $15,000 MXN todo incluido. Playas turquesas, vida nocturna y actividades acuáticas. Es nuestro destino más popular. ¿Cuándo quieres viajar?"
  },
  {
    triggers: ["maldivas", "lujo", "exclusivo", "bungalow"],
    response: "Las Maldivas son nuestro destino más exclusivo. 8 días / 7 noches desde $45,000 MXN. Water villas sobre el océano, todo incluido, snorkel y buceo. Perfecto para luna de miel. ¿Te gustaría más información?"
  },
  {
    triggers: ["bali", "indonesia", "templo"],
    response: "Bali es magia pura. 12 días / 11 noches desde $32,000 MXN. Villa privada, templos sagrados, arrozales, playas y spa. Una experiencia transformadora. ¿Quieres saber sobre los requisitos de entrada?"
  },
  {
    triggers: ["dubai", "emiratos", "arabe"],
    response: "Dubai combina lujo y modernidad. 7 días / 6 noches desde $38,000 MXN. Hotel 5 estrellas, safari desértico y tours de lujo. Incluye vuelo redondo. ¿Te interesa conocer más?"
  },
  {
    triggers: ["nueva york", "new york", "manhattan", "estados unidos", "eeuu"],
    response: "Nueva York, la Gran Manzana. 6 días / 5 noches desde $22,000 MXN. Hotel en Manhattan, New York Pass y tours opcionales. ¿Sabías que también tramitamos la visa americana?"
  },
  {
    triggers: ["roma", "italia", "coliseo", "vaticano"],
    response: "Roma te transporta al pasado. 8 días / 7 noches desde $28,000 MXN. Hotel boutique, tours arqueológicos y desayunos italianos. La Fontana di Trevi te espera. ¿Quieres reservar?"
  },
  {
    triggers: ["islandia", "aurora", "nórdico", "nordico"],
    response: "Islandia es espectacular. 10 días / 9 noches desde $40,000 MXN. Auroras boreales, géiseres, cascadas y caminatas en glaciares. Incluye renta de auto y hotel. ¿Cuándo te gustaría ir?"
  },
  {
    triggers: ["visa", "visas", "tramite", "trámite", "embajada"],
    response: "Gestionamos visas para 6 países: EE.UU. ($3,900 MXN), Canadá ($2,800 MXN), Schengen/Europa ($2,200 MXN), Reino Unido ($3,200 MXN), China ($1,800 MXN) y Australia ($2,600 MXN). El proceso inicia en la sección 'Trámites' del menú. ¿Para qué país necesitas visa?"
  },
  {
    triggers: ["pasaporte", "pasaportes", "sre", "renovar"],
    response: "Asesoramos trámites de pasaporte mexicano nuevo y renovaciones. Costo oficial SRE: $1,250 MXN (normal, 10-15 días) o $1,898 MXN (urgente, 3-5 días). Ve a la sección 'Trámites' para iniciar. ¿Necesitas pasaporte nuevo o renovación?"
  },
  {
    triggers: ["precio", "costo", "cuanto", "cuánto", "barato", "económico", "economico"],
    response: "Nuestros precios van desde $15,000 MXN (Cancún) hasta $45,000 MXN (Maldivas) por persona. Todos incluyen vuelo redondo y hotel. Además, puedes ahorrar con nuestros cupones: MUNDO20 para 20% de descuento. ¿Qué destino te interesa?"
  },
  {
    triggers: ["pago", "pagar", "tarjeta", "credito", "débito", "debito", "forma de pago"],
    response: "Aceptamos: tarjeta de crédito/débito (Visa, Mastercard, AmEx), OXXO Pay, transferencia SPEI y PayPal. También ofrecemos meses sin intereses con tarjetas participantes. ¿Con qué método prefieres pagar?"
  },
  {
    triggers: ["descuento", "promocion", "promo", "oferta", "cupón", "cupon"],
    response: "Tenemos cupones activos: MUNDO20 (20% de descuento), VIAJERO10 (10%) y PREMIUM30 (30% para miembros Premium). Úsalos al momento de pagar en la pasarela de checkout. ¿Ya tienes una membresía?"
  },
  {
    triggers: ["membresia", "membresía", "silver", "gold", "premium"],
    response: "Nuestras membresías son: Silver (acumulas 1 punto por $100 MXN), Gold (2 puntos por $100) y Premium (3 puntos + 30% de descuento en todos los paquetes). Puedes subir de nivel comprando paquetes. ¿Te gustaría conocer los beneficios?"
  },
  {
    triggers: ["incluye", "qué incluye", "que incluye", "servicio"],
    response: "Todos nuestros paquetes incluyen: vuelo redondo, hotel, traslados aeropuerto/hotel y seguro de viaje básico. Muchos también incluyen desayunos, tours guiados y actividades específicas. El detalle varía por destino. ¿Cuál destino quieres revisar?"
  },
  {
    triggers: ["cancelar", "cancelacion", "cancelación", "reembolso"],
    response: "Política de cancelación: cancelación gratuita hasta 48 horas antes de la salida. Después, se aplica un cargo del 20% del total. Para vuelos internacionales, las condiciones dependen de la aerolínea. ¿Necesitas cancelar una reserva?"
  },
  {
    triggers: ["contacto", "telefono", "teléfono", "correo", "email", "whatsapp", "llamar"],
    response: "Puedes contactarnos por: teléfono al (55) 1234-5678, WhatsApp al mismo número, o email a contacto@mundotravel.mx. Horario de atención: Lunes a Viernes 9am-7pm, Sábados 9am-2pm. ¿En qué más te puedo ayudar?"
  },
  {
    triggers: ["gracias", "ok", "perfecto", "listo", "excelente", "bien"],
    response: "Con gusto. Recuerda que en Mundo Travel tenemos más de 16 años haciendo sueños realidad. ¿Hay algo más en lo que pueda ayudarte?"
  },
  {
    triggers: ["adios", "adiós", "hasta luego", "chao", "bye", "nos vemos"],
    response: "Hasta pronto. Fue un placer atenderte. ¡Que tengas un excelente día y esperamos verte pronto en Mundo Travel!"
  },
]

const SUGERENCIAS = [
  "¿Qué destinos tienen?",
  "¿Cuánto cuesta Cancún?",
  "Quiero tramitar mi visa",
  "¿Qué incluye el paquete?",
  "¿Cuáles son los descuentos?",
]

// Catalogo de destinos disponibles con actividades y alternativas de cross-selling
const CATALOGO: { nombre: string; triggers: string[]; precio: string; crossSell: string; actividades: string[] }[] = [
  {
    nombre: "París",
    triggers: ["paris", "francia"],
    precio: "$25,000 MXN",
    crossSell: "Si buscas mas romanticismo europeo, también tenemos Roma con el Coliseo y el Vaticano desde $28,000 MXN o Barcelona con su arquitectura unica de Gaudí desde $24,000 MXN",
    actividades: ["Tour nocturno por la Torre Eiffel", "Visita al Museo del Louvre", "Cruce en barco por el Sena", "Día en Versalles", "Recorrido gastronómico por Montmartre"]
  },
  {
    nombre: "Tokio",
    triggers: ["tokio", "japon", "japon"],
    precio: "$35,000 MXN",
    crossSell: "Si quieres una aventura asiática mas atrevida, también contamos con Bali en Indonesia desde $32,000 MXN, con templos sagrados y villas privadas en la selva",
    actividades: ["Barrio de Shibuya y el cruce mas famoso del mundo", "Visita al Monte Fuji", "Experiencia en un ryokan tradicional", "Tour por Asakusa y el templo Senso-ji", "Noche en Akihabara"]
  },
  {
    nombre: "Cancún",
    triggers: ["cancun", "cancun", "caribe", "mexico", "mexico"],
    precio: "$15,000 MXN",
    crossSell: "Si quieres elevar la experiencia caribeña al maximo, también tenemos Maldivas desde $45,000 MXN con water villas sobre el oceano y snorkel de clase mundial",
    actividades: ["Snorkel en el arrecife de coral", "Visita a Chichen Itzá", "Cenotes de la Riviera Maya", "Zona Hotelera y playas de aguas turquesas", "Tour en catamaran al atardecer"]
  },
  {
    nombre: "Roma",
    triggers: ["roma", "italia", "coliseo", "vaticano"],
    precio: "$28,000 MXN",
    crossSell: "Para un complemento perfecto de tu viaje europeo, considera también Barcelona desde $24,000 MXN con la Sagrada Familia y las playas del Mediterráneo",
    actividades: ["Tour al Coliseo y el Foro Romano", "Visita a los Museos Vaticanos y la Capilla Sixtina", "Lanzar una moneda en la Fontana di Trevi", "Degustación de gelato artesanal", "Paseo por el Trastévere"]
  },
  {
    nombre: "Maldivas",
    triggers: ["maldivas", "maldivas"],
    precio: "$45,000 MXN",
    crossSell: "Si el presupuesto es mas accesible pero quieres lujo tropical, también tenemos Bali desde $32,000 MXN con villas privadas y playas de arena negra",
    actividades: ["Buceo y snorkel con manta rayas y tiburones nodriza", "Traslado en hidroavión entre atolones", "Cena romántica en plataforma sobre el agua", "Yoga al amanecer frente al oceano", "Submarinismo nocturno"]
  },
  {
    nombre: "Bali",
    triggers: ["bali", "indonesia", "templo"],
    precio: "$32,000 MXN",
    crossSell: "Para un contraste cultural fascinante, también tenemos Tokio desde $35,000 MXN, donde la tecnología del futuro convive con tradiciones de siglos",
    actividades: ["Amanecer en el volcán Batur", "Tour por los templos de Ubud y Tanah Lot", "Clase de cocina balinesa", "Tratamiento de spa con flores tropicales", "Rice terraces de Tegalalang"]
  },
  {
    nombre: "Dubai",
    triggers: ["dubai", "emiratos", "arabe"],
    precio: "$38,000 MXN",
    crossSell: "Para un lujo diferente con cultura milenaria, también tenemos Tokio desde $35,000 MXN o Roma desde $28,000 MXN",
    actividades: ["Subida al Burj Khalifa, el edificio mas alto del mundo", "Safari en el desierto al atardecer", "Dubai Mall y el acuario submarino", "Crucero por Dubai Creek", "Visita a los zocos de oro y especias"]
  },
  {
    nombre: "Nueva York",
    triggers: ["nueva york", "new york", "manhattan", "estados unidos", "eeuu"],
    precio: "$22,000 MXN",
    crossSell: "Si prefieres Europa, París desde $25,000 MXN tiene una magia igual de iconica pero con mucho mas historia y gastronomía",
    actividades: ["Estatua de la Libertad y Ellis Island", "Central Park en bicicleta", "Broadway show", "Top of the Rock o Empire State", "Tour gastronómico por los barrios de Queens y Brooklyn"]
  },
  {
    nombre: "Santorini",
    triggers: ["santorini", "grecia", "griego"],
    precio: "$30,000 MXN",
    crossSell: "Para mas sol mediterráneo, Roma desde $28,000 MXN o Barcelona desde $24,000 MXN son opciones increíbles con menos costo",
    actividades: ["Atardecer en Oia, el mas famoso del mundo", "Tour en velero por las caleras activas", "Visita a las playas de arena roja y negra", "Degustación de vinos santorinianos", "Ruinas prehistóricas de Akrotiri"]
  },
  {
    nombre: "Islandia",
    triggers: ["islandia", "aurora", "nordico", "nordico"],
    precio: "$40,000 MXN",
    crossSell: "Si las maravillas naturales te apasionan pero buscas algo mas exótico, Bali desde $32,000 MXN ofrece volcanes, cascadas y selvas tropicales",
    actividades: ["Caza de auroras boreales", "Baño en la Laguna Azul", "Caminata sobre glaciar", "Observación de géiseres en Geysir", "Tour por los fiordos del norte"]
  },
  {
    nombre: "Barcelona",
    triggers: ["barcelona", "espana", "espana"],
    precio: "$24,000 MXN",
    crossSell: "Para completar una ruta europea perfecta, Roma desde $28,000 MXN o París desde $25,000 MXN son los destinos ideales para combinar",
    actividades: ["Sagrada Familia de Gaudí", "Park Güell y las obras del modernismo catalán", "La Barceloneta y las playas del Mediterráneo", "Mercado de La Boqueria", "Barrio Gótico y Las Ramblas"]
  },
  {
    nombre: "Río de Janeiro",
    triggers: ["rio", "rio de janeiro", "brasil", "brasil"],
    precio: "$27,000 MXN",
    crossSell: "Para explorar mas Latinoamérica, también tenemos Machu Picchu en Perú desde $29,000 MXN, una experiencia arqueológica sin igual",
    actividades: ["Cristo Redentor y el Pan de Azúcar", "Playas de Copacabana e Ipanema", "Tour por las favelas con guía local", "Samba show en el centro histórico", "Escursión a la Floresta Tijuca"]
  },
  {
    nombre: "Safari Kenia",
    triggers: ["kenia", "safari", "africa", "africa", "savana"],
    precio: "$55,000 MXN",
    crossSell: "Para otra gran aventura de naturaleza, Islandia desde $40,000 MXN ofrece paisajes igualmente espectaculares con auroras boreales y volcanes",
    actividades: ["La Gran Migración en el Masai Mara", "Avistamiento de los Big Five", "Visita a un poblado Masai", "Vuelo en globo aerostático sobre la sabana", "Lago Nakuru y los flamencos rosados"]
  },
  {
    nombre: "Machu Picchu",
    triggers: ["machu picchu", "peru", "peru", "inca", "cuzco"],
    precio: "$29,000 MXN",
    crossSell: "Para otra aventura latinoamericana con el alma en la naturaleza, Río de Janeiro desde $27,000 MXN mezcla playas, selva y cultura vibrante",
    actividades: ["Camino Inca de 4 días hasta la ciudadela", "Tour por el Valle Sagrado de los Incas", "Mercado de Pisac", "Ciudad del Cusco patrimonio de la Humanidad", "Lago Titicaca y las islas flotantes"]
  },
  {
    nombre: "Sydney",
    triggers: ["sydney", "australia", "australiano"],
    precio: "$48,000 MXN",
    crossSell: "Para otra experiencia del Pacífico con mucho mas exotismo, Bali desde $32,000 MXN es la alternativa perfecta con la mitad del precio",
    actividades: ["Ópera de Sydney y el Harbour Bridge", "Playas de Bondi Beach", "Exploracion del Blue Mountains", "Tour por los koalas y canguros", "Buceo en la Gran Barrera de Coral (desde Cairns)"]
  },
]

// Destinos NO disponibles con recomendaciones alternativas
const DESTINOS_NO_DISPONIBLES: { triggers: string[]; nombre: string; alternativa: string; razon: string }[] = [
  { triggers: ["tailandia", "bangkok", "phuket", "chiang mai"], nombre: "Tailandia", alternativa: "Bali", razon: "también es un destino asiático con templos sagrados, playas paradisiacas y una gastronomía espectacular desde $32,000 MXN" },
  { triggers: ["vietnam", "hanoi", "ho chi minh", "saigon"], nombre: "Vietnam", alternativa: "Tokio", razon: "te ofrece una inmersión cultural asiática profunda con tradición, modernidad y gastronomía única desde $35,000 MXN" },
  { triggers: ["india", "delhi", "mumbai", "rajasthan"], nombre: "India", alternativa: "Dubai", razon: "combina cultura exótica de Oriente Medio, arquitectura monumental y gastronomía multicultural desde $38,000 MXN" },
  { triggers: ["china", "beijing", "shanghai", "pekin"], nombre: "China", alternativa: "Tokio", razon: "es otra gran potencia asiática con una mezcla fascinante de tradición milenaria y ultramodernidad desde $35,000 MXN" },
  { triggers: ["turquia", "estambul", "capadocia"], nombre: "Turquía", alternativa: "Santorini", razon: "ofrece el mar Egeo, arquitectura blanca y azul, y una gastronomía mediterránea de primer nivel desde $30,000 MXN" },
  { triggers: ["marruecos", "marrakech", "casablanca", "fez"], nombre: "Marruecos", alternativa: "Safari Kenia", razon: "es la aventura africana definitiva con paisajes de sabana, los Big Five y la Gran Migración desde $55,000 MXN" },
  { triggers: ["egipto", "cairo", "piramides", "luxor"], nombre: "Egipto", alternativa: "Roma", razon: "es la mejor alternativa para vivir la historia antigua con el Coliseo, el Vaticano y 2,500 años de civilización desde $28,000 MXN" },
  { triggers: ["peru", "cusco"] , nombre: "Perú", alternativa: "Machu Picchu", razon: "tenemos paquetes especiales al emblematico Machu Picchu e Inca Trail desde $29,000 MXN" },
  { triggers: ["argentina", "buenos aires", "patagonia"], nombre: "Argentina", alternativa: "Río de Janeiro", razon: "es la experiencia latinoamericana mas completa con playas, selva, samba y el Cristo Redentor desde $27,000 MXN" },
  { triggers: ["canada", "toronto", "vancouver", "montreal"], nombre: "Canadá", alternativa: "Nueva York", razon: "es el destino norteamericano ideal con Manhattan, Broadway y la Estatua de la Libertad desde $22,000 MXN" },
  { triggers: ["japon rural", "osaka", "kyoto"], nombre: "destinos rurales de Japón", alternativa: "Tokio", razon: "tenemos un excelente paquete de Tokio que incluye el JR Pass para explorar la cultura japonesa desde $35,000 MXN" },
]

function normalizar(txt: string): string {
  return txt.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")
}

function buscarRespuesta(input: string): string {
  const txt = normalizar(input)

  // 1. Primero revisar si es un destino NO disponible
  for (const nd of DESTINOS_NO_DISPONIBLES) {
    if (nd.triggers.some(t => txt.includes(normalizar(t)))) {
      return `No contamos con ${nd.nombre} por el momento, pero te recomendamos ${nd.alternativa}: ${nd.razon}. ¿Te gustaria conocer mas detalles de ${nd.alternativa}?`
    }
  }

  // 2. Luego revisar el catalogo disponible (con cross-selling y actividades)
  for (const dest of CATALOGO) {
    if (dest.triggers.some(t => txt.includes(normalizar(t)))) {
      // Buscar entrada especifica en KB por si hay info de precio/incluye
      const kbEntry = KB.find(k => k.triggers.some(t => dest.triggers.includes(t)))
      const baseInfo = kbEntry?.response ?? `${dest.nombre} desde ${dest.precio} todo incluido.`
      return `${baseInfo}\n\nActividades imperdibles en ${dest.nombre}: ${dest.actividades.slice(0, 3).map((a, i) => `${i + 1}. ${a}`).join(", ")}.\n\nAdemas te comento: ${dest.crossSell}. ¿Cual te llama mas la atencion?`
    }
  }

  // 3. Fallback a la base de conocimiento general
  for (const kb of KB) {
    if (kb.triggers.some(t => txt.includes(normalizar(t)))) {
      return kb.response
    }
  }

  return "Como guia de Mundo Travel, puedo ayudarte con destinos disponibles (Paris, Tokio, Cancun, Maldivas, Bali y mas), precios, visas, tramites de pasaporte y formas de pago. ¿Sobre que tema quieres informacion?"
}

interface Mensaje {
  id: string
  texto: string
  sender: "bot" | "user"
  ts: Date
}

// ==================== WIDGET CHATBOT ====================
export default function ChatbotWidget() {
  const [abierto, setAbierto] = useState(false)
  const [mensajes, setMensajes] = useState<Mensaje[]>([
    {
      id: "welcome",
      texto: "Hola, soy MundoBot, tu guia oficial en Mundo Travel. Puedo ayudarte con cualquier duda sobre la plataforma: destinos disponibles, precios, paquetes, tramites de visa o pasaporte, formas de pago, tu cuenta y mucho mas. ¿En que puedo ayudarte hoy?",
      sender: "bot",
      ts: new Date()
    }
  ])
  const [input, setInput] = useState("")
  const [escribiendo, setEscribiendo] = useState(false)
  const [notif, setNotif] = useState(true)
  const endRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (abierto) {
      endRef.current?.scrollIntoView({ behavior: "smooth" })
      setTimeout(() => inputRef.current?.focus(), 100)
    }
  }, [mensajes, abierto])

  const enviar = useCallback((texto?: string) => {
    const msg = (texto ?? input).trim()
    if (!msg) return
    setNotif(false)

    const userMsg: Mensaje = { id: Date.now().toString(), texto: msg, sender: "user", ts: new Date() }
    setMensajes(prev => [...prev, userMsg])
    setInput("")
    setEscribiendo(true)

    const delay = 800 + Math.random() * 600
    setTimeout(() => {
      const respuesta = buscarRespuesta(msg)
      const botMsg: Mensaje = { id: (Date.now() + 1).toString(), texto: respuesta, sender: "bot", ts: new Date() }
      setMensajes(prev => [...prev, botMsg])
      setEscribiendo(false)
    }, delay)
  }, [input])

  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); enviar() }
  }

  return (
    <>
      {/* Burbuja flotante */}
      <div className="fixed bottom-6 right-6 z-50">
        {/* Notificación */}
        {!abierto && notif && (
          <div className="absolute -top-14 right-0 bg-white border border-slate-200 rounded-xl shadow-lg px-3 py-2 text-sm text-slate-700 whitespace-nowrap animate-bounce-slow">
            Hola, ¿en qué te ayudo?
            <div className="absolute -bottom-2 right-4 w-3 h-3 bg-white border-r border-b border-slate-200 rotate-45" />
          </div>
        )}
        <button
          onClick={() => { setAbierto(!abierto); setNotif(false) }}
          className={`w-14 h-14 rounded-full shadow-xl flex items-center justify-center transition-all hover:scale-110 ${abierto ? "bg-slate-700" : "bg-gradient-to-br from-[#E91E8C] to-[#8E44AD]"}`}
          aria-label="Abrir chat de asistencia"
        >
          {abierto ? <X className="w-6 h-6 text-white" /> : <MessageCircle className="w-7 h-7 text-white" />}
        </button>
      </div>

      {/* Panel del chat */}
      {abierto && (
        <div className="fixed bottom-24 right-6 z-50 w-80 sm:w-96 bg-white rounded-2xl shadow-2xl border border-slate-200 flex flex-col overflow-hidden" style={{ maxHeight: "75vh" }}>
          {/* Header */}
          <div className="bg-gradient-to-r from-[#E91E8C] to-[#8E44AD] p-4 flex items-center gap-3">
            <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center shrink-0">
              <Bot className="w-5 h-5 text-white" />
            </div>
            <div className="flex-1">
              <p className="font-bold text-white text-sm">MundoBot</p>
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 bg-green-400 rounded-full" />
                <p className="text-white/80 text-xs">Asistente de viajes en línea</p>
              </div>
            </div>
            <button onClick={() => setAbierto(false)} className="text-white/70 hover:text-white transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Mensajes */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-slate-50">
            {mensajes.map(m => (
              <div key={m.id} className={`flex gap-2 ${m.sender === "user" ? "flex-row-reverse" : ""}`}>
                <div className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 mt-1 ${m.sender === "bot" ? "bg-gradient-to-br from-[#E91E8C] to-[#8E44AD]" : "bg-slate-300"}`}>
                  {m.sender === "bot" ? <Bot className="w-4 h-4 text-white" /> : <User className="w-4 h-4 text-slate-600" />}
                </div>
                <div className={`max-w-[78%] px-3.5 py-2.5 rounded-2xl text-sm leading-relaxed ${m.sender === "bot" ? "bg-white text-slate-800 rounded-tl-sm shadow-sm" : "bg-[#E91E8C] text-white rounded-tr-sm"}`}>
                  {m.texto}
                  <div className={`text-xs mt-1 ${m.sender === "bot" ? "text-slate-400" : "text-white/60"}`}>
                    {m.ts.toLocaleTimeString("es-MX", { hour: "2-digit", minute: "2-digit" })}
                  </div>
                </div>
              </div>
            ))}

            {/* Indicador de escritura */}
            {escribiendo && (
              <div className="flex gap-2">
                <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[#E91E8C] to-[#8E44AD] flex items-center justify-center shrink-0">
                  <Bot className="w-4 h-4 text-white" />
                </div>
                <div className="bg-white px-4 py-3 rounded-2xl rounded-tl-sm shadow-sm">
                  <div className="flex gap-1 items-center h-4">
                    <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                    <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                    <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                  </div>
                </div>
              </div>
            )}
            <div ref={endRef} />
          </div>

          {/* Sugerencias */}
          {mensajes.length <= 2 && (
            <div className="px-3 pb-2 bg-slate-50 border-t border-slate-100">
              <p className="text-xs text-slate-400 mb-2 pt-2">Preguntas frecuentes:</p>
              <div className="flex flex-wrap gap-1.5">
                {SUGERENCIAS.map((s, i) => (
                  <button key={i} onClick={() => enviar(s)}
                    className="text-xs bg-white border border-slate-200 hover:border-[#E91E8C] hover:text-[#E91E8C] px-2.5 py-1 rounded-full transition-colors flex items-center gap-1">
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input */}
          <div className="p-3 bg-white border-t border-slate-200">
            <div className="flex gap-2 items-center">
              <input
                ref={inputRef}
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={handleKey}
                placeholder="Escribe tu pregunta..."
                disabled={escribiendo}
                className="flex-1 text-sm border border-slate-200 rounded-xl px-3 py-2.5 focus:outline-none focus:border-[#E91E8C] disabled:bg-slate-50 transition-colors"
              />
              <button
                onClick={() => enviar()}
                disabled={!input.trim() || escribiendo}
                className="w-10 h-10 bg-gradient-to-br from-[#E91E8C] to-[#8E44AD] text-white rounded-xl flex items-center justify-center disabled:opacity-40 hover:opacity-90 transition-opacity shrink-0"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
            <p className="text-center text-xs text-slate-400 mt-2 flex items-center justify-center gap-1">
              <Plane className="w-3 h-3" /> Powered by Mundo Travel AI
            </p>
          </div>
        </div>
      )}
    </>
  )
}
