import { Badge } from "@/components/ui/badge"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-muted/30 to-background py-20 lg:py-32">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <Badge variant="secondary" className="w-fit">
              ✨ Método Comprobado
            </Badge>

            <div className="space-y-6">
              <h1 className="text-4xl lg:text-6xl font-bold text-balance leading-tight">
                <span className="text-primary">¡BASTA!</span> De Dietas que No Funcionan. Descubre el{" "}
                <span className="text-primary">Único Método</span> que Realmente Transforma Tu Cuerpo
              </h1>

              <p className="text-xl text-muted-foreground text-pretty leading-relaxed">
                <strong>¿Cansado de intentar y fallar?</strong> Más de 15.000 personas ya han perdido peso
                definitivamente con este sistema revolucionario. Sin hambre, sin rebote, sin mentiras.{" "}
                <strong>Solo resultados reales en 30 días.</strong>
              </p>
            </div>

            <div className="bg-green-50 border border-green-200 rounded-lg p-6 space-y-3">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                <span className="font-semibold text-green-700">MÉTODO REVOLUCIONARIO</span>
              </div>
              <p className="text-green-600 font-medium">
                Descubre los secretos que han transformado miles de vidas.
                <strong> Un sistema completo y definitivo para tu transformación.</strong>
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <div className="text-center p-6 bg-muted/50 rounded-lg">
                <h3 className="text-lg font-semibold mb-2">Próximamente Disponible</h3>
                <p className="text-muted-foreground">Regístrate para ser el primero en conocer cuando esté listo</p>
              </div>
            </div>

            <div className="flex items-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span>Método comprobado</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span>Resultados reales</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span>Transformación garantizada</span>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="relative z-10">
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Mockup%20E-book%20Dispositivos.jpg-MdPlUViH2I67vWkyMSHxyh919YzlNJ.jpeg"
                alt="E-book disponible en todos los dispositivos"
                className="w-full rounded-2xl shadow-2xl"
              />
            </div>
            <div className="absolute inset-0 bg-primary/10 rounded-2xl blur-3xl transform rotate-3"></div>
          </div>
        </div>
      </div>
    </section>
  )
}
