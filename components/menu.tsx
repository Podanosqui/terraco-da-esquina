"use client"

import { useState, useMemo } from "react"
import { menuSections, dosesData, vinhosData, type FilterTag } from "@/lib/menu-data"

const FILTERS: FilterTag[] = ["Todos", "Drinks", "Comidas", "Vinhos", "Sem Álcool"]

function formatPrice(price: number) {
  return `R$ ${price}`
}

function MenuItemCard({ name, description, subtitle, price }: {
  name: string
  description?: string
  subtitle?: string
  price: number
}) {
  return (
    <div className="group bg-card rounded-sm border border-border p-4 flex flex-col gap-1 hover:shadow-md hover:scale-[1.02] transition-all duration-200 fade-in-up">
      <div className="flex items-start justify-between gap-3">
        <span className="font-serif text-base text-foreground leading-snug">{name}</span>
        <span className="font-sans text-sm font-semibold text-[#8B1E1E] whitespace-nowrap shrink-0">
          {formatPrice(price)}
        </span>
      </div>
      {subtitle && (
        <span className="font-sans text-xs text-muted-foreground leading-relaxed">{subtitle}</span>
      )}
      {description && (
        <span className="font-sans text-xs text-muted-foreground italic leading-relaxed">{description}</span>
      )}
    </div>
  )
}

function SectionTitle({ title }: { title: string }) {
  return (
    <div className="flex items-center gap-4 mb-5">
      <h3 className="font-serif text-2xl sm:text-3xl text-foreground whitespace-nowrap">{title}</h3>
      <div className="flex-1 h-px bg-border" />
    </div>
  )
}

function DosesBlock() {
  return (
    <div className="mt-4">
      <div className="flex items-center gap-4 mb-6">
        <h3 className="font-serif text-2xl sm:text-3xl text-foreground whitespace-nowrap">Doses</h3>
        <div className="flex-1 h-px bg-border" />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {dosesData.map((section) => (
          <div key={section.title}>
            <h4 className="font-sans text-xs tracking-[0.2em] uppercase text-[#8B1E1E] mb-3 border-b border-[#8B1E1E]/20 pb-2">
              {section.title}
            </h4>
            <ul className="flex flex-col gap-2">
              {section.items.map((item) => (
                <li key={item.name} className="flex items-center justify-between text-sm font-sans">
                  <span className="text-foreground">{item.name}</span>
                  <span className="text-[#8B1E1E] font-semibold">{formatPrice(item.price)}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  )
}

function VinhosBlock() {
  return (
    <div className="mt-4">
      <div className="flex items-center gap-4 mb-6">
        <h3 className="font-serif text-2xl sm:text-3xl text-foreground whitespace-nowrap">Vinhos</h3>
        <div className="flex-1 h-px bg-border" />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
        {vinhosData.map((section) => (
          <div key={section.title}>
            <h4 className="font-sans text-xs tracking-[0.2em] uppercase text-[#8B1E1E] mb-3 border-b border-[#8B1E1E]/20 pb-2">
              {section.title}
            </h4>
            <ul className="flex flex-col gap-2">
              {section.items.map((item) => (
                <li key={item.name} className="flex items-center justify-between text-sm font-sans py-1.5 border-b border-border/50 last:border-0">
                  <span className="text-foreground">{item.name}</span>
                  <span className="text-[#8B1E1E] font-semibold">{formatPrice(item.price)}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  )
}

export function Menu() {
  const [activeFilter, setActiveFilter] = useState<FilterTag>("Todos")

  const filteredSections = useMemo(() => {
    if (activeFilter === "Todos") return menuSections
    return menuSections.filter((s) => s.tags.includes(activeFilter))
  }, [activeFilter])

  const showDoses = activeFilter === "Todos" || activeFilter === "Drinks"
  const showVinhos = activeFilter === "Todos" || activeFilter === "Vinhos"

  return (
    <section id="cardapio" className="bg-muted py-20 px-6">
      <div className="max-w-5xl mx-auto flex flex-col gap-12">
        {/* Cabeçalho */}
        <div className="text-center flex flex-col items-center gap-4">
          <div className="flex items-center gap-4 w-full justify-center">
            <div className="h-px flex-1 max-w-[60px] bg-border" />
            <div className="w-2 h-2 rounded-full bg-[#8B1E1E]" />
            <div className="h-px flex-1 max-w-[60px] bg-border" />
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl text-foreground text-balance">Cardápio</h2>
          <p className="font-sans text-sm text-muted-foreground">Todos os preços em Reais (R$)</p>
        </div>

        {/* Filtros */}
        <div className="overflow-x-auto scrollbar-hide -mx-2 px-2">
          <div className="flex gap-2 min-w-max mx-auto">
            {FILTERS.map((filter) => {
              const isActive = activeFilter === filter
              return (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`px-5 py-2 text-sm font-sans border-b-2 transition-all duration-200 whitespace-nowrap ${
                    isActive
                      ? "border-[#8B1E1E] text-[#8B1E1E] font-semibold"
                      : "border-transparent text-muted-foreground hover:text-foreground hover:border-border"
                  }`}
                >
                  {filter}
                </button>
              )
            })}
          </div>
        </div>

        {/* Seções do cardápio */}
        <div className="flex flex-col gap-10">
          {filteredSections.map((section) => (
            <div key={section.title}>
              <SectionTitle title={section.title} />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {section.items.map((item) => (
                  <MenuItemCard
                    key={item.name}
                    name={item.name}
                    subtitle={item.subtitle}
                    description={item.description}
                    price={item.price}
                  />
                ))}
              </div>
            </div>
          ))}

          {/* Doses */}
          {showDoses && (
            <div className="bg-card border border-border rounded-sm p-6">
              <DosesBlock />
            </div>
          )}

          {/* Vinhos */}
          {showVinhos && (
            <div className="bg-card border border-border rounded-sm p-6">
              <VinhosBlock />
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
