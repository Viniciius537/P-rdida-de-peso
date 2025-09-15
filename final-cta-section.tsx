import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Clock, Users, TrendingUp, AlertTriangle } from "lucide-react"

export function FinalCTASection() {
  return (
    <section className="py-20 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center space-y-12">
          <div className="space-y-6">
            <h2 className="text-3xl lg:text-5xl font-bold text-balance">
              🚨 ÚLTIMA OPORTUNIDAD: <span className="text-secondary">¿Vas a Seguir Igual?</span>
            </h2>
            <p className="text-xl opacity-90 max-w-3xl mx-auto text-pretty">
              <strong>Tienes dos opciones:</strong> Seguir como hasta ahora (y obtener los mismos resultados) o tomar la
              decisión que va a cambiar tu vida para siempre. <strong>¿Cuál eliges?</strong>
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 my-12">
            <Card className="bg-primary-foreground/10 border-primary-foreground/20">
              <CardContent className="p-6 text-center space-y-4">
                <Users className="w-12 h-12 mx-auto text-secondary" />
                <div className="text-2xl font-bold">10.000+</div>
                <p className="text-sm opacity-90">Personas transformadas</p>
              </CardContent>
            </Card>

            <Card className="bg-primary-foreground/10 border-primary-foreground/20">
              <CardContent className="p-6 text-center space-y-4">
                <TrendingUp className="w-12 h-12 mx-auto text-secondary" />
                <div className="text-2xl font-bold">95%</div>
                <p className="text-sm opacity-90">Tasa de éxito</p>
              </CardContent>
            </Card>

            <Card className="bg-primary-foreground/10 border-primary-foreground/20">
              <CardContent className="p-6 text-center space-y-4">
                <Clock className="w-12 h-12 mx-auto text-secondary" />
                <div className="text-2xl font-bold">30 Días</div>
                <p className="text-sm opacity-90">Garantía total</p>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-8">
            <div className="bg-red-600 rounded-2xl p-8 space-y-4 border-2 border-red-400">
              <AlertTriangle className="w-12 h-12 mx-auto text-yellow-300" />
              <h3 className="text-2xl font-bold">⚠️ ATENCIÓN: Esta Oferta Expira en Pocas Horas</h3>
              <div className="text-4xl font-bold">
                <span className="line-through opacity-60">$97</span>
                <span className="text-yellow-300 ml-4">$47</span>
              </div>
              <p className="opacity-90 font-semibold">
                🔥 Después de medianoche, el precio vuelve a $97 y NO habrá más descuentos este año
              </p>
            </div>

            <div className="bg-primary-foreground/10 rounded-2xl p-6 space-y-4">
              <h3 className="text-xl font-bold">🤔 ¿Todavía lo estás pensando?</h3>
              <p className="opacity-90">
                Mientras tú dudas, <strong>otras 47 personas compraron este e-book en las últimas 2 horas.</strong>
                Ellas ya están en camino a su transformación. <strong>¿No crees que es tu turno?</strong>
              </p>
            </div>

            <Button
              size="lg"
              variant="secondary"
              className="text-xl px-12 py-8 font-bold shadow-2xl hover:scale-105 transition-transform animate-pulse"
            >
              🚀 ¡SÍ! QUIERO MI TRANSFORMACIÓN POR SOLO $47
            </Button>

            <div className="space-y-2 text-sm opacity-80">
              <p>✅ Acceso inmediato después de la compra</p>
              <p>✅ Garantía incondicional de 30 días</p>
              <p>✅ Soporte especializado incluido</p>
            </div>
          </div>

          <div className="border-t border-primary-foreground/20 pt-8 mt-12">
            <p className="text-lg font-medium mb-4">💭 Imagínate dentro de 30 días...</p>
            <div className="grid md:grid-cols-2 gap-6 text-left">
              <div className="space-y-2 bg-red-900/30 p-6 rounded-lg">
                <h4 className="font-semibold">❌ Si no actúas HOY:</h4>
                <ul className="space-y-1 text-sm opacity-90">
                  <li>• Seguirás sintiéndote mal contigo mismo</li>
                  <li>• Tu ropa seguirá sin quedarte</li>
                  <li>• Perderás otra oportunidad de cambiar</li>
                  <li>• En 6 meses estarás igual o peor</li>
                  <li>• Te arrepentirás de no haber intentado</li>
                </ul>
              </div>
              <div className="space-y-2 bg-green-900/30 p-6 rounded-lg">
                <h4 className="font-semibold">✅ Si actúas AHORA:</h4>
                <ul className="space-y-1 text-sm opacity-90">
                  <li>• Te verás y sentirás increíble</li>
                  <li>• Tu ropa te quedará perfecta</li>
                  <li>• Tendrás energía y confianza</li>
                  <li>• Serás un ejemplo para otros</li>
                  <li>• Te sentirás orgulloso de tu decisión</li>
                </ul>
              </div>
            </div>
            <div className="mt-8 bg-yellow-600 text-black p-6 rounded-lg">
              <p className="font-bold text-lg">
                ⏰ El tiempo se agota. Esta página se cierra a medianoche.
                <strong> No habrá segunda oportunidad.</strong>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
