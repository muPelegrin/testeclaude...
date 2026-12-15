import { restaurant } from './restaurant'

/** Textos e conceitos criativos derivados da pesquisa. Só cita itens confirmados no cardápio público. */
export const nav = [
  { id: 'experiencia', label: 'A Resenha' },
  { id: 'universo', label: 'Cardápio' },
  { id: 'japonesa', label: 'Japonesa' },
  { id: 'burger', label: 'Hambúrguer' },
  { id: 'mesa', label: 'A Mesa' },
  { id: 'pedido', label: 'Pedir' },
  { id: 'local', label: 'Onde' },
]

export const hero = {
  eyebrow: 'Public House · Paraguaçu Paulista',
  lines: ['A MESA É GRANDE.', 'A RESENHA', 'É MAIOR.'],
  lead:
    'Japonês, hambúrguer artesanal, steak house e porção de boteco no mesmo endereço. Chegue com a turma: aqui todo mundo encontra o seu prato.',
}

export const marquee = [
  'Japonês',
  'Hambúrguer artesanal',
  'Steak house',
  'Porções de boteco',
  'Massas e risotos',
  'Almoço',
  'Jantar',
  'Delivery',
]

export const experience = {
  kicker: '01 — A experiência',
  title: ['UM LUGAR', 'PARA SENTAR', 'E FICAR.'],
  paragraphs: [
    '“Resenha” é aquela conversa que começa no primeiro gole e só termina quando a mesa esvazia. O Resenha Public House foi feito para esse momento: uma casa de portas abertas, onde o cardápio é grande o suficiente para agradar quem pede sushi, quem não abre mão do burger e quem só quer uma porção para beliscar.',
    'Os pratos chegam em louça de pedra escura, sobre mesa de madeira, com apresentação caprichada e o clima de quem não quer cerimônia.',
  ],
  facts: [
    { value: '30+', label: 'hambúrgueres e sanduíches no cardápio' },
    { value: '100', label: 'peças na maior barca japonesa' },
    { value: '7/7', label: 'dias com almoço e jantar' },
    { value: '500g', label: 'steak house Angus, serve até 3 pessoas*' },
  ],
  footnote: '*Porção de 500g acompanha batata frita, torradas, vinagrete e molho (informação do cardápio).',
}

export type Universe = {
  id: string
  index: string
  title: string
  kicker: string
  text: string
  tags: string[]
  image?: string
  accent: string
  imagePos?: string
}

export const universes: Universe[] = [
  {
    id: 'japonesa',
    index: '01',
    title: 'JAPONESA',
    kicker: 'Salmão, crispy e fogo',
    text: 'Joy, hot, uramaki, temaki, poke, ceviche e tepan. Combinados e barcas de 50 e 100 peças para dividir.',
    tags: ['Uramaki Jéssica', 'Joy Resenha', 'Temaki empanado', 'Poke', 'Barcas'],
    image: 'sushi-caviar',
    accent: '#E52D3D',
  },
  {
    id: 'burger',
    index: '02',
    title: 'HAMBÚRGUER',
    kicker: 'Brioche, 200 g, queijo em dobro',
    text: 'Mais de trinta combinações entre hambúrgueres, sanduíches no pão francês e opções vegetarianas.',
    tags: ['Clássico', 'Texas', 'Burger Punk', 'Sweet Jalapeño', 'Vegetariano'],
    image: 'burger-pesto',
    accent: '#D6A34A',
  },
  {
    id: 'boteco',
    index: '03',
    title: 'BOTECO',
    kicker: 'Porção boa, mesa cheia',
    text: 'Dadinho, panceta, moela, tilápia crocante, fritas com cheddar e bacon. Comida de boteco com apresentação caprichada.',
    tags: ['Dadinho Resenha', 'Panceta', 'Tilápia crocante', 'Mista del mare'],
    image: 'boteco-fritas',
    accent: '#E52D3D',
  },
  {
    id: 'almoco',
    index: '04',
    title: 'ALMOÇO & PRATOS',
    kicker: 'Steak house, massas e risotos',
    text: 'Picanha e mignon Angus, parmegianas, carreteiro, bavette, risotos e, aos sábados, feijoada.',
    tags: ['Picanha Angus', 'Parmegiana', 'Risotos', 'Feijoada (sáb.)'],
    image: 'prato-carreteiro',
    accent: '#A7192C',
  },
  {
    id: 'bebidas',
    index: '05',
    title: 'BEBIDAS',
    kicker: 'Para brindar a resenha',
    text: 'Sucos naturais, refrigerantes, água com e sem gás e cerveja long neck gelada.',
    tags: ['Sucos naturais', 'Heineken long neck', 'Refrigerantes', 'Água com gás'],
    accent: '#A7192C',
  },
]

export const japanese = {
  kicker: '03 — Experiência japonesa',
  title: ['CADA PEÇA,', 'UM CAPRICHO.'],
  steps: [
    {
      title: 'Salmão em primeiro plano',
      text: 'Sashimi, niguiri, joy, hot e uramaki. Salmão cru, grelhado ou maçaricado, com cream cheese, crispy de batata-doce, redução de maracujá ou geleia de pimenta.',
    },
    {
      title: 'Peças que ninguém esquece',
      text: 'Joy Resenha, Uramaki Jéssica, Temaki Resenha empanado e o Hot Filadélfia. Receitas autorais da casa, com a assinatura do Resenha no nome.',
    },
    {
      title: 'Da entrada à barca',
      text: 'Ceviche, carpaccio, harumaki e tepan para começar. Pokes e yakisoba para quem quer prato único. Barcas de 50 e 100 peças para a mesa inteira.',
    },
  ],
  specials: [
    { day: 'Segunda', name: 'Segunda do Skin', text: 'Combinados e barcas promocionais com salmão skin.' },
    { day: 'Terça', name: 'Terça do Poke', text: 'Pokes de salmão em condição especial.' },
  ],
  specialsNote: 'Promoções recorrentes do cardápio do aiqfome. Confirme valores no momento do pedido.',
  menuWords: ['URAMAKI', 'HOT', 'JOY', 'TEMAKI', 'POKE', 'SASHIMI', 'TEPAN', 'CEVICHE'],
}

export const burger = {
  kicker: '04 — Hamburgueria artesanal',
  title: ['MONTADO', 'EM CAMADAS.'],
  lead: 'Pão brioche, hambúrguer de 200 g e queijo em dobro formam a base. O resto é com você: bacon, cream cheese, geleia de pimenta, cheddar cremoso, gorgonzola, shimeji, pesto.',
  layers: [
    { name: 'Pão brioche', note: 'Macio e levemente tostado' },
    { name: 'Molho da casa', note: 'Barbecue, cream cheese, pesto, geleia de pimenta' },
    { name: 'Salada fresca', note: 'Alface, tomate e cebola roxa' },
    { name: 'Bacon crocante', note: 'Presente em vários burgers do cardápio' },
    { name: 'Queijo em dobro', note: 'Derretido sobre o hambúrguer' },
    { name: 'Hambúrguer 200 g', note: 'O coração do lanche' },
    { name: 'Pão brioche', note: 'Base firme, sem desmontar' },
  ],
  signature: [
    'Clássico',
    'Texas',
    'Cream Burger',
    'Burger Cheddar',
    'Burger Punk',
    'Burger Insano',
    'Burger Provoleta',
    'Sweet Jalapeño',
    'Shimeji Burguer',
    'Pesto Burguer',
    'Big Burguer Cheddar',
    'Vegetariano',
  ],
}

export const table = {
  kicker: '05 — A mesa Resenha',
  title: ['TUDO QUE', 'CHEGA NA MESA.'],
  lead: 'O Resenha cuida do que vai ao prato e de como chega até você: pedra escura, madeira, luz quente. Registros do próprio cardápio do restaurante.',
  /** Quando houver fotos do ambiente (cedidas pelo restaurante), adicione aqui e a galeria as exibe. */
  ambiente: [] as string[],
  instagramCta: 'Marque @resenhapublichouse nas suas fotos e apareça nos stories.',
}

export const reviews = {
  kicker: '06 — Reputação',
  title: ['QUEM PEDE,', 'APROVA.'],
  note: 'A nota abaixo é da plataforma aiqfome e se refere a pedidos de delivery e retirada. Cada plataforma tem sua própria avaliação, por isso não somamos nem fazemos média entre elas.',
  attention:
    'Ponto de atenção: o tempo estimado de entrega no aiqfome é de 60 a 90 minutos. Para pedidos mais rápidos, peça fora do horário de pico.',
}

export const order = {
  kicker: '07 — Delivery e pedidos',
  title: ['FOME DE', 'RESENHA?'],
  lead: 'Peça pelo WhatsApp, direto com o restaurante, ou pelo aiqfome, com pagamento no app e acompanhamento do pedido.',
  cta: 'FAZER MEU PEDIDO',
}

export const where = {
  kicker: '08 — Onde estamos',
  title: ['VENHA', 'FAZER PARTE.'],
  lead: `${restaurant.address.street} · ${restaurant.address.district}, ${restaurant.address.city} – ${restaurant.address.state}`,
}
