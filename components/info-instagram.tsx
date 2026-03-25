import Image from "next/image"
import { Info } from "lucide-react"

const INSTA_IMAGES = [
  { src: "/images/insta-1.png", alt: "Coquetel artesanal" },
  { src: "/images/insta-2.png", alt: "Aperitivos da casa" },
  { src: "/images/insta-3.png", alt: "Música ao vivo" },
  { src: "/images/insta-4.png", alt: "Vinhos e boas conversas" },
  { src: "/images/insta-5.png", alt: "Pratos autorais" },
  { src: "/images/insta-6.png", alt: "Terraço à noite" },
]

export function InfoSection() {
  return (
    <section id="info" className="bg-background py-16 px-6">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-10 flex flex-col items-center gap-3">
          <div className="flex items-center gap-4 justify-center">
            <div className="h-px w-12 bg-border" />
            <div className="w-2 h-2 rounded-full bg-[#8B1E1E]" />
            <div className="h-px w-12 bg-border" />
          </div>
          <h2 className="font-serif text-3xl text-foreground">Informações</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="flex items-start gap-3 bg-card border border-border rounded-sm p-5">
            <Info size={16} className="text-[#8B1E1E] shrink-0 mt-0.5" />
            <p className="font-sans text-sm text-muted-foreground leading-relaxed">
              Taxa de serviço opcional de 10%, destinada integralmente aos colaboradores.
            </p>
          </div>
          <div className="flex items-start gap-3 bg-card border border-border rounded-sm p-5">
            <Info size={16} className="text-[#8B1E1E] shrink-0 mt-0.5" />
            <p className="font-sans text-sm text-muted-foreground leading-relaxed">
              Em dias de música ao vivo, couvert artístico de{" "}
              <span className="text-foreground font-semibold">R$15</span>.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export function InstagramGrid() {
  return (
    <section id="instagram" className="bg-muted py-16 px-6">
      <div className="max-w-5xl mx-auto flex flex-col gap-8">
        <div className="text-center flex flex-col items-center gap-3">
          <div className="flex items-center gap-4 justify-center">
            <div className="h-px w-12 bg-border" />
            <div className="w-2 h-2 rounded-full bg-[#C8A27A]" />
            <div className="h-px w-12 bg-border" />
          </div>
          <h2 className="font-serif text-3xl text-foreground">@terracodaesquina</h2>
          <p className="font-sans text-sm text-muted-foreground">Siga-nos no Instagram</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {INSTA_IMAGES.map(({ src, alt }) => (
            <a
              key={src}
              href="https://instagram.com/terracodaesquina"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative aspect-square overflow-hidden rounded-sm"
            >
              <Image
                src={src}
                alt={alt}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/35 transition-all duration-300 flex items-center justify-center">
                <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-white font-sans text-xs tracking-[0.15em] uppercase">
                  Ver mais
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
