import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Shield, Clock, RefreshCw } from "lucide-react"

export function GuaranteeSection() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <Card className="border-0 shadow-2xl overflow-hidden">
            <CardContent className="p-0">
              <div className="bg-primary text-primary-foreground p-8 text-center">
                <Shield className="w-16 h-16 mx-auto mb-4" />
                <h2 className="text-3xl lg:text-4xl font-bold mb-4">Garantía TOTAL de 30 Días</h2>
                <p className="text-xl opacity-90">Si no pierdes peso, te devolvemos hasta el último centavo</p>
              </div>

              <div className="p-8 lg:p-12 space-y-8">
                <div className="text-center space-y-4">
                  <h3 className="text-2xl font-semibold">¿Sabes Por Qué Podemos Ofrecer Esta Garantía?</h3>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    <strong>Porque SABEMOS que funciona.</strong> En 5 años, menos del 2% de nuestros clientes ha pedido
                    reembolso. Y cuando alguien lo pide, devolvemos el dinero sin hacer preguntas.{" "}
                    <strong>Así de seguros estamos.</strong>
                  </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                  <div className="text-center space-y-4">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                      <Clock className="w-8 h-8 text-green-600" />
                    </div>
                    <h4 className="font-semibold">30 Días Completos</h4>
                    <p className="text-sm text-muted-foreground">
                      Tiempo suficiente para probar y ver los primeros resultados
                    </p>
                  </div>

                  <div className="text-center space-y-4">
                    <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto">
                      <RefreshCw className="w-8 h-8 text-blue-600" />
                    </div>
                    <h4 className="font-semibold">Reembolso Total</h4>
                    <p className="text-sm text-muted-foreground">100% de tu dinero de vuelta, sin preguntas</p>
                  </div>

                  <div className="text-center space-y-4">
                    <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto">
                      <Shield className="w-8 h-8 text-purple-600" />
                    </div>
                    <h4 className="font-semibold">Sin Riesgos</h4>
                    <p className="text-sm text-muted-foreground">No tienes nada que perder, solo peso que eliminar</p>
                  </div>
                </div>

                <div className="bg-green-50 border border-green-200 rounded-lg p-6 space-y-4">
                  <h4 className="text-lg font-bold text-green-800">💡 Piénsalo de esta manera:</h4>
                  <p className="text-green-700">
                    <strong>¿Cuánto has gastado ya en dietas que no funcionaron?</strong> ¿$200? ¿$500? ¿Más? Aquí
                    tienes 30 días completos para probar un método que SÍ funciona.
                    <strong>Y si no te convence, recuperas tu dinero. ¿Qué puedes perder?</strong>
                  </p>
                </div>

                <div className="text-center">
                  <Button size="lg" className="text-lg px-12 py-6">
                    Quiero Comenzar Ahora Sin Riesgos
                  </Button>
                  <p className="text-sm text-muted-foreground mt-2">* Reembolso procesado en 24-48 horas</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
