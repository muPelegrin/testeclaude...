const modules = import.meta.glob('../assets/img/*.webp', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>

const map: Record<string, string> = {}
for (const [path, url] of Object.entries(modules)) {
  const name = path.split('/').pop()!.replace('.webp', '')
  map[name] = url
}

/** Retorna a URL otimizada (WebP) de uma foto real do restaurante pelo nome do arquivo. */
export function img(name: string): string {
  const url = map[name]
  if (!url && import.meta.env.DEV) console.warn(`[img] imagem não encontrada: ${name}`)
  return url ?? ''
}

/** Texto alternativo curto das fotos (acessibilidade). */
export const alt: Record<string, string> = {
  'cover-costela': 'Sanduíche de costela com queijo derretido servido em louça de pedra escura',
  'sushi-hossomaki': 'Hossomaki de salmão em prato de pedra',
  'sushi-caviar': 'Hossomaki de salmão com caviar, pegado com hashi',
  'sushi-temaki': 'Temaki Resenha empanado em prato escuro',
  'sushi-poke': 'Poke de salmão grelhado com frutas e crispy',
  'sushi-ceviche': 'Ceviche de salmão servido em taça',
  'sushi-carpaccio': 'Carpaccio Resenha de salmão em travessa de pedra',
  'sushi-harumaki': 'Harumaki de queijo em tigela de pedra',
  'sushi-tepan': 'Tepan de filé mignon cremoso na chapa',
  'sushi-yakisoba': 'Yakisoba misto em tigela de pedra',
  'burger-pesto': 'Pesto Burguer com ovo, tomate seco e pesto da casa',
  'burger-big-cheddar': 'Big Burguer Cheddar servido sobre cheddar cremoso',
  'burger-cream': 'Cream Burger com bacon e cream cheese',
  'burger-insano': 'Burger Insano com dois hambúrgueres e barbecue',
  'burger-cheddar': 'Burger Cheddar com bacon e cebola caramelizada',
  'burger-punk': 'Burger Punk com barbecue e bacon',
  'burger-sweet': 'Sweet Jalapeño com bacon crocante e mel',
  'burger-shimeji': 'Shimeji Burguer com gorgonzola',
  'burger-resenha': 'Burguer Resenha com bacon, frango e catupiry',
  'burger-texas': 'Texas Burger com rúcula e geleia de pimenta',
  'burger-turbo': 'Turbo Resenha no pão francês',
  'burger-panceta': 'Sanduíche de panceta com provolone',
  'burger-fish': 'Fish Resenha com peixe empanado',
  'boteco-panceta': 'Panceta Resenha crocante com geleia de goiabada picante',
  'boteco-pasteis': 'Trio de pastéis de salmão, carne e queijo',
  'boteco-fritas': 'Fritas com cheddar e bacon',
  'boteco-frango-melk': 'Frango melk com molho de mel e pimenta',
  'boteco-tilapia': 'Tilápia crocante com maionese de alho',
  'boteco-iscas-mignon': 'Iscas de mignon empanadas com molho de gorgonzola',
  'boteco-moda-da-casa': 'Porção À moda da casa com mignon e provolone',
  'boteco-dadinho': 'Dadinho Resenha de tapioca com geleia de pimenta',
  'boteco-picanha': 'Porção de picanha Angus grelhada',
  'boteco-iscas-frango': 'Iscas de frango na chapa',
  'prato-carreteiro': 'Brasileirinho carreteiro com contra filé Angus',
  'prato-picanha': 'Picanha carreteiro com mandioca frita',
  'prato-parmegiana': 'Parmegiana de mignon com batata frita',
  'prato-tilapia': 'Tilápia grelhada com batata rústica',
  'prato-belle': 'Peixe à belle meunière',
  'prato-bavette': 'Bavette ao sugo com parmegiana de mignon',
  'prato-penne': 'Penne com brócolis e bacon',
  'prato-risoto-camarao': 'Risoto de camarão com palmito',
  'prato-risoto-costela': 'Risoto de costela desfiada',
}
export const altOf = (name: string) => alt[name] ?? ''
