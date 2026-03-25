import { Instagram, MapPin, Clock } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-[#1A1A1A] text-white py-14 px-6">
      <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-10">
        {/* Marca */}
        <div className="flex flex-col gap-3">
          <span className="font-script text-3xl text-[#C8A27A]">Terraço da Esquina</span>
          <p className="font-sans text-xs text-white/50 leading-relaxed">
            Coquetelaria clássica · gastronomia autoral · noites especiais
          </p>
          <a
            href="https://instagram.com/terracodaesquina"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs font-sans text-white/50 hover:text-[#C8A27A] transition-colors mt-1"
          >
            <Instagram size={14} />
            @terracodaesquina
          </a>
        </div>

        {/* Localização */}
        <div className="flex flex-col gap-3">
          <h4 className="font-sans text-xs tracking-[0.2em] uppercase text-[#C8A27A]">Onde estamos</h4>
          <div className="flex items-start gap-2 text-white/60">
            <MapPin size={14} className="shrink-0 mt-0.5" />
            <address className="font-sans text-sm not-italic leading-relaxed">
              Praça Coronel Justiniano, 128<br />
              Cambuí - MG
            </address>
          </div>
        </div>

        {/* Horários */}
        <div className="flex flex-col gap-3">
          <h4 className="font-sans text-xs tracking-[0.2em] uppercase text-[#C8A27A]">Funcionamento</h4>
          <div className="flex items-start gap-2 text-white/60">
            <Clock size={14} className="shrink-0 mt-0.5" />
            <div className="font-sans text-sm leading-relaxed">
              <p>Quinta e Sexta</p>
              <p>19:30h às 00:30h</p>
              <br />
              <p>Sábado</p>
              <p>17:30h às 00:30h</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="max-w-5xl mx-auto mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="font-sans text-xs text-white/30">
          © {new Date().getFullYear()} Terraço da Esquina. Todos os direitos reservados.
        </p>
        <p className="font-sans text-xs text-white/20">Cardápio digital</p>
      </div>
    </footer>
  )
}
