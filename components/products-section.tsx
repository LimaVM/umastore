"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ShoppingCart, Heart } from "lucide-react"
import { useState } from "react"
import Image from "next/image"

const products = [
  {
    id: 1,
    name: "Arranjo Tropical Colorido",
    description: "Girassol, flores azuis e amarelas com abelha decorativa",
    price: "R$ 89,90",
    image: "/images/flowers-arrangement-1.png",
    colors: "Amarelo, Azul e Rosa",
  },
  {
    id: 2,
    name: "Lírios Azuis Delicados",
    description: "Lírios artesanais em tons de azul claro",
    price: "R$ 79,90",
    image: "/images/flowers-arrangement-2.png",
    colors: "Azul Claro",
  },
  {
    id: 3,
    name: "Buquê de Girassóis",
    description: "Girassóis vibrantes feitos à mão",
    price: "R$ 99,90",
    image: "/images/flowers-arrangement-3.png",
    colors: "Amarelo e Verde",
  },
  {
    id: 4,
    name: "Rosas Românticas",
    description: "Rosas delicadas em tons pastéis",
    price: "R$ 85,90",
    image: "/handmade-pipe-cleaner-pink-roses.jpg",
    colors: "Rosa e Verde",
  },
  {
    id: 5,
    name: "Mix Primavera",
    description: "Variedade de flores coloridas e alegres",
    price: "R$ 119,90",
    image: "/colorful-handmade-pipe-cleaner-spring-flowers.jpg",
    colors: "Multicolor",
  },
  {
    id: 6,
    name: "Tulipas Elegantes",
    description: "Tulipas artesanais em cores vibrantes",
    price: "R$ 75,90",
    image: "/handmade-pipe-cleaner-tulips-bouquet.jpg",
    colors: "Rosa e Roxo",
  },
]

export default function ProductsSection() {
  const [hoveredId, setHoveredId] = useState<number | null>(null)

  return (
    <section id="produtos" className="py-20 md:py-32 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 space-y-4">
          <span className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium">
            Nossa Coleção
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-balance">
            Flores Artesanais <span className="text-primary">Exclusivas</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Cada peça é única, criada à mão com amor e dedicação. Flores que nunca murcham e trazem cor para sempre.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <Card
              key={product.id}
              className="group relative overflow-hidden border-2 border-border hover:border-primary transition-all duration-300 cursor-pointer"
              style={{
                transform: hoveredId === product.id ? "translateY(-8px)" : "translateY(0)",
                boxShadow:
                  hoveredId === product.id
                    ? "0 20px 40px rgba(0,0,0,0.1), 0 0 0 1px rgba(244, 143, 177, 0.2)"
                    : "0 4px 6px rgba(0,0,0,0.05)",
              }}
              onMouseEnter={() => setHoveredId(product.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              <div className="relative h-64 overflow-hidden bg-muted">
                <Image
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <button
                  className="absolute top-4 right-4 w-10 h-10 rounded-full bg-card/90 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-primary hover:text-primary-foreground"
                  aria-label="Adicionar aos favoritos"
                >
                  <Heart className="w-5 h-5" />
                </button>

                <div className="absolute top-4 left-4 px-3 py-1 bg-primary/90 backdrop-blur-sm text-primary-foreground text-xs font-medium rounded-full">
                  Feito à Mão
                </div>
              </div>

              <CardContent className="p-6 space-y-4">
                <div>
                  <h3 className="text-xl font-bold text-foreground mb-1">{product.name}</h3>
                  <p className="text-sm text-muted-foreground">{product.description}</p>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-xs px-2 py-1 bg-secondary/20 text-secondary-foreground rounded-full">
                    {product.colors}
                  </span>
                </div>

                <div className="flex items-center justify-between pt-2">
                  <span className="text-2xl font-bold text-primary">{product.price}</span>
                  <Button
                    className="bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-300 hover:scale-105"
                    size="sm"
                  >
                    <ShoppingCart className="w-4 h-4 mr-2" />
                    Comprar
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button
            variant="outline"
            size="lg"
            className="border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300 hover:scale-105 bg-transparent"
          >
            Ver Todos os Produtos
          </Button>
        </div>
      </div>
    </section>
  )
}
