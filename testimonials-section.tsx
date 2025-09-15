import { Card, CardContent } from "@/components/ui/card"
import { Star } from "lucide-react"

export function TestimonialsSection() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-6 mb-16">
          <h2 className="text-3xl lg:text-5xl font-bold text-balance">
            Resultados <span className="text-primary">Comprobados</span> por Miles de Personas
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Estas son solo algunas de las increíbles transformaciones que nuestros usuarios han logrado.
          </p>
        </div>

        <div className="mb-16">
          <img
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Depoimentos%20e%20Resultados.jpg-BZylp7DcVEurzz4RZNytp9DNTsOPi5.jpeg"
            alt="Testimonios reales con resultados comprobados"
            className="w-full max-w-4xl mx-auto rounded-2xl shadow-xl"
          />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
            <CardContent className="p-8 space-y-6">
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-muted-foreground leading-relaxed italic">
                "Jamás imaginé que podría adelgazar sin sufrir. Este método cambió por completo mi vida y mi
                autoestima."
              </p>
              <div className="flex items-center gap-4">
                <img
                  src="/happy-woman-smiling-portrait.jpg"
                  alt="María Silva"
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <p className="font-semibold">María Silva</p>
                  <p className="text-sm text-muted-foreground">34 años</p>
                  <p className="text-sm font-medium text-primary">-18kg en 4 meses</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
            <CardContent className="p-8 space-y-6">
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-muted-foreground leading-relaxed italic">
                "Después de años probando dietas imposibles, por fin encontré algo que realmente funciona."
              </p>
              <div className="flex items-center gap-4">
                <img
                  src="/happy-man-smiling-portrait.jpg"
                  alt="Juan Santos"
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <p className="font-semibold">Juan Santos</p>
                  <p className="text-sm text-muted-foreground">42 años</p>
                  <p className="text-sm font-medium text-primary">-25kg en 6 meses</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
            <CardContent className="p-8 space-y-6">
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-muted-foreground leading-relaxed italic">
                "Lo mejor es que no tuve que renunciar a nada. Aprendí a comer de forma inteligente."
              </p>
              <div className="flex items-center gap-4">
                <img
                  src="/happy-young-woman-smiling-portrait.jpg"
                  alt="Ana Costa"
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <p className="font-semibold">Ana Costa</p>
                  <p className="text-sm text-muted-foreground">28 años</p>
                  <p className="text-sm font-medium text-primary">-12kg en 3 meses</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
