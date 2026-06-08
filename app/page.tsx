import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-[#E91E8C] via-[#8E44AD] to-[#00BCD4] p-8">
      <div className="max-w-4xl mx-auto text-center space-y-8">
        <h1 className="text-6xl font-bold text-white mb-4">Documentación Técnica</h1>
        <p className="text-2xl text-white/90 mb-8">
          Mundo Travel - Mapa de Navegación, Look & Feel y Diseño de Base de Datos
        </p>

        <div className="flex flex-wrap gap-4 justify-center">
          <Link href="/mundo-travel">
            <Button size="lg" className="bg-white text-[#E91E8C] hover:bg-white/90 text-lg px-8 py-6">
              Ver Aplicación Funcional
            </Button>
          </Link>
          <Link href="/mapas">
            <Button size="lg" className="bg-white/20 text-white border-2 border-white hover:bg-white/30 text-lg px-8 py-6 bg-transparent">
              Ver Mapas de Navegación
            </Button>
          </Link>
          <Link href="/procesos">
            <Button size="lg" className="bg-white/20 text-white border-2 border-white hover:bg-white/30 text-lg px-8 py-6 bg-transparent">
              Ver Procesos de Negocio
            </Button>
          </Link>
          <Link href="/requerimientos">
            <Button size="lg" className="bg-white/20 text-white border-2 border-white hover:bg-white/30 text-lg px-8 py-6 bg-transparent">
              Ver Requerimientos
            </Button>
          </Link>
          <Link href="/diagramas">
            <Button size="lg" className="bg-white/20 text-white border-2 border-white hover:bg-white/30 text-lg px-8 py-6 bg-transparent">
              Ver Diagramas UML
            </Button>
          </Link>
          <Link href="/diagramas-completos">
            <Button size="lg" className="bg-white/20 text-white border-2 border-white hover:bg-white/30 text-lg px-8 py-6 bg-transparent">
              Ver Diagramas Completos
            </Button>
          </Link>
        </div>

        <div className="mt-12 p-8 bg-white/10 backdrop-blur-lg rounded-2xl text-white">
          <h2 className="text-2xl font-bold mb-4">Proyecto Completo Incluye:</h2>
          <ul className="text-left space-y-2 max-w-2xl mx-auto">
            <li>✓ Mapa de navegación completo</li>
            <li>✓ Look & Feel profesional</li>
            <li>✓ Diseño relacional de base de datos</li>
            <li>✓ 15 destinos populares</li>
            <li>✓ 9 experiencias únicas</li>
            <li>✓ Sistema de reservas completo</li>
            <li>✓ Trámite de Visas y Pasaportes</li>
            <li>✓ Panel de administrador funcional</li>
            <li>✓ Membresías (Silver, Gold, Premium)</li>
            <li>✓ Mapa de Procesos de Negocio completo</li>
            <li>✓ Requerimientos Funcionales y No Funcionales</li>
            <li>✓ Diagramas UML (Casos de Uso, Clases, Actividades, Secuencia)</li>
            <li>✓ Modelo Relacional de Base de Datos</li>
            <li>✓ Diagramas de Flujo: Compra, Visas, Puntos</li>
            <li>✓ Diagramas de Secuencia: Compra, Visa</li>
            <li>✓ Lista de Archivos del Proyecto</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
