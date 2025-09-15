import { Users, TrendingUp, Award } from "lucide-react"

export function UrgencySection() {
  return (
    <section className="py-20 bg-gradient-to-r from-orange-500 to-red-600 text-white">
      <div className="container mx-auto px-4 text-center">
        <div className="space-y-8">
          <h2 className="text-3xl lg:text-5xl font-bold text-balance">
            🏆 Un Método que Ha Transformado Miles de Vidas
          </h2>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="space-y-3">
              <Users className="w-12 h-12 mx-auto" />
              <h3 className="text-xl font-bold">+15,000 Personas</h3>
              <p>Ya transformaron sus vidas con este método</p>
            </div>
            <div className="space-y-3">
              <TrendingUp className="w-12 h-12 mx-auto" />
              <h3 className="text-xl font-bold">97% de Éxito</h3>
              <p>Tasa de satisfacción comprobada</p>
            </div>
            <div className="space-y-3">
              <Award className="w-12 h-12 mx-auto" />
              <h3 className="text-xl font-bold">Resultados en 30 Días</h3>
              <p>Transformación garantizada</p>
            </div>
          </div>

          <div className="space-y-4">
            <p className="text-xl font-semibold">
              ✨ Un sistema revolucionario que está cambiando vidas en todo el mundo
            </p>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 max-w-md mx-auto">
              <h3 className="text-xl font-semibold mb-2">Próximamente</h3>
              <p className="text-white/90">Prepárate para la transformación más importante de tu vida</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
