import { AlertTriangle, Clock, TrendingDown } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const painPoints = [
  {
    icon: AlertTriangle,
    title: "¿Te Sientes Frustrado?",
    description:
      "Has probado mil dietas diferentes y siempre terminas recuperando el peso perdido. Te sientes como si fueras un fracaso, pero la verdad es que no es tu culpa.",
    highlight: "El 95% de las dietas tradicionales fallan",
  },
  {
    icon: Clock,
    title: "¿No Tienes Tiempo?",
    description:
      "Entre el trabajo, la familia y las responsabilidades, sientes que no tienes tiempo para cuidarte. Pero ¿sabes qué? Solo necesitas 15 minutos al día.",
    highlight: "15 minutos diarios = Transformación total",
  },
  {
    icon: TrendingDown,
    title: "¿Perdiste la Motivación?",
    description:
      "Cada vez que te miras al espejo sientes que nada funciona. Tu autoestima está por los suelos y ya no sabes qué hacer. Es hora de que eso cambie.",
    highlight: "Tu transformación empieza HOY",
  },
]

export function PainPointsSection() {
  return (
    <section className="py-20 bg-red-50/50">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-6 mb-16">
          <h2 className="text-3xl lg:text-5xl font-bold text-balance text-red-900">
            ¿Te Identificas con Alguna de Estas <span className="text-red-600">Situaciones?</span>
          </h2>
          <p className="text-xl text-red-700 max-w-3xl mx-auto text-pretty font-medium">
            Si respondiste "SÍ" a cualquiera de estas preguntas, entonces este e-book fue creado específicamente para
            ti.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {painPoints.map((point, index) => (
            <Card key={index} className="border-red-200 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardContent className="p-8 text-center space-y-4">
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto">
                  <point.icon className="w-8 h-8 text-red-600" />
                </div>
                <h3 className="text-xl font-bold text-red-900">{point.title}</h3>
                <p className="text-red-700 leading-relaxed">{point.description}</p>
                <div className="bg-red-600 text-white px-4 py-2 rounded-full text-sm font-semibold">
                  {point.highlight}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center bg-white border-2 border-red-200 rounded-xl p-8">
          <h3 className="text-2xl font-bold text-red-900 mb-4">¡PERO TRANQUILO! Hay una SOLUCIÓN que SÍ funciona...</h3>
          <p className="text-lg text-red-700 font-medium">
            Y está a solo un clic de distancia. Miles de personas ya han cambiado sus vidas con este método.
            <strong> ¿Serás tú el próximo?</strong>
          </p>
        </div>
      </div>
    </section>
  )
}
