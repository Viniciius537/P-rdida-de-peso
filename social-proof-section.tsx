import { Card, CardContent } from "@/components/ui/card"
import { Star, MessageCircle, Heart } from "lucide-react"

const recentPurchases = [
  { name: "María González", location: "Madrid", time: "hace 3 minutos" },
  { name: "Carlos Ruiz", location: "Barcelona", time: "hace 7 minutos" },
  { name: "Ana López", location: "Valencia", time: "hace 12 minutos" },
  { name: "José Martín", location: "Sevilla", time: "hace 18 minutos" },
  { name: "Laura Sánchez", location: "Bilbao", time: "hace 25 minutos" },
]

export function SocialProofSection() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">🔥 Otras Personas Están Actuando AHORA Mismo</h2>
            <p className="text-lg text-gray-600">
              Mira quién más ha decidido transformar su vida en los últimos minutos:
            </p>
          </div>

          <div className="space-y-4 mb-12">
            {recentPurchases.map((purchase, index) => (
              <Card key={index} className="border-l-4 border-l-green-500 shadow-sm">
                <CardContent className="p-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="font-semibold">{purchase.name}</span>
                    <span className="text-gray-500">de {purchase.location}</span>
                    <span className="text-sm text-gray-400">compró el e-book {purchase.time}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <Card className="text-center p-6">
              <MessageCircle className="w-12 h-12 mx-auto text-blue-500 mb-4" />
              <div className="text-2xl font-bold">1,247</div>
              <p className="text-gray-600">Comentarios positivos este mes</p>
            </Card>
            <Card className="text-center p-6">
              <Heart className="w-12 h-12 mx-auto text-red-500 mb-4" />
              <div className="text-2xl font-bold">98.7%</div>
              <p className="text-gray-600">Clientes satisfechos</p>
            </Card>
            <Card className="text-center p-6">
              <Star className="w-12 h-12 mx-auto text-yellow-500 mb-4" />
              <div className="text-2xl font-bold">4.9/5</div>
              <p className="text-gray-600">Calificación promedio</p>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
