"use client"

import Image from "next/image"
import { ChevronDown } from "lucide-react"

export function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center text-center overflow-hidden"
    >
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-bar.jpg"
          alt="Ambiente do Terraço da Esquina"
          fill
          className="object-cover object-center"
          priority
        />
        {/* Overlay escuro com tonalidade vinho */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/75" />
      </div>

      {/* Conteúdo */}
      <div className="relative z-10 flex flex-col items-center gap-6 px-6 max-w-xl mx-auto">

        {/* Nome do bar — fonte cursiva */}
        <h1
          className="font-script text-6xl sm:text-7xl md:text-8xl text-white leading-tight text-balance"
          style={{ textShadow: "0 2px 32px rgba(0,0,0,0.5)" }}
        >
          Terraço da Esquina
        </h1>

        {/* Subtítulo */}
        <p className="font-serif text-base sm:text-lg text-white/80 italic text-balance leading-relaxed">
          Coquetelaria clássica · Culinária de boteco com o toque autoral da casa
        </p>

        {/* CTA */}
        <a
          href="#cardapio"
          className="mt-2 inline-block border border-[#C8A27A] text-[#C8A27A] font-sans text-sm tracking-[0.18em] uppercase px-8 py-3 hover:bg-[#C8A27A] hover:text-[#1A1A1A] transition-all duration-300"
        >
          Ver Cardápio
        </a>
      </div>

      {/* Seta de scroll */}
      <a
        href="#sobre"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 text-white/50 hover:text-[#C8A27A] transition-colors duration-300 animate-bounce"
        aria-label="Rolar para baixo"
      >
        <ChevronDown size={28} />
      </a>
    </section>
  )
}
