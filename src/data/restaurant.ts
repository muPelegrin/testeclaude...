/**
 * Dados CONFIRMADOS do Resenha Public House.
 * Fonte: página pública do restaurante no aiqfome (consulta em dez/2026) e dados fornecidos pelo cliente.
 * Qualquer campo `null` ou lista vazia significa "ainda não confirmado": a interface omite o bloco.
 */
export const restaurant = {
  name: 'Resenha Public House',
  handle: '@resenhapublichouse',
  city: 'Paraguaçu Paulista',
  state: 'SP',
  address: {
    street: 'Avenida Paraguaçu, 397',
    district: 'Centro',
    city: 'Paraguaçu Paulista',
    state: 'SP',
    zip: '19700-049',
  },
  phoneDisplay: '(18) 99673-8793',
  phoneRaw: '5518996738793',
  instagram: 'https://www.instagram.com/resenhapublichouse/',
  aiqfome: 'https://aiqfome.com/SP/paraguacu-paulista/resenha-public-house',
  whatsapp: 'https://wa.me/5518996738793',
  /** Mensagem pré-preenchida (melhora a conversão no WhatsApp). */
  whatsappOrder:
    'https://wa.me/5518996738793?text=' +
    encodeURIComponent('Olá, Resenha! Vim pelo site e quero fazer um pedido.'),
  maps: {
    embed:
      'https://www.google.com/maps?q=' +
      encodeURIComponent('Avenida Paraguaçu, 397, Centro, Paraguaçu Paulista - SP') +
      '&z=17&output=embed',
    route:
      'https://www.google.com/maps/dir/?api=1&destination=' +
      encodeURIComponent('Resenha Public House, Avenida Paraguaçu, 397, Paraguaçu Paulista - SP'),
  },
  /** Horários exibidos na plataforma aiqfome (delivery/balcão). */
  hours: [
    { day: 'Segunda', short: 'Seg', lunch: '11:00 – 14:30', dinner: '18:00 – 23:30' },
    { day: 'Terça', short: 'Ter', lunch: '11:00 – 14:30', dinner: '18:00 – 23:30' },
    { day: 'Quarta', short: 'Qua', lunch: '11:00 – 14:30', dinner: '18:00 – 23:30' },
    { day: 'Quinta', short: 'Qui', lunch: '11:00 – 14:30', dinner: '18:00 – 23:30' },
    { day: 'Sexta', short: 'Sex', lunch: '11:00 – 14:30', dinner: '18:00 – 00:00' },
    { day: 'Sábado', short: 'Sáb', lunch: '11:00 – 15:00', dinner: '18:00 – 00:00' },
    { day: 'Domingo', short: 'Dom', lunch: '11:00 – 15:00', dinner: '18:00 – 23:30' },
  ],
  hoursSource: 'Horários informados no aiqfome. Confirme pelo WhatsApp em datas especiais.',
} as const

/** Avaliações. Cada plataforma é exibida separadamente: nunca há média combinada. */
export const ratings = {
  aiqfome: {
    platform: 'aiqfome',
    score: 4.6,
    count: 531,
    url: restaurant.aiqfome,
    breakdown: [
      { label: 'Qualidade da comida', value: 4.5 },
      { label: 'Entrega', value: 4.6 },
      { label: 'Pedido correto', value: 4.7 },
    ],
    checkedAt: 'dez/2026',
  },
  /** Depoimentos reais: preencha SOMENTE com texto copiado de fonte pública verificável. */
  testimonials: [] as { text: string; author: string; platform: string; url: string }[],
}

export const delivery = {
  estimate: '60–90 min',
  note: 'Tempo estimado no aiqfome. Em horários de pico pode variar.',
  channels: ['WhatsApp', 'aiqfome', 'Balcão'],
}
