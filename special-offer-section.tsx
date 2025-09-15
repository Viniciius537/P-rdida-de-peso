import { Badge } from "@/components/ui/badge"
import { CheckCircle, Star } from "lucide-react"

export function SpecialOfferSection() {
  return (
    <section className="py-20 bg-gradient-to-r from-blue-600 via-blue-700 to-green-600">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 text-white">
            <Badge variant="secondary" className="bg-yellow-400 text-black font-bold">
              <Star className="w-4 h-4 mr-2" />
              Método Revolucionario
            </Badge>

            <div className="space-y-6">
              <h2 className="text-4xl lg:text-5xl font-bold text-balance">
                Descubre el <span className="text-yellow-300">Sistema Completo</span> de Transformación
              </h2>

              <div className="space-y-4">
                <h3 className="text-2xl font-semibold text-yellow-300">LO QUE INCLUYE:</h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-6 h-6 text-yellow-400 flex-shrink-0" />
                    <span className="text-lg">Plan de alimentación personalizado</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-6 h-6 text-yellow-400 flex-shrink-0" />
                    <span className="text-lg">Rutinas de ejercicio adaptables</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-6 h-6 text-yellow-400 flex-shrink-0" />
                    <span className="text-lg">Técnicas de motivación comprobadas</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-6 h-6 text-yellow-400 flex-shrink-0" />
                    <span className="text-lg">Transforma tu estilo de vida</span>
                  </div>
                </div>
              </div>

              <div className="bg-white/10 backdrop-blur-sm rounded-full p-4 w-fit">
                <span className="text-2xl font-bold text-yellow-300">Método Comprobado</span>
              </div>
            </div>

            <div className="text-center p-6 bg-white/10 backdrop-blur-sm rounded-lg">
              <h3 className="text-xl font-semibold mb-2">Próximamente Disponible</h3>
              <p className="text-white/80">Un sistema completo que cambiará tu vida para siempre</p>
            </div>
          </div>

          <div className="relative">
            <img
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Promo%C3%A7%C3%A3o%20Call-to-Action.jpg-4RKj2WMd9ilm2OpPfsf78CpqvKl2lx.jpeg"
              alt="Sistema completo del e-book"
              className="w-full rounded-2xl shadow-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
