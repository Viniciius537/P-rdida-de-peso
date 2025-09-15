import { Card, CardContent } from "@/components/ui/card"
import { CheckCircle, Heart, Zap, Target, Shield, Users } from "lucide-react"

const benefits = [
  {
    icon: Target,
    title: "Método Científico Real",
    description:
      "No más trucos baratos. Este sistema está basado en ciencia real y ha sido probado por nutricionistas certificados con resultados medibles.",
  },
  {
    icon: Heart,
    title: "Tu Salud es lo Primero",
    description:
      "Olvídate de pastillas peligrosas o dietas extremas. Aquí aprenderás a cuidar tu cuerpo mientras pierdes peso de forma natural y segura.",
  },
  {
    icon: Zap,
    title: "Resultados Desde la Primera Semana",
    description:
      "No tendrás que esperar meses para ver cambios. La mayoría de nuestros usuarios notan diferencias significativas en solo 7 días.",
  },
  {
    icon: Shield,
    title: "Adiós al Temido Efecto Rebote",
    description:
      "El 95% de las dietas fallan porque no enseñan mantenimiento. Nosotros te damos las herramientas para mantener tu peso ideal para SIEMPRE.",
  },
  {
    icon: Users,
    title: "Comunidad de Apoyo Exclusiva",
    description:
      "No estarás solo en este proceso. Tendrás acceso a nuestro grupo privado donde compartirás experiencias con personas como tú.",
  },
  {
    icon: CheckCircle,
    title: "Se Adapta a TU Vida Real",
    description:
      "¿Poco tiempo? ¿Presupuesto ajustado? ¿Familia exigente? Este método funciona sin importar tu situación actual. Garantizado.",
  },
]

export function BenefitsSection() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-6 mb-16">
          <h2 className="text-3xl lg:text-5xl font-bold text-balance">
            Por Qué Este Método Va a <span className="text-primary">Cambiar Tu Vida Para Siempre</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            <strong>No es solo otro libro de dietas.</strong> Es el sistema completo que han usado más de 15,000
            personas para transformar no solo su cuerpo, sino toda su vida. <strong>Y ahora es tu turno.</strong>
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardContent className="p-8 text-center space-y-4">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                  <benefit.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold">{benefit.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{benefit.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-16 bg-primary/5 rounded-2xl p-8">
          <h3 className="text-2xl font-bold mb-4">¿Estás Listo Para Experimentar Estos Beneficios?</h3>
          <p className="text-lg text-muted-foreground mb-6">
            Miles de personas ya están viviendo la transformación. <strong>Tu momento es AHORA.</strong>
          </p>
        </div>
      </div>
    </section>
  )
}
