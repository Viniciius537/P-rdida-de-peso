import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Check, X } from "lucide-react"

export function PricingSection() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-6 mb-16">
          <h2 className="text-3xl lg:text-5xl font-bold text-balance">
            La Mejor <span className="text-primary">Inversión</span> de Tu Vida
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Piénsalo: una sola consulta con nutricionista cuesta más de $200. Aquí tienes un método completo que será
            tuyo para siempre.
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Otros Métodos */}
            <Card className="border-2 border-border">
              <CardHeader className="text-center p-8">
                <h3 className="text-2xl font-bold">Otros Métodos</h3>
                <p className="text-muted-foreground">Lo que encuentras normalmente</p>
              </CardHeader>
              <CardContent className="p-8 pt-0 space-y-6">
                <div className="text-center">
                  <div className="text-4xl font-bold text-muted-foreground line-through">$497</div>
                  <p className="text-sm text-muted-foreground">Cada mes</p>
                </div>

                <ul className="space-y-3">
                  <li className="flex items-center gap-3">
                    <X className="w-5 h-5 text-red-500" />
                    <span className="text-muted-foreground">Información básica</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <X className="w-5 h-5 text-red-500" />
                    <span className="text-muted-foreground">Sin acompañamiento</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <X className="w-5 h-5 text-red-500" />
                    <span className="text-muted-foreground">Dietas imposibles</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <X className="w-5 h-5 text-red-500" />
                    <span className="text-muted-foreground">Recuperas el peso</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* Método Completo - Destaque */}
            <Card className="border-2 border-primary shadow-2xl scale-105 relative">
              <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-primary text-primary-foreground px-6 py-1">
                MÁS ELEGIDO
              </Badge>
              <CardHeader className="text-center p-8 bg-primary/5">
                <h3 className="text-2xl font-bold">Método Completo</h3>
                <p className="text-muted-foreground">Todo lo que necesitas</p>
              </CardHeader>
              <CardContent className="p-8 pt-0 space-y-6">
                <div className="text-center">
                  <div className="text-sm text-muted-foreground line-through">Antes $297</div>
                  <div className="text-5xl font-bold text-primary">$97</div>
                  <p className="text-sm text-muted-foreground">Una sola vez</p>
                  <Badge variant="secondary" className="mt-2">
                    67% de ahorro
                  </Badge>
                </div>

                <ul className="space-y-3">
                  <li className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-green-500" />
                    <span>Guía completa (más de 200 páginas)</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-green-500" />
                    <span>Planes de comida personalizables</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-green-500" />
                    <span>Lista de compras inteligente</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-green-500" />
                    <span>Recetas deliciosas y fáciles</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-green-500" />
                    <span>Rutinas de ejercicio en casa</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-green-500" />
                    <span>Soporte por 90 días</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-green-500" />
                    <span>Garantía total de 30 días</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-green-500" />
                    <span>Tuyo para toda la vida</span>
                  </li>
                </ul>

                <Button size="lg" className="w-full text-lg py-6">
                  Sí, Quiero Empezar Ya
                </Button>

                <p className="text-xs text-center text-muted-foreground">Lo recibes al instante en tu email</p>
              </CardContent>
            </Card>

            {/* Consulta Tradicional */}
            <Card className="border-2 border-border">
              <CardHeader className="text-center p-8">
                <h3 className="text-2xl font-bold">Consulta Privada</h3>
                <p className="text-muted-foreground">Nutricionista particular</p>
              </CardHeader>
              <CardContent className="p-8 pt-0 space-y-6">
                <div className="text-center">
                  <div className="text-4xl font-bold text-muted-foreground">$200+</div>
                  <p className="text-sm text-muted-foreground">Por sesión</p>
                </div>

                <ul className="space-y-3">
                  <li className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-green-500" />
                    <span className="text-muted-foreground">Atención uno a uno</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <X className="w-5 h-5 text-red-500" />
                    <span className="text-muted-foreground">Muy costoso mensualmente</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <X className="w-5 h-5 text-red-500" />
                    <span className="text-muted-foreground">Horarios complicados</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <X className="w-5 h-5 text-red-500" />
                    <span className="text-muted-foreground">Dependes siempre de otros</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>

          <div className="text-center mt-12 space-y-4">
            <p className="text-lg text-muted-foreground">
              <strong>Oferta especial:</strong> Hoy solo $97 (67% de descuento)
            </p>
            <p className="text-sm text-muted-foreground">Mañana regresa al precio normal de $297</p>
          </div>
        </div>
      </div>
    </section>
  )
}
