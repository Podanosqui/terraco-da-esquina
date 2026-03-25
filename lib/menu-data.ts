export type MenuCategory =
  | "Todos"
  | "Drinks"
  | "Comidas"
  | "Vinhos"
  | "Sem Álcool"

export type FilterTag = MenuCategory

export interface MenuItem {
  name: string
  description?: string
  price: number
  tags: FilterTag[]
  subtitle?: string
}

export interface MenuSection {
  title: string
  items: MenuItem[]
  tags: FilterTag[]
  layout?: "grid" | "doses" | "vinhos"
}

export const menuSections: MenuSection[] = [
  {
    title: "Chopes & Cervejas",
    tags: ["Drinks"],
    layout: "grid",
    items: [
      {
        name: "Capim Limão",
        subtitle: "Chope ZalaZ, Pilsen, 4,5° (300ml)",
        description: "Refrescante, fresca, baixo amargor",
        price: 18,
        tags: ["Drinks"],
      },
      {
        name: "Prova Zero",
        subtitle: "Chope Raízes, Hop Dark Lager, 5,2° (300ml)",
        description: "Refrescante, escura, equilibrada, amargor baixo",
        price: 18,
        tags: ["Drinks"],
      },
      {
        name: "Bálsamo e Café",
        subtitle: "Chope ZalaZ, Baltic Porter, 7° (230ml)",
        description: "Escura, maltada, licorosa, amargor médio",
        price: 20,
        tags: ["Drinks"],
      },
      {
        name: "Pétala de Limão",
        subtitle: "Chope ZalaZ, Session IPA, 4,5° (300ml)",
        description: "Refrescante, cítrica, amargor médio",
        price: 22,
        tags: ["Drinks"],
      },
      { name: "Heineken - Long Neck", price: 14, tags: ["Drinks"] },
      { name: "Corona - Long Neck", price: 14, tags: ["Drinks"] },
      { name: "Spaten - 330ml", price: 14, tags: ["Drinks"] },
      { name: "Michelob Ultra - 330ml (Sem glúten)", price: 14, tags: ["Drinks"] },
      { name: "Hoegaarden - Long Neck", price: 16, tags: ["Drinks"] },
      { name: "Lagunitas IPA - 355ml", price: 22, tags: ["Drinks"] },
      { name: "Schornstein IPA - 500ml", price: 30, tags: ["Drinks"] },
    ],
  },
  {
    title: "Aperitivos",
    tags: ["Comidas"],
    layout: "grid",
    items: [
      { name: "Croqueta de batata com salame", description: "5 unidades de bolinho de batata com salame e provolone, acompanha molho de mostarda com mel", price: 45, tags: ["Comidas"] },
      {
        name: "Arancini caprese", description: "7 unidades de bolinho de risoto de tomate servidos sobre creme de ricota com provolone e molho pesto (Pode ser adaptado para veganos, consultar garçom)", price: 47, tags: ["Comidas"]
      },
      { name: "Bolinho de costela", description: "5 unidades de bolinhos de costela bovina com mandioquinha, acompanha maionese de páprica", price: 50, tags: ["Comidas"] },
      { name: "Karaage", price: 55, description: "Frango frito ao estilo japonês: Sobrecoxa (aprox. 250g) marinada com shoyu, mirin, gengibre e alho, empanada e frita, acompanha maionese de páprica", tags: ["Comidas"] },
      { name: "Porpeta ao sugo", description: "7 bolinhos de blend de carne moída ao molho de tomate gratinadas com parmesão e mussarela, acompanha ciabatta Porção adicional de ciabatta +$10", price: 60, tags: ["Comidas"] },
    ],
  },
  {
    title: "Entradas",
    tags: ["Comidas"],
    layout: "grid",
    items: [
      { name: "Salada da casa", description: "Mix de folhas e tomatinhos frescos regados com molho Caesar da casa, lascas de parmesão, picles de rabanete e croutons (Pode ser adaptado para veganos, consultar garçom)", price: 40, tags: ["Comidas"] },
      { name: "Couvert", description: "Pão australiano fatiado e tostado, acompanha caponata de berinjela, manteiga com flor de sal, tomatinhos confitados e azeitonas Porção adicional de pão +$10", price: 42, tags: ["Comidas"] },
      { name: "Bruschetta", description: "3 fatias de pão italiano assadas com molho de tomate, tomatinhos confitados, mussarela, creme de ricota com provolone e pesto (Pode ser adaptado para veganos, consultar garçom)", price: 45, tags: ["Comidas"] },
      { name: "Carpaccio de rosbife", description: "Fatias finas de rosbife de lagarto bovino servidas com molho de mostarda com alcaparras, lascas de parmesão, rúcula e croutons Porção opcional de ciabatta +$10 ", price: 60, tags: ["Comidas"] },
    ],
  },
  {
    title: "Carnes",
    tags: ["Comidas"],
    layout: "grid",
    items: [
      { name: "Entrecôte Angus com purê", description: "Corte nobre do contrafilé Angus grelhado (250g aprox.) servido com purê de batatas e salada fresca", price: 105, tags: ["Comidas"] },
      { name: "Porção entrecôte Angus", description: "Dois cortes nobres do contrafilé Angus grelhados (500g aprox.) servido com farofa de panko e mix de folhas", price: 185, tags: ["Comidas"] },
    ],
  },
  {
    title: "Massas",
    tags: ["Comidas"],
    layout: "grid",
    items: [
      { name: "Espaguete ao pesto", description: "Espaguete ao molho de manjericão, azeite, castanha de caju e parmesão (Pode ser adaptado para veganos, consultar garçom)", price: 62, tags: ["Comidas"] },
      { name: "Rigatoni à putanesca", description: "Rigatoni ao molho de tomate com azeitonas pretas, alcaparras, aliche, bacon e tomatinhos confitados (Pode ser adaptado para veganos, consultar garçom)", price: 65, tags: ["Comidas"] },
      { name: "Lasanha de ragu de linguiça", description: "Massa fresca com ragu de linguiça defumada artesanal, molho béchamel, gratinada com mussarela e parmesão", price: 67, tags: ["Comidas"] },
      { name: "Fettuccine ao sugo com almôndegas", description: "Fettuccine ao molho de tomate com almôndegas de carne bovina e parmesão ralado", price: 70, tags: ["Comidas"] },
      { name: "Espaguete à carbonara", description: "Espaguete ao creme de ovos, parmesão, pimenta do reino e bacon", price: 70, tags: ["Comidas"] },
    ],
  },
  {
    title: "Sanduíches",
    tags: ["Comidas"],
    layout: "grid",
    items: [
      { name: "Sanduíche de pernil", description: "Ciabatta recheada com pernil suíno desfiado, rúcula, picles de cebola roxa, queijo minas grelhado, mostarda e maionese da casa, acompanha chips de batata", price: 50, tags: ["Comidas"] },
      { name: "Katsu sando", description: "Sanduiche de porco à milanesa ao estilo japonês: Pão de milho recheado com lombo de porco empanado na farinha panko, salada fresca de milho tostado, repolho roxo, cebola roxa, maionese de páprica e tarê, acompanha chips de batata", price: 60, tags: ["Comidas"] },
      { name: "Sanduíche de rosbife", description: "Ciabatta recheada com finas fatias de rosbife de lagarto bovino frio, salada de milho tostado, repolho roxo, cebola roxa e maionese páprica, acompanha chips de batata", price: 60, tags: ["Comidas"] },
    ],
  },
  {
    title: "Sobremesas",
    tags: ["Comidas"],
    layout: "grid",
    items: [
      { name: "Brownie", description: "Brownie com nozes servido com sorvete de creme", price: 35, tags: ["Comidas"] },
      { name: "Crêpe Suzette", description: "Crepe regado em redução de suco de laranja com licor servido com sorvete de creme ", price: 38, tags: ["Comidas"] },
    ],
  },
  {
    title: "Café & Coquetéis",
    tags: ["Drinks"],
    layout: "grid",
    items: [
      { name: "Café Nespresso - 100% Arábica Colombiano", price: 10, tags: ["Drinks"] },
      { name: "Amaretto Sour", description: "Amaretto, brandy, limão, clara de ovo. Servido com castanhas caramelizadas", price: 40, tags: ["Drinks"] },
      { name: "Carajillo", description: "Café espresso, licor 43. Servido com chocolate meio amargo", price: 45, tags: ["Drinks"] },
      { name: "Amaro Noir", description: "Bourbon, licor de café, vermute rosso, campari, bitter de café. Servido com chocolate meio amargo", price: 46, tags: ["Drinks"] },
    ],
  },
  {
    title: "Licores",
    tags: ["Drinks"],
    layout: "grid",
    items: [
      { name: "Anis del Mono", price: 30, tags: ["Drinks"] },
      { name: "Amaretto", price: 30, tags: ["Drinks"] },
      { name: "Jim Beam Apple", price: 35, tags: ["Drinks"] },
      { name: "Baileys", price: 40, tags: ["Drinks"] },
      { name: "Licor 43", price: 40, tags: ["Drinks"] },
      { name: "Drambuie", price: 45, tags: ["Drinks"] },
    ],
  },
  {
    title: "Não Alcoólicos",
    tags: ["Sem Álcool"],
    layout: "grid",
    items: [
      { name: "Água", price: 5, tags: ["Sem Álcool"] },
      { name: "Água com gás", price: 7, tags: ["Sem Álcool"] },
      { name: "Refrigerante", description: "Coca Cola, Coca Cola Zero, Tônica, Tônica Zero", price: 8, tags: ["Sem Álcool"] },
      { name: "Cerveja zero", description: "Consultar opções", price: 14, tags: ["Sem Álcool"] },
    ],
  },
  {
    title: "Coquetéis Sem Álcool",
    tags: ["Sem Álcool"],
    layout: "grid",
    items: [
      { name: "Soda limonada rosa", description: "Limão, xarope de frutas vermelhas, água com gás", price: 20, tags: ["Sem Álcool"] },
      { name: "Mojito zero", description: "Hortelã, limão, açúcar e água com gás", price: 22, tags: ["Sem Álcool"] },
      { name: "Mara soda", description: "Xarope de maracujá, manjericão, água com gás", price: 22, tags: ["Sem Álcool"] },
      { name: "Broto de maçã", description: "Maçã, cordial de hibisco e água com gás", price: 25, tags: ["Sem Álcool"] },
    ],
  },
]

export interface DosesSection {
  title: string
  items: { name: string; price: number }[]
}

export const dosesData: DosesSection[] = [
  {
    title: "Cachaças",
    items: [
      { name: "Essência da Cana", price: 25 },
      { name: "Santo Grau", price: 25 },
      { name: "Espírito de Minas", price: 25 },
      { name: "Espírito de Minas Ouro", price: 30 },
      { name: "Santo Grau Solera", price: 40 },
      { name: "Santo Grau Cinco Botas", price: 40 },
      { name: "Santo Grau CXC Sec XVIII", price: 110 },
      { name: "Havana", price: 220 },
    ],
  },
  {
    title: "Whiskys",
    items: [
      { name: "Red Label", price: 30 },
      { name: "Jack Daniels", price: 30 },
      { name: "Ballantine's 12", price: 35 },
      { name: "Black Label", price: 40 },
      { name: "Buchanan's 12", price: 45 },
      { name: "Chivas Regal 15", price: 75 },
      { name: "Glenfiddich 12", price: 85 },
      { name: "Glenfiddich 15", price: 130 },
      { name: "Macallan 12", price: 180 },
      { name: "Macallan 15", price: 295 },
    ],
  },
  {
    title: "Gins",
    items: [
      { name: "Gordon's", price: 30 },
      { name: "Tanqueray", price: 35 },
      { name: "Nordés", price: 40 },
      { name: "Hendricks", price: 50 },
    ],
  },
  {
    title: "Vodka",
    items: [{ name: "Absolut", price: 30 }],
  },
  {
    title: "Tequila",
    items: [{ name: "Jose Cuervo Ouro", price: 35 }],
  },
  {
    title: "Aperitivos",
    items: [
      { name: "Campari", price: 30 },
      { name: "Aperol", price: 30 },
    ],
  },
]

export interface WineItem {
  name: string
  price: number
}

export interface WineSection {
  title: string
  items: WineItem[]
}

export const vinhosData: WineSection[] = [
  {
    title: "Tintos",
    items: [
      { name: "Baron Phillipe Rothschild", price: 90 },
      { name: "U by Undurraga", price: 110 },
      { name: "Partridge Flying Malbec", price: 125 },
      { name: "Partridge Reserva Cabernet", price: 140 },
      { name: "Dark Horse Merlot", price: 160 },
      { name: "DV Catena", price: 205 },
    ],
  },
  {
    title: "Brancos",
    items: [
      { name: "Pueblo del Sol", price: 140 },
      { name: "Nederburg Sauvignon Blanc", price: 185 },
    ],
  },
  {
    title: "Rosés",
    items: [
      { name: "Ca de Pioppi", price: 90 },
      { name: "Baron Phillipe Syrah", price: 90 },
      { name: "Artefacto Trincadeira", price: 185 },
    ],
  },
]
