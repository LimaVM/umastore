"use client"

import { Button } from "@/components/ui/button"
import Image from "next/image"
import { useState, useEffect } from "react"

export default function HeroSection() {
  const [currentImage, setCurrentImage] = useState(0)
  const images = [
    "/images/pipe-cleaner-sunflowers.jpg",
    "/images/pipe-cleaner-roses-bouquet.jpg",
    "/images/pipe-cleaner-daisies-tulips.jpg",
    "/images/pipe-cleaner-spring-flowers.jpg",
    "/images/pipe-cleaner-lily-flowers.jpg",
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length)
    }, 4000)
    return () => clearInterval(interval)
  }, [images.length])

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Fundo com paralaxe */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-secondary/10 to-accent/5" />

      <div className="container mx-auto px-4 z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left space-y-6">
            <div className="inline-block">
              <span className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
                Flores Artesanais Únicas
              </span>
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-balance leading-tight">
              Flores <span className="text-primary">Artesanais</span> que{" "}
              <span className="text-secondary">Duram para Sempre</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl text-pretty">
              Cada flor é cuidadosamente criada à mão com limpadores de cachimbo, transformando materiais simples em
              obras de arte coloridas e duradouras que não murcham.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4">
              <Button
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-300 hover:scale-105 shadow-lg text-lg px-8 py-6"
                onClick={() => document.getElementById("produtos")?.scrollIntoView({ behavior: "smooth" })}
              >
                Ver Coleção
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300 hover:scale-105 text-lg px-8 py-6 bg-transparent"
                onClick={() => document.getElementById("como-funciona")?.scrollIntoView({ behavior: "smooth" })}
              >
                Como Funciona
              </Button>
            </div>
            <div className="flex items-center gap-8 justify-center lg:justify-start pt-6">
              <div>
                <p className="text-3xl font-bold text-foreground">500+</p>
                <p className="text-sm text-muted-foreground">Clientes Felizes</p>
              </div>
              <div className="w-px h-12 bg-border" />
              <div>
                <p className="text-3xl font-bold text-foreground">100%</p>
                <p className="text-sm text-muted-foreground">Feitas à Mão</p>
              </div>
              <div className="w-px h-12 bg-border" />
              <div>
                <p className="text-3xl font-bold text-foreground">∞</p>
                <p className="text-sm text-muted-foreground">Nunca Murcham</p>
              </div>
            </div>
          </div>

          <div className="relative h-[500px] md:h-[600px] rounded-3xl overflow-hidden shadow-2xl bg-gradient-to-br from-muted to-muted/50">
            {images.map((img, index) => (
              <div
                key={img}
                className="absolute inset-0 transition-opacity duration-1000 ease-in-out"
                style={{ opacity: currentImage === index ? 1 : 0 }}
              >
                <Image
                  src={img || "/placeholder.svg"}
                  alt={`Arranjo artesanal ${index + 1}`}
                  fill
                  className="object-cover"
                  priority={index === 0}
                />
              </div>
            ))}

            {/* Indicadores do carrossel */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-10">
              {images.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentImage(index)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    currentImage === index ? "bg-primary w-8" : "bg-card/50"
                  }`}
                  aria-label={`Ir para imagem ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Elementos decorativos */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-32 h-32 bg-secondary/10 rounded-full blur-3xl" />
    </section>
  )
}
