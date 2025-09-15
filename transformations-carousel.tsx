"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight } from "lucide-react"

const transformations = [
  {
    id: 1,
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Antes%20e%20Depois%20-%20M%C3%BAltiplas%20Pessoas.jpg-ux0yPLmqUEa6voCO5wGgTwxfhmOipC.jpeg",
    title: "Transformaciones Múltiples",
    description: "Resultados reales de nuestros estudiantes en 6 y 12 meses",
    timeframe: "6-12 meses",
  },
  {
    id: 2,
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Antes%20e%20Depois%20-%20Mulher%20Jovem.jpg-YQSyuWRiCmwBMj5yQKH5U3IV9FZlg4.jpeg",
    title: "María - 28 años",
    description: "Perdió 15kg y recuperó su confianza en solo 6 meses",
    timeframe: "6 meses",
  },
  {
    id: 3,
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Antes%20e%20Depois%20-%20Pessoa%20Meia-Idade.jpg-eXWqEmDqsUV6SwqmBbxpeJEI99mriH.jpeg",
    title: "Carmen - 45 años",
    description: "Transformación completa después de años de intentos fallidos",
    timeframe: "10 meses",
  },
  {
    id: 4,
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Antes%20e%20Depois%20-%20Homem%20Adulto.jpg-xPJgqNFh3y8hylMIqLXvuWjaNT2aUL.jpeg",
    title: "Roberto - 38 años",
    description: "De sobrepeso a una vida activa y saludable",
    timeframe: "8 meses",
  },
]

export function TransformationsCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % transformations.length)
  }

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + transformations.length) % transformations.length)
  }

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Transformaciones <span className="text-primary">Reales</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Mira los resultados increíbles que han logrado nuestros estudiantes siguiendo nuestro método
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          <div className="overflow-hidden rounded-2xl bg-card shadow-2xl">
            <div className="relative">
              <img
                src={transformations[currentIndex].image || "/placeholder.svg"}
                alt={transformations[currentIndex].title}
                className="w-full h-[400px] lg:h-[500px] object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

              <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                <div className="bg-primary/90 backdrop-blur-sm rounded-lg p-4 mb-4 inline-block">
                  <span className="font-semibold">{transformations[currentIndex].timeframe}</span>
                </div>
                <h3 className="text-2xl font-bold mb-2">{transformations[currentIndex].title}</h3>
                <p className="text-lg opacity-90">{transformations[currentIndex].description}</p>
              </div>
            </div>
          </div>

          {/* Navigation Buttons */}
          <Button
            variant="outline"
            size="icon"
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white shadow-lg"
            onClick={prevSlide}
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>

          <Button
            variant="outline"
            size="icon"
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white shadow-lg"
            onClick={nextSlide}
          >
            <ChevronRight className="h-4 w-4" />
          </Button>

          {/* Dots Indicator */}
          <div className="flex justify-center mt-6 gap-2">
            {transformations.map((_, index) => (
              <button
                key={index}
                className={`w-3 h-3 rounded-full transition-colors ${
                  index === currentIndex ? "bg-primary" : "bg-muted-foreground/30"
                }`}
                onClick={() => setCurrentIndex(index)}
              />
            ))}
          </div>
        </div>

        <div className="text-center mt-12">
          <Button size="lg" className="text-lg px-8 py-6">
            Quiero Mi Transformación Ahora
          </Button>
        </div>
      </div>
    </section>
  )
}
