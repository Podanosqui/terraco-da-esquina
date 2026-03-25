export function About() {
  return (
    <section id="sobre" className="bg-background py-20 px-6">
      <div className="max-w-2xl mx-auto text-center flex flex-col items-center gap-8">
        {/* Ornamento */}
        <div className="flex items-center gap-4 w-full justify-center">
          <div className="h-px flex-1 max-w-[80px] bg-border" />
          <div className="w-2 h-2 rounded-full bg-[#8B1E1E]" />
          <div className="h-px flex-1 max-w-[80px] bg-border" />
        </div>

        <h2 className="font-serif text-4xl sm:text-5xl text-foreground text-balance leading-tight">
          Nossa história
        </h2>

        <p className="font-sans text-base text-muted-foreground leading-relaxed max-w-prose text-pretty">
          A experiência do Terraço da Esquina combina coquetelaria clássica, gastronomia autoral e um ambiente
          intimista perfeito para encontros, música ao vivo e noites especiais.
        </p>

        {/* Três pilares */}
        <div className="grid grid-cols-3 gap-6 mt-4 w-full max-w-md">
          {[
            { label: "Coquetéis", sub: "clássicos & autorais" },
            { label: "Gastronomia", sub: "boteco refinado" },
            { label: "Música", sub: "ao vivo & atmosfera" },
          ].map(({ label, sub }) => (
            <div key={label} className="flex flex-col items-center gap-1">
              <span className="font-serif text-lg text-foreground">{label}</span>
              <span className="font-sans text-xs text-muted-foreground text-center leading-relaxed">{sub}</span>
            </div>
          ))}
        </div>

        {/* Divisor decorativo */}
        <div className="divider-wine w-full max-w-xs" />
      </div>
    </section>
  )
}
