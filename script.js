// ============================================================================
// CONFIGURAÇÃO DO RESTAURANTE (EDITE AQUI)
// ============================================================================
// Número do WhatsApp com DDI + DDD (somente números, sem espaços ou símbolos)
// Exemplo Brasil: '5538999999999' | Exemplo EUA: '13863380176'
const WHATSAPP_DELIVERY = '13863380176';

// Taxa de entrega fixa (ex.: 5.00) ou null para exibir "Taxa de entrega a confirmar"
const TAXA_ENTREGA = null;

// Link CSV publicado do Google Sheets para gerenciar o cardápio sem mexer no código.
// (Arquivo > Compartilhar > Publicar na Web > Formato CSV)
// Deixe '' para usar o cardápio padrão embutido abaixo.
const GOOGLE_SHEET_CSV_URL = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vT9g_2PzgkG6OLLUrR1bpQTbNxP5rr6MbxX281c9Uuu-j7go6XREQMnJtQcCo5R-rDR6vQMXIeam5Zp/pub?gid=722606441&single=true&output=csv';
// ============================================================================

const CART_STORAGE_KEY = 'sushi_delivery_cart_v1';

const EXTRAS_BY_CATEGORY = {
  sushi: [
    { name: 'Cream cheese extra', price: 3 },
    { name: 'Geléia de pimenta suave', price: 2 },
    { name: 'Molho tarê extra', price: 2 },
    { name: 'Shoyu extra', price: 0 },
    { name: 'Hashi (palitinho)', price: 0 }
  ],
  porcoes: [
    { name: 'Cheddar extra', price: 4 },
    { name: 'Molho especial da casa', price: 2 }
  ],
  none: []
};

const DEFAULT_MENU_SECTIONS = [
  {
    id: 'especiais-quentes',
    navLabel: 'Especiais',
    title: 'ESPECIAIS & QUENTES',
    subtitle: null,
    items: [
      {
        name: 'BIG HOT SALMÃO',
        portion: '(cru ou maçaricado)',
        desc: 'Alga, shari, salmão, cream cheese, cebolinha, tarê e camarão empanado',
        price: '$25',
        image: './images/dishes/p2_01.webp',
        options: [
          { label: 'Cru', priceDelta: 0 },
          { label: 'Maçaricado', priceDelta: 0 }
        ]
      },
      {
        name: 'HAMBURGUER DE SUSHI',
        portion: null,
        desc: 'Alga, shari, salmão, cream cheese, gergelim, cebolinha e crispy de alho poró',
        price: '$20',
        image: 'images/dishes/p2_02.webp'
      },
      {
        name: 'HOT HOLL SALMÃO PHILADÉLFIA',
        portion: '(8 peças)',
        desc: 'Alga, shari, salmão, cream cheese, cebolinha e tarê',
        price: '$12',
        image: 'images/dishes/p2_03.webp'
      },
      {
        name: 'CAMARÃO INTERNACIONAL',
        portion: '(6 peças)',
        desc: 'Requeijão cremoso, camarão e tempero da casa',
        price: '$25',
        image: 'images/dishes/p2_04.webp'
      },
      {
        name: 'BOLINHOS DE SUSHI CROCANTES',
        portion: '(6 un)',
        desc: 'Salmão em cubos, cream cheese, shari e cebolinha',
        price: '$22',
        image: 'images/dishes/p2_05.webp'
      },
      {
        name: 'HARU HOT SALMÃO PHILADELPHIA',
        portion: '(10 peças)',
        desc: 'Alga de arroz, shari, salmão, cebolinha e cream cheese',
        price: '$18',
        image: 'images/dishes/haru-hot-salmao.webp'
      },
      {
        name: 'EBI FURAI',
        portion: '(4 peças)',
        desc: 'Camarão empanado, salmão e cream cheese',
        price: '$16',
        image: 'images/dishes/ebi-joy.webp'
      },
      {
        name: 'HOT SALMÃO ESPECIAL COM CAMARÃO EMPANADO',
        portion: '(10 peças)',
        desc: 'Salmão, cream cheese, cebolinha, shari, alga marinha, camarão empanado e geléia de pimenta suave',
        price: '$20',
        image: 'images/dishes/hot-camarao.webp'
      },
      {
        name: 'HOT CAMARÃO',
        portion: '(8 peças)',
        desc: 'Camarão, shari, alga marinha, cream cheese e cebolinha',
        price: '$12',
        image: 'images/dishes/hot-camarao-novo.webp'
      }
    ]
  },
  {
    id: 'pasteis',
    navLabel: 'Pastéis',
    title: 'PASTÉIS',
    subtitle: null,
    items: [
      {
        name: 'PASTEL CAMARÃO',
        portion: '(4 un)',
        desc: 'Camarão, cream cheese, cebolinha e tempero do cheff',
        price: '$20',
        image: 'images/dishes/p2_06.webp'
      },
      {
        name: 'PASTEL SALMÃO CREMOSO',
        portion: '(4 un)',
        desc: 'Salmão, cream cheese, cebolinha e tempero do cheff',
        price: '$20',
        image: 'images/dishes/p2_07.webp'
      }
    ]
  },
  {
    id: 'pokes',
    navLabel: 'Pokes',
    title: 'POKES',
    subtitle: null,
    items: [
      {
        name: 'POKE SALMÃO EM CUBOS',
        portion: null,
        desc: 'Shari, edamame, salmão, cream cheese, morango, Sunomono, crispy de cebola, manga, cebola roxa, Doritos, tomate cereja, cebolinha, gergelim, molho da casa.',
        price: '$22',
        image: 'images/dishes/p3_01.webp'
      },
      {
        name: 'POKE CAMARÃO EMPANADO',
        portion: null,
        desc: 'Shari, edamame, camarão empanado, cream cheese, morango, Sunomono, crispy de cebola, manga, cebola roxa, Doritos, tomate cereja, cebolinha, gergelim, molho da casa.',
        price: '$22',
        image: 'images/dishes/p3_02.webp'
      }
    ]
  },
  {
    id: 'sunomono',
    navLabel: 'Sunomono',
    title: 'SUNOMONO',
    subtitle: null,
    items: [
      {
        name: 'SUNOMONO',
        portion: '(1 pessoa)',
        desc: 'Deliciosa salada agridoce à base de pepino japonês e gergelim',
        price: '$10',
        image: 'images/dishes/p3_03.webp'
      }
    ]
  },
  {
    id: 'sushi-no-copo',
    navLabel: 'Sushi no Copo',
    title: 'SUSHI NO COPO',
    subtitle: null,
    items: [
      {
        name: 'SALMÃO EM CUBOS',
        portion: null,
        desc: 'Shari, salmão em cubos, cream cheese, cebolinha, gergelim e molho da casa',
        price: '$20',
        image: 'images/dishes/p3_04.webp'
      },
      {
        name: 'CAMARÃO EMPANADO',
        portion: null,
        desc: 'Shari, camarão empanado, cream cheese, cebolinha, gergelim e molho da casa',
        price: '$20',
        image: 'images/dishes/p3_05.webp'
      }
    ]
  },
  {
    id: 'yakisobas',
    navLabel: 'Yakisobas',
    title: 'YAKISOBAS',
    subtitle: null,
    items: [
      {
        name: 'CARNE BOVINA',
        portion: null,
        desc: 'Carne bovina, massa para yakissoba, legumes e molho da casa',
        price: '$25',
        image: 'images/dishes/p4_01.webp'
      },
      {
        name: 'CARNE SUÍNA',
        portion: null,
        desc: 'Carne suína, massa para yakissoba, legumes e molho da casa especial',
        price: '$25',
        image: 'images/dishes/p4_02.webp'
      },
      {
        name: 'YAKISSOBA DE FRANGO',
        portion: null,
        desc: 'Frango, legumes, massa para yakisoba e molho especial da casa',
        price: '$25',
        image: './images/dishes/yakissoba-frango.webp'
      },
      {
        name: 'VEGETARIANA',
        portion: null,
        desc: 'Mix de legumes, massa para yakissoba e molho da casa especial',
        price: '$20',
        image: 'images/dishes/p4_03.webp'
      },
      {
        name: 'CAMARÃO',
        portion: null,
        desc: 'Camarão, Mix de legumes, massa para yakissoba e molho da casa especial',
        price: '$25',
        image: 'images/dishes/p4_04.webp'
      }
    ]
  },
  {
    id: 'uramakis',
    navLabel: 'Uramakis',
    title: 'URAMAKIS',
    subtitle: '(8 peças)',
    items: [
      {
        name: 'URAMAKI SALMÃO PHILADÉLFIA',
        portion: null,
        desc: null,
        price: '$12',
        image: 'images/dishes/p4_05.webp'
      },
      {
        name: 'URAMAKI SKIN PHILADÉLFIA',
        portion: null,
        desc: null,
        price: '$10',
        image: 'images/dishes/p4_06.webp'
      },
      {
        name: 'URAMAKI SALMÃO ESPECIAL GORGONZOLA MAÇARICADO',
        portion: null,
        desc: null,
        price: '$16',
        image: 'images/dishes/p4_07.webp'
      },
      {
        name: 'URAMAKI ESPECIAL CAMARÃO EMPANADO E LÂMINAS DE SALMÃO MAÇARICADO',
        portion: null,
        desc: null,
        price: '$16',
        image: 'images/dishes/p4_08.webp'
      },
      {
        name: 'URAMAKI SALMÃO ESPECIAL COM GELÉIA DE MANGA E MEL E CRISPY DE BATATA DOCE',
        portion: null,
        desc: null,
        price: '$16',
        image: 'images/dishes/p4_09.webp'
      },
      {
        name: 'URAMAKI ESPECIAL SALMÃO MAÇARICADO COM GELÉIA DE PIMENTA SUAVE E CRISPY DE ALHO PORÓ',
        portion: null,
        desc: null,
        price: '$16',
        image: 'images/dishes/p4_10.webp'
      }
    ]
  },
  {
    id: 'niguiris',
    navLabel: 'Niguiris',
    title: 'NIGUIRIS',
    subtitle: '(4 peças)',
    items: [
      {
        name: 'NIGUIRI SALMÃO',
        portion: null,
        desc: null,
        price: '$10',
        image: 'images/dishes/p5_01.webp'
      },
      {
        name: 'NIGUIRI SALMÃO MAÇARICADO COM GELÉIA DE PIMENTA SUAVE',
        portion: null,
        desc: null,
        price: '$10',
        image: 'images/dishes/p5_02.webp'
      },
      {
        name: 'NIGUIRI SALMÃO MAÇARICADO COM TARÊ',
        portion: null,
        desc: null,
        price: '$10',
        image: 'images/dishes/p5_niguiri3.webp'
      }
    ]
  },
  {
    id: 'joys',
    navLabel: 'Joys',
    title: 'JOYS',
    subtitle: '(4 peças)',
    items: [
      {
        name: 'JOY SALMÃO',
        portion: null,
        desc: null,
        price: '$12',
        image: 'images/dishes/p5_03.webp'
      },
      {
        name: 'JOY SALMÃO MAÇARICADO',
        portion: null,
        desc: null,
        price: '$12',
        image: 'images/dishes/p5_04.webp'
      },
      {
        name: 'JOY SALMÃO MAÇARICADO COM GELÉIA DE MARACUJÁ',
        portion: null,
        desc: null,
        price: '$12',
        image: 'images/dishes/p5_05.webp'
      },
      {
        name: 'JOY SALMÃO MAÇARICADO COM GORGONZOLA',
        portion: null,
        desc: null,
        price: '$12',
        image: 'images/dishes/p5_06.webp'
      },
      {
        name: 'JOY SALMÃO MAÇARICADO COM TARÊ',
        portion: null,
        desc: null,
        price: '$12',
        image: 'images/dishes/p5_07.webp'
      },
      {
        name: 'JOY DE SALMÃO COM TARTAR DE SALMÃO',
        portion: null,
        desc: null,
        price: '$13',
        image: './images/dishes/joy-salmao-tartar.webp'
      }
    ]
  },
  {
    id: 'hossomakis',
    navLabel: 'Hossomakis',
    title: 'HOSSOMAKIS',
    subtitle: '(8 peças)',
    items: [
      {
        name: 'HOSSOMAKI SALMÃO PHILADÉLFIA',
        portion: null,
        desc: null,
        price: '$10',
        image: 'images/dishes/p6_01.webp'
      },
      {
        name: 'HOSSOMAKI KANI PHILADÉLFIA',
        portion: null,
        desc: null,
        price: '$8',
        image: 'images/dishes/p6_02.webp'
      },
      {
        name: 'HOSSOMAKI PEPINO PHILADÉLFIA',
        portion: null,
        desc: null,
        price: '$8',
        image: 'images/dishes/p6_03.webp'
      }
    ]
  },
  {
    id: 'futomaki',
    navLabel: 'Futomaki',
    title: 'FUTOMAKI',
    subtitle: '(10 peças)',
    items: [
      {
        name: 'FUTOMAKI',
        portion: '(10 peças)',
        desc: 'Alga, salmão, kani, pepino, shari, cream cheese',
        price: '$12',
        image: 'images/dishes/p6_04.webp'
      }
    ]
  },
  {
    id: 'gunkans',
    navLabel: 'Gunkans',
    title: 'GUNKANS',
    subtitle: '(8 peças)',
    items: [
      {
        name: 'GUNKAN CAMARÃO EMPANADO',
        portion: null,
        desc: 'Shari, cream cheese, couve em folhas, camarão empanado',
        price: '$15',
        image: 'images/dishes/p6_05.webp'
      },
      {
        name: 'GUNKAN TARTAR DE SALMÃO',
        portion: null,
        desc: 'Shari, tartar de salmão, couve em folhas',
        price: '$12',
        image: 'images/dishes/p6_06.webp'
      }
    ]
  },
  {
    id: 'sashimis',
    navLabel: 'Sashimis',
    title: 'SASHIMIS',
    subtitle: '(6 peças)',
    items: [
      {
        name: 'SASHIMI SALMÃO',
        portion: null,
        desc: null,
        price: '$14',
        image: 'images/dishes/p7_01.webp'
      },
      {
        name: 'SASHIMI SALMÃO MAÇARICADO COM GORGONZOLA',
        portion: null,
        desc: null,
        price: '$16',
        image: 'images/dishes/p7_02.webp'
      },
      {
        name: 'SASHIMI PEIXE BRANCO MAÇARICADO AO MOLHO DO CHEFE',
        portion: null,
        desc: null,
        price: '$14',
        image: 'images/dishes/p7_03.webp'
      }
    ]
  },
  {
    id: 'ceviches',
    navLabel: 'Ceviches',
    title: 'CEVICHES',
    subtitle: null,
    items: [
      {
        name: 'CEVICHE SALMÃO',
        portion: null,
        desc: 'Salmão em cubos, molho da casa, cebola roxa, pimentões, coentro e cebolinha',
        price: '$18',
        image: 'images/dishes/p7_04.webp'
      },
      {
        name: 'CEVICHE PEIXE BRANCO',
        portion: null,
        desc: 'Peixe branco em cubos, molho do chefe, cebola roxa, pimentões, coentro e cebolinha',
        price: '$17',
        image: 'images/dishes/p7_05.webp'
      }
    ]
  },
  {
    id: 'temakis',
    navLabel: 'Temakis',
    title: 'TEMAKIS',
    subtitle: null,
    items: [
      {
        name: 'TEMAKI SALMÃO',
        portion: null,
        desc: 'Shari, salmão em cubos, alga, cebolinha e gergelim',
        price: '$20',
        image: 'images/dishes/p8_01.webp'
      },
      {
        name: 'TEMAKI SALMÃO PHILADÉLFIA',
        portion: null,
        desc: 'Salmão em cubos, cream cheese, shari, alga, cebolinha e gergelim',
        price: '$18',
        image: 'images/dishes/p8_02.webp'
      },
      {
        name: 'HOT TEMAKI SALMÃO',
        portion: null,
        desc: 'Salmão em cubos, cebolinha, cream cheese, shari, alga e gergelim',
        price: '$20',
        image: 'images/dishes/p8_03.webp'
      },
      {
        name: 'HOT TEMAKI CAMARÃO',
        portion: null,
        desc: 'Camarão, cebolinha, cream cheese, shari, alga, gergelim e tempero do chefe',
        price: '$20',
        image: 'images/dishes/hot-temaki-camarao.webp'
      }
    ]
  },
  {
    id: 'carpaccios',
    navLabel: 'Carpaccios',
    title: 'CARPACCIOS',
    subtitle: '(12 lâminas)',
    items: [
      {
        name: 'CARPACCIO SALMÃO',
        portion: null,
        desc: 'Lâminas de salmão, alcaparras, molho do chefe, cebola roxa e cebolinha',
        price: '$28',
        image: 'images/dishes/p8_05.webp'
      },
      {
        name: 'CARPACCIO PEIXE BRANCO',
        portion: null,
        desc: 'Lâminas de peixe branco, alcaparras, molho do chefe, cebola roxa e cebolinha',
        price: '$25',
        image: 'images/dishes/p8_06.webp'
      }
    ]
  },
  {
    id: 'porcoes',
    navLabel: 'Porções',
    title: 'PORÇÕES',
    subtitle: null,
    items: [
      {
        name: 'ISCA DE TILÁPIA',
        portion: '500g',
        desc: null,
        price: '$24',
        image: 'images/dishes/p9_01.webp'
      },
      {
        name: 'ISCA DE CARNE',
        portion: '500g',
        desc: null,
        price: '$20',
        image: 'images/dishes/p9_02.webp'
      },
      {
        name: 'ISCA DE FRANGO EMPANADO',
        portion: '500g',
        desc: null,
        price: '$22',
        image: 'images/dishes/p9_frango.webp'
      },
      {
        name: 'CAMARÃO EMPANADO',
        portion: '450g',
        desc: null,
        price: '$26',
        image: 'images/dishes/p9_03.webp'
      },
      {
        name: 'ISCA DE CARNE C/ BATATA FRITA',
        portion: '750g',
        desc: null,
        price: '$30',
        image: 'images/dishes/p9_04.webp'
      },
      {
        name: 'ISCA DE FRANGO C/ BATATA FRITA',
        portion: '750g',
        desc: null,
        price: '$30',
        image: 'images/dishes/p9_05.webp'
      },
      {
        name: 'PORÇÃO DE BATATA FRITA',
        portion: '450g',
        desc: null,
        price: '$15',
        image: 'images/dishes/p9_06.webp'
      },
      {
        name: 'PORÇÃO DE BATATA FRITA C/ CHEDDAR',
        portion: '450g',
        desc: null,
        price: '$18',
        image: 'images/dishes/p9_07.webp'
      }
    ]
  },
  {
    id: 'combos',
    navLabel: 'Combos',
    title: 'COMBOS HOT PHILADÉLFIA',
    subtitle: null,
    items: [
      {
        name: 'COMBO HOT SALMÃO',
        portion: '(16 peças)',
        desc: null,
        price: '$20',
        image: 'images/dishes/p10_01.webp'
      },
      {
        name: 'COMBO HOT HOLL SALMÃO',
        portion: '(24 peças)',
        desc: null,
        price: '$27',
        image: 'images/dishes/p10_01.webp'
      },
      {
        name: 'COMBO HOT HOLL SALMÃO',
        portion: '(32 peças)',
        desc: null,
        price: '$34',
        image: 'images/dishes/p10_01.webp'
      },
      {
        name: 'COMBO HOT CAMARÃO',
        portion: '(16 peças)',
        desc: null,
        price: '$20',
        image: 'images/dishes/hot-camarao-novo.webp'
      },
      {
        name: 'COMBO HOT CAMARÃO',
        portion: '(32 peças)',
        desc: null,
        price: '$34',
        image: 'images/dishes/hot-camarao-novo.webp'
      },
      {
        name: 'COMBO 50',
        portion: '(28 peças)',
        descList: [
          '8 Peças de Uramaki salmão Philadélfia',
          '8 Peças de hossomaki salmão Philadélfia',
          '8 Peças de hossomaki kani Philadélfia',
          '2 Niguiri salmão',
          '2 Joy maçaricado com geléia de maracujá'
        ],
        price: '$35',
        image: 'images/dishes/p10_02.webp'
      },
      {
        name: 'COMBO 51',
        portion: '(42 peças)',
        descList: [
          '8 Peças de Uramaki skin philadélfia',
          '8 Peças de Uramaki salmão philadélfia',
          '8 Peças de hot roll salmão',
          '8 Peças Hossomaki pepino',
          '2 Joy salmão maçaricado c/ gorgonzola',
          '2 Niguiri salmão',
          '2 Niguiri salmão maçaricado c/ geléia de pimenta suave',
          '2 Gunkan tartar de salmão',
          '2 Gunkan camarão empanado'
        ],
        price: '$55',
        image: 'images/dishes/p10_03.webp'
      },
      {
        name: 'COMBO 52',
        portion: '(70 peças)',
        descList: [
          '8 Peças de Uramaki especial salmão c/ geléia de manga e mel',
          '8 Peças de Uramaki skin',
          '8 Peças hot roll salmão',
          '8 Peças de hossomaki pepino philadélfia',
          '8 Peças de Uramaki salmão philadélfia',
          '10 Peças de futomaki',
          '8 Hossomaki salmão',
          '2 Joy maçaricado c/ geléia de maracujá',
          '2 Joy salmão',
          '4 Niguiri salmão',
          '2 Gunkan tartar de salmão',
          '2 Gunkan camarão empanado'
        ],
        price: '$100',
        image: 'images/dishes/p11_01.webp'
      },
      {
        name: 'COMBO 53',
        portion: '(86 peças)',
        descList: [
          '6 Peças de sashimi salmão',
          '6 Peças de sashimi salmão maçaricado c/ gorgonzola',
          '8 Uramaki salmão especial c/ geléia de pimenta chilli suave',
          '8 Uramaki salmão especial gorgonzola maçaricado',
          '8 Hossomaki kani philadélfia',
          '16 Peças de hot roll salmão',
          '8 Hossomaki pepino philadélfia',
          '10 Peças de futomaki',
          '4 Joy salmão maçaricado c/ geléia de maracujá',
          '4 Niguiri salmão',
          '4 Gunkan tartar de salmão',
          '4 Gunkan camarão empanado'
        ],
        price: '$149',
        image: 'images/dishes/p11_02.webp'
      }
    ]
  },
  {
    id: 'bebidas-encomendas',
    navLabel: 'Bebidas & Encomendas',
    title: 'BEBIDAS & ENCOMENDAS',
    subtitle: null,
    items: [
      {
        name: 'REFRIGERANTE LATA',
        portion: null,
        desc: null,
        price: '$3',
        image: './images/dishes/refrigerante-lata.webp',
        extrasGroup: 'none',
        options: [
          { label: 'Coca-Cola', priceDelta: 0 },
          { label: 'Coca-Cola Zero', priceDelta: 0 },
          { label: 'Sprite', priceDelta: 0 },
          { label: 'Pepsi', priceDelta: 0 }
        ]
      },
      {
        name: 'RISOTO INTERNACIONAL',
        portion: '(Serve de 4 a 5 pessoas)',
        desc: null,
        note: 'Somente por encomenda, mínimo de um dia de antecedência',
        price: '$100',
        image: './images/dishes/risoto-internacional.webp',
        extrasGroup: 'none'
      }
    ]
  }
];

let MENU_SECTIONS = DEFAULT_MENU_SECTIONS;

function parseCsvRows(text) {
  const rows = [];
  let row = [];
  let field = '';
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    const next = text[i + 1];
    if (inQuotes) {
      if (ch === '"' && next === '"') {
        field += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        field += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      row.push(field.trim());
      field = '';
    } else if (ch === '\r' && next === '\n') {
      row.push(field.trim());
      rows.push(row);
      row = [];
      field = '';
      i++;
    } else if (ch === '\n' || ch === '\r') {
      row.push(field.trim());
      rows.push(row);
      row = [];
      field = '';
    } else {
      field += ch;
    }
  }
  if (field.length > 0 || row.length > 0) {
    row.push(field.trim());
    rows.push(row);
  }
  return rows;
}

function normalizePriceLabel(raw) {
  const clean = String(raw || '').trim();
  if (!clean) return '$0';
  if (clean.startsWith('$')) return clean;
  const num = parseFloat(clean.replace(/[^\d.,]/g, '').replace(',', '.'));
  if (Number.isNaN(num)) return clean;
  return Number.isInteger(num) ? `$${num}` : `$${num.toFixed(2).replace('.', ',')}`;
}

async function loadMenuFromGoogleSheet() {
  if (!GOOGLE_SHEET_CSV_URL) return;
  try {
    const res = await fetch(GOOGLE_SHEET_CSV_URL, { cache: 'no-store' });
    if (!res.ok) return;
    const csvText = await res.text();
    const rows = parseCsvRows(csvText);
    if (rows.length < 2) return;

    const headers = rows[0].map((h) => h.toLowerCase().trim());
    const idx = (name) => headers.indexOf(name);

    const sectionsMap = new Map();
    for (let r = 1; r < rows.length; r++) {
      const cols = rows[r];
      if (!cols || cols.every((c) => !c)) continue;
      const get = (colName) => {
        const i = idx(colName);
        return i >= 0 && cols[i] !== undefined ? cols[i].trim() : '';
      };

      const disponivel = get('disponivel').toUpperCase();
      if (disponivel === 'NAO' || disponivel === 'NÃO' || disponivel === '0' || disponivel === 'FALSE') {
        continue;
      }

      const dishName = get('prato');
      if (!dishName) continue;

      const secId = get('categoria_id') || 'outros';
      const secTitle = get('categoria_nome') || secId.toUpperCase();
      const secNav = get('categoria_nav') || secTitle;
      const secSub = get('categoria_subtitulo') || null;

      if (!sectionsMap.has(secId)) {
        sectionsMap.set(secId, {
          id: secId,
          navLabel: secNav,
          title: secTitle,
          subtitle: secSub,
          items: []
        });
      }

      const rawDesc = get('descricao');
      const isList = rawDesc.includes('|');
      const rawOpts = get('opcoes');
      const options = rawOpts
        ? rawOpts.split('|').map((o) => ({ label: o.trim(), priceDelta: 0 })).filter((o) => o.label)
        : undefined;

      const extrasCol = get('adicionais').toLowerCase();
      const imgCol = get('imagem');
      const initials = dishName
        .split(/\s+/)
        .slice(0, 2)
        .map((w) => w[0] || '')
        .join('')
        .toUpperCase();

      sectionsMap.get(secId).items.push({
        name: dishName,
        portion: get('porcao') || null,
        desc: isList ? null : rawDesc || null,
        descList: isList ? rawDesc.split('|').map((s) => s.trim()).filter(Boolean) : undefined,
        note: get('observacao') || null,
        price: normalizePriceLabel(get('preco')),
        image: imgCol || null,
        monogram: imgCol ? undefined : initials || 'SD',
        extrasGroup: extrasCol === 'nenhum' ? 'none' : extrasCol === 'porcoes' ? 'porcoes' : undefined,
        options
      });
    }

    const parsed = Array.from(sectionsMap.values()).filter((s) => s.items.length > 0);
    if (parsed.length > 0) {
      MENU_SECTIONS = parsed;
    }
  } catch (err) {
    console.warn('Usando cardápio padrão (falha ao carregar Google Sheets):', err);
  }
}

function resolveRelPath(path) {
  if (!path) return '';
  const trimmed = String(path).trim();
  // Converte links de compartilhamento do Google Drive para imagem direta
  const driveMatch =
    trimmed.match(/drive\.google\.com\/file\/d\/([^/]+)/i) ||
    trimmed.match(/drive\.google\.com\/open\?id=([^&]+)/i);
  if (driveMatch && driveMatch[1]) {
    return `https://lh3.googleusercontent.com/d/${driveMatch[1]}`;
  }
  if (/^(https?:|data:)/i.test(trimmed)) {
    return trimmed;
  }
  return trimmed.startsWith('./') ? trimmed : `./${trimmed.replace(/^\/+/, '')}`;
}

function parsePriceValue(priceStr) {
  const num = parseFloat(String(priceStr || '0').replace(/[^\d.,]/g, '').replace(',', '.'));
  return Number.isNaN(num) ? 0 : num;
}

function formatMoney(value) {
  return `$${value.toFixed(2).replace('.', ',')}`;
}

function getExtrasForItem(item, sectionId) {
  if (item.extrasGroup === 'none') return EXTRAS_BY_CATEGORY.none;
  if (sectionId === 'porcoes') return EXTRAS_BY_CATEGORY.porcoes;
  if (sectionId === 'bebidas-encomendas') return EXTRAS_BY_CATEGORY.none;
  return EXTRAS_BY_CATEGORY.sushi;
}

function createDishCard(item, index, sectionId) {
  const sideClass = index % 2 === 0 ? 'dish-card--left' : 'dish-card--right';
  const card = document.createElement('article');
  card.className = `dish-card ${sideClass} reveal-card`;
  card.tabIndex = 0;
  card.setAttribute('role', 'button');
  card.setAttribute('aria-label', `Adicionar ${item.name} ao pedido`);
  card.dataset.searchText = [
    item.name,
    item.portion || '',
    item.desc || '',
    ...(item.descList || []),
    item.note || ''
  ]
    .join(' ')
    .toLowerCase();

  // Photo or clean monogram circle
  const photoWrap = document.createElement('div');
  if (item.image) {
    photoWrap.className = 'dish-photo-wrap';
    const img = document.createElement('img');
    img.className = 'dish-photo';
    img.src = resolveRelPath(item.image);
    img.alt = item.name;
    img.width = 108;
    img.height = 108;
    img.loading = 'lazy';
    img.decoding = 'async';
    photoWrap.appendChild(img);
  } else {
    photoWrap.className = 'dish-photo-wrap dish-photo-wrap--placeholder';
    photoWrap.setAttribute('aria-hidden', 'true');
    photoWrap.textContent = item.monogram || 'SD';
  }
  card.appendChild(photoWrap);

  // Body
  const body = document.createElement('div');
  body.className = 'dish-body';

  const title = document.createElement('h3');
  title.className = 'dish-title';
  title.textContent = item.name;
  body.appendChild(title);

  if (item.portion) {
    const portion = document.createElement('span');
    portion.className = 'dish-portion';
    portion.textContent = item.portion;
    body.appendChild(portion);
  }

  if (item.desc) {
    const desc = document.createElement('p');
    desc.className = 'dish-desc';
    desc.textContent = item.desc;
    body.appendChild(desc);
  }

  if (item.descList && item.descList.length > 0) {
    const desc = document.createElement('div');
    desc.className = 'dish-desc';
    const ul = document.createElement('ul');
    item.descList.forEach((line) => {
      const li = document.createElement('li');
      li.textContent = line;
      ul.appendChild(li);
    });
    desc.appendChild(ul);
    body.appendChild(desc);
  }

  if (item.note) {
    const note = document.createElement('span');
    note.className = 'dish-note';
    note.textContent = item.note;
    body.appendChild(note);
  }

  const addRow = document.createElement('div');
  addRow.className = 'dish-add-row';
  const addBtn = document.createElement('span');
  addBtn.className = 'dish-add-btn';
  addBtn.textContent = '+ Adicionar';
  addRow.appendChild(addBtn);
  body.appendChild(addRow);

  card.appendChild(body);

  // Price Badge
  const price = document.createElement('div');
  price.className = item.price.length >= 4 ? 'dish-price dish-price--lg' : 'dish-price';
  price.textContent = item.price;
  card.appendChild(price);

  const handleOpen = (e) => {
    e.stopPropagation();
    openItemModal(item, sectionId);
  };
  card.addEventListener('click', handleOpen);
  card.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openItemModal(item, sectionId);
    }
  });

  return card;
}

function renderMenu() {
  const navContainer = document.getElementById('categoryNav');
  const mainContainer = document.getElementById('menuContainer');

  MENU_SECTIONS.forEach((section, secIdx) => {
    // Nav pill
    const pill = document.createElement('a');
    pill.className = secIdx === 0 ? 'nav-pill is-active' : 'nav-pill';
    pill.href = `#${section.id}`;
    pill.textContent = section.navLabel;
    pill.dataset.sectionId = section.id;
    navContainer.appendChild(pill);

    // Section
    const secEl = document.createElement('section');
    secEl.className = 'menu-section';
    secEl.id = section.id;

    const header = document.createElement('header');
    header.className = 'section-header';

    const banner = document.createElement('div');
    banner.className = 'gold-banner gold-banner--section';
    const h2 = document.createElement('h2');
    h2.textContent = section.title;
    banner.appendChild(h2);
    header.appendChild(banner);

    if (section.subtitle) {
      const sub = document.createElement('p');
      sub.className = 'section-subtitle';
      sub.textContent = section.subtitle;
      header.appendChild(sub);
    }

    secEl.appendChild(header);

    const stack = document.createElement('div');
    stack.className = 'cards-stack';
    section.items.forEach((item, idx) => {
      stack.appendChild(createDishCard(item, idx, section.id));
    });

    secEl.appendChild(stack);
    mainContainer.appendChild(secEl);
  });
}

function setupScrollReveal() {
  const cards = document.querySelectorAll('.reveal-card');
  if (!('IntersectionObserver' in window)) {
    cards.forEach((c) => c.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.01,
      rootMargin: '80px 0px 80px 0px'
    }
  );

  cards.forEach((card) => observer.observe(card));
}

function setupActiveNavTracking() {
  const navContainer = document.getElementById('categoryNav');
  const sections = document.querySelectorAll('.menu-section');
  const navPills = document.querySelectorAll('.nav-pill');
  if (!('IntersectionObserver' in window) || !navContainer) return;

  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          navPills.forEach((p) => {
            const active = p.dataset.sectionId === id;
            p.classList.toggle('is-active', active);
            if (active) {
              const targetLeft =
                p.offsetLeft - navContainer.clientWidth / 2 + p.offsetWidth / 2;
              navContainer.scrollLeft = Math.max(0, targetLeft);
            }
          });
        }
      });
    },
    {
      rootMargin: '-25% 0px -65% 0px',
      threshold: 0
    }
  );

  sections.forEach((sec) => navObserver.observe(sec));
}

function setupSearch() {
  const input = document.getElementById('menuSearch');
  const emptyState = document.getElementById('emptySearch');

  input.addEventListener('input', () => {
    const q = input.value.trim().toLowerCase();
    const sections = document.querySelectorAll('.menu-section');
    let visibleCount = 0;

    sections.forEach((sec) => {
      const cards = sec.querySelectorAll('.dish-card');
      let sectionMatches = 0;

      cards.forEach((card) => {
        const match = !q || card.dataset.searchText.includes(q);
        card.style.display = match ? '' : 'none';
        if (match) {
          card.classList.add('is-visible');
          sectionMatches++;
          visibleCount++;
        }
      });

      sec.style.display = sectionMatches > 0 ? '' : 'none';
    });

    emptyState.classList.toggle('is-visible', visibleCount === 0);
  });
}

function setupBackToTop() {
  const btn = document.getElementById('backToTop');
  window.addEventListener(
    'scroll',
    () => {
      btn.classList.toggle('is-visible', window.scrollY > 420);
    },
    { passive: true }
  );

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ============================================================================
// CARRINHO, MODAL DE ITEM & CHECKOUT WHATSAPP
// ============================================================================
let cart = [];
let currentModalState = null;
let paymentMethod = 'Zelle';
let customerLocationUrl = '';
let toastTimer = null;

function loadCart() {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    cart = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(cart)) cart = [];
  } catch {
    cart = [];
  }
}

function saveCart() {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  } catch {
    // ignore storage quota errors
  }
}

function showToast(message = 'Adicionado ao pedido!') {
  const toast = document.getElementById('cartToast');
  toast.textContent = message;
  toast.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove('is-visible');
  }, 2100);
}

function updateCartBar() {
  const bar = document.getElementById('cartBar');
  const label = document.getElementById('cartBarLabel');
  const totalEl = document.getElementById('cartBarTotal');

  const totalQty = cart.reduce((sum, it) => sum + it.qty, 0);
  const subtotal = cart.reduce((sum, it) => sum + it.unitTotal * it.qty, 0);

  if (totalQty > 0) {
    bar.hidden = false;
    document.body.classList.add('has-cart');
    label.textContent = `Ver Carrinho (${totalQty} ${totalQty === 1 ? 'item' : 'itens'})`;
    totalEl.textContent = formatMoney(subtotal);
  } else {
    bar.hidden = true;
    document.body.classList.remove('has-cart');
  }
}

function openItemModal(item, sectionId) {
  const modal = document.getElementById('itemModal');
  const thumb = document.getElementById('itemModalThumb');
  const title = document.getElementById('itemModalTitle');
  const portion = document.getElementById('itemModalPortion');
  const unitPriceEl = document.getElementById('itemModalUnitPrice');
  const desc = document.getElementById('itemModalDesc');
  const optionsGroup = document.getElementById('itemOptionsGroup');
  const optionsList = document.getElementById('itemOptionsList');
  const extrasGroup = document.getElementById('itemExtrasGroup');
  const extrasList = document.getElementById('itemExtrasList');
  const obsInput = document.getElementById('itemObs');

  const basePrice = parsePriceValue(item.price);
  const availableExtras = getExtrasForItem(item, sectionId);

  currentModalState = {
    item,
    basePrice,
    selectedOption: item.options && item.options.length > 0 ? item.options[0] : null,
    selectedExtras: [],
    qty: 1
  };

  thumb.innerHTML = '';
  if (item.image) {
    const img = document.createElement('img');
    img.src = resolveRelPath(item.image);
    img.alt = item.name;
    thumb.appendChild(img);
  } else {
    thumb.textContent = item.monogram || 'SD';
  }

  title.textContent = item.name;
  portion.textContent = item.portion || '';
  portion.hidden = !item.portion;
  unitPriceEl.textContent = formatMoney(basePrice);
  desc.textContent = item.desc || (item.descList ? item.descList.join(' • ') : '');
  desc.hidden = !desc.textContent;
  obsInput.value = '';

  // Options
  optionsList.innerHTML = '';
  if (item.options && item.options.length > 0) {
    optionsGroup.hidden = false;
    item.options.forEach((opt, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = idx === 0 ? 'option-pill is-selected' : 'option-pill';
      btn.textContent = opt.priceDelta ? `${opt.label} (+${formatMoney(opt.priceDelta)})` : opt.label;
      btn.addEventListener('click', () => {
        currentModalState.selectedOption = opt;
        optionsList.querySelectorAll('.option-pill').forEach((p) => p.classList.remove('is-selected'));
        btn.classList.add('is-selected');
        refreshItemModalTotals();
      });
      optionsList.appendChild(btn);
    });
  } else {
    optionsGroup.hidden = true;
  }

  // Extras
  extrasList.innerHTML = '';
  if (availableExtras.length > 0) {
    extrasGroup.hidden = false;
    availableExtras.forEach((ext) => {
      const row = document.createElement('div');
      row.className = 'extra-row';
      const lbl = document.createElement('label');
      const cb = document.createElement('input');
      cb.type = 'checkbox';
      cb.addEventListener('change', () => {
        if (cb.checked) {
          currentModalState.selectedExtras.push(ext);
        } else {
          currentModalState.selectedExtras = currentModalState.selectedExtras.filter((e) => e.name !== ext.name);
        }
        refreshItemModalTotals();
      });
      const txt = document.createElement('span');
      txt.textContent = ext.name;
      lbl.appendChild(cb);
      lbl.appendChild(txt);

      const priceSpan = document.createElement('strong');
      priceSpan.textContent = ext.price > 0 ? `+${formatMoney(ext.price)}` : 'Grátis';
      row.appendChild(lbl);
      row.appendChild(priceSpan);
      extrasList.appendChild(row);
    });
  } else {
    extrasGroup.hidden = true;
  }

  refreshItemModalTotals();
  modal.hidden = false;
  modal.setAttribute('aria-hidden', 'false');
}

function refreshItemModalTotals() {
  if (!currentModalState) return;
  const optDelta = currentModalState.selectedOption ? currentModalState.selectedOption.priceDelta : 0;
  const extrasSum = currentModalState.selectedExtras.reduce((s, e) => s + e.price, 0);
  const unitTotal = currentModalState.basePrice + optDelta + extrasSum;
  document.getElementById('itemQtyValue').textContent = String(currentModalState.qty);
  document.getElementById('itemModalTotal').textContent = formatMoney(unitTotal * currentModalState.qty);
}

function closeItemModal() {
  const modal = document.getElementById('itemModal');
  modal.hidden = true;
  modal.setAttribute('aria-hidden', 'true');
  currentModalState = null;
}

function addCurrentItemToCart() {
  if (!currentModalState) return;
  const opt = currentModalState.selectedOption;
  const optDelta = opt ? opt.priceDelta : 0;
  const extrasSum = currentModalState.selectedExtras.reduce((s, e) => s + e.price, 0);
  const unitTotal = currentModalState.basePrice + optDelta + extrasSum;
  const obs = document.getElementById('itemObs').value.trim();

  cart.push({
    id: `${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    name: currentModalState.item.name,
    portion: currentModalState.item.portion || '',
    option: opt ? opt.label : '',
    extras: currentModalState.selectedExtras.map((e) => e.name),
    obs,
    qty: currentModalState.qty,
    unitTotal
  });

  saveCart();
  updateCartBar();
  closeItemModal();
  showToast('Adicionado ao pedido!');
}

function renderCartModal() {
  const list = document.getElementById('cartItemsList');
  const emptyMsg = document.getElementById('cartEmptyMsg');
  const checkoutSec = document.getElementById('checkoutSection');
  const sendBtn = document.getElementById('sendWhatsappBtn');

  list.innerHTML = '';
  if (cart.length === 0) {
    emptyMsg.hidden = false;
    checkoutSec.hidden = true;
    sendBtn.disabled = true;
    return;
  }

  emptyMsg.hidden = true;
  checkoutSec.hidden = false;
  sendBtn.disabled = false;

  cart.forEach((it, idx) => {
    const card = document.createElement('div');
    card.className = 'cart-item';

    const top = document.createElement('div');
    top.className = 'cart-item-top';
    const nameEl = document.createElement('div');
    nameEl.className = 'cart-item-name';
    nameEl.textContent = it.portion ? `${it.name} ${it.portion}` : it.name;

    const priceEl = document.createElement('div');
    priceEl.className = 'cart-item-price';
    priceEl.textContent = formatMoney(it.unitTotal * it.qty);
    top.appendChild(nameEl);
    top.appendChild(priceEl);
    card.appendChild(top);

    const metaParts = [];
    if (it.option) metaParts.push(`Opção: ${it.option}`);
    if (it.extras && it.extras.length) metaParts.push(`Adicionais: ${it.extras.join(', ')}`);
    if (it.obs) metaParts.push(`Obs.: ${it.obs}`);
    if (metaParts.length) {
      const metaEl = document.createElement('p');
      metaEl.className = 'cart-item-meta';
      metaEl.textContent = metaParts.join(' • ');
      card.appendChild(metaEl);
    }

    const bottom = document.createElement('div');
    bottom.className = 'cart-item-bottom';

    const actions = document.createElement('div');
    actions.className = 'cart-item-actions';

    const qtyBox = document.createElement('div');
    qtyBox.className = 'qty-control';
    const minus = document.createElement('button');
    minus.type = 'button';
    minus.className = 'qty-btn';
    minus.textContent = '−';
    minus.addEventListener('click', () => {
      if (it.qty > 1) {
        it.qty -= 1;
      } else {
        cart.splice(idx, 1);
      }
      saveCart();
      updateCartBar();
      renderCartModal();
    });

    const val = document.createElement('span');
    val.className = 'qty-value';
    val.textContent = String(it.qty);

    const plus = document.createElement('button');
    plus.type = 'button';
    plus.className = 'qty-btn';
    plus.textContent = '+';
    plus.addEventListener('click', () => {
      it.qty += 1;
      saveCart();
      updateCartBar();
      renderCartModal();
    });

    qtyBox.appendChild(minus);
    qtyBox.appendChild(val);
    qtyBox.appendChild(plus);

    const removeBtn = document.createElement('button');
    removeBtn.type = 'button';
    removeBtn.className = 'cart-remove-btn';
    removeBtn.textContent = 'Remover';
    removeBtn.addEventListener('click', () => {
      cart.splice(idx, 1);
      saveCart();
      updateCartBar();
      renderCartModal();
    });

    actions.appendChild(qtyBox);
    actions.appendChild(removeBtn);
    bottom.appendChild(actions);
    card.appendChild(bottom);

    list.appendChild(card);
  });

  updateCartTotals();
}

function updateCartTotals() {
  const subtotal = cart.reduce((s, it) => s + it.unitTotal * it.qty, 0);
  const feeRow = document.getElementById('deliveryFeeRow');
  const feeEl = document.getElementById('cartDeliveryFee');
  const grandEl = document.getElementById('cartGrandTotal');

  document.getElementById('cartSubtotal').textContent = formatMoney(subtotal);

  feeRow.hidden = false;
  if (typeof TAXA_ENTREGA === 'number') {
    feeEl.textContent = formatMoney(TAXA_ENTREGA);
    grandEl.textContent = formatMoney(subtotal + TAXA_ENTREGA);
  } else {
    feeEl.textContent = 'Taxa de entrega a confirmar';
    grandEl.textContent = formatMoney(subtotal);
  }
}

function openCartModal() {
  document.getElementById('checkoutError').hidden = true;
  renderCartModal();
  const modal = document.getElementById('cartModal');
  modal.hidden = false;
  modal.setAttribute('aria-hidden', 'false');
}

function closeCartModal() {
  const modal = document.getElementById('cartModal');
  modal.hidden = true;
  modal.setAttribute('aria-hidden', 'true');
}

function buildWhatsappMessage() {
  const name = document.getElementById('customerName').value.trim();
  const address = document.getElementById('customerAddress').value.trim();
  const changeFor = document.getElementById('changeFor').value.trim();

  const subtotal = cart.reduce((s, it) => s + it.unitTotal * it.qty, 0);
  const hasFixedFee = typeof TAXA_ENTREGA === 'number';
  const grandTotal = hasFixedFee ? subtotal + TAXA_ENTREGA : subtotal;

  const deliveryDetails = [
    '*Tipo:* Entrega (Delivery)',
    address ? `*Endereço:* ${address}` : null,
    customerLocationUrl ? `*Localização (GPS):* ${customerLocationUrl}` : null
  ]
    .filter(Boolean)
    .join('\n');

  const lines = [
    '*NOVO PEDIDO — SUSHI DELIVERY*',
    '',
    `*Cliente:* ${name}`,
    deliveryDetails,
    '',
    '*Itens do Pedido:*'
  ];

  cart.forEach((it, idx) => {
    const title = it.portion ? `${it.name} ${it.portion}` : it.name;
    lines.push(`${idx + 1}. *${it.qty}x ${title}* — ${formatMoney(it.unitTotal * it.qty)}`);
    if (it.option) lines.push(`   • Opção: ${it.option}`);
    if (it.extras && it.extras.length) lines.push(`   • Adicionais: ${it.extras.join(', ')}`);
    if (it.obs) lines.push(`   • Obs.: ${it.obs}`);
  });

  lines.push('');
  lines.push(`*Subtotal:* ${formatMoney(subtotal)}`);
  lines.push(
    `*Taxa de entrega:* ${hasFixedFee ? formatMoney(TAXA_ENTREGA) : 'Taxa de entrega a confirmar'}`
  );
  lines.push(`*Total Geral:* ${formatMoney(grandTotal)}`);
  lines.push('');
  lines.push(`*Forma de pagamento:* ${paymentMethod}`);
  if (paymentMethod === 'Dinheiro' && changeFor) {
    lines.push(`*Troco para:* ${changeFor}`);
  }

  return lines.join('\n');
}

function setupModalsAndCart() {
  loadCart();
  updateCartBar();

  document.getElementById('itemQtyMinus').addEventListener('click', () => {
    if (currentModalState && currentModalState.qty > 1) {
      currentModalState.qty -= 1;
      refreshItemModalTotals();
    }
  });

  document.getElementById('itemQtyPlus').addEventListener('click', () => {
    if (currentModalState) {
      currentModalState.qty += 1;
      refreshItemModalTotals();
    }
  });

  document.getElementById('closeItemModal').addEventListener('click', closeItemModal);
  document.getElementById('addToCartConfirm').addEventListener('click', addCurrentItemToCart);

  document.getElementById('openCartBtn').addEventListener('click', openCartModal);
  document.getElementById('closeCartModal').addEventListener('click', closeCartModal);
  document.getElementById('addMoreItemsBtn').addEventListener('click', closeCartModal);

  // Close on backdrop click
  document.getElementById('itemModal').addEventListener('click', (e) => {
    if (e.target.id === 'itemModal') closeItemModal();
  });
  document.getElementById('cartModal').addEventListener('click', (e) => {
    if (e.target.id === 'cartModal') closeCartModal();
  });

  // Payment pills
  const payPills = document.querySelectorAll('#paymentPills .option-pill');
  payPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      paymentMethod = pill.dataset.payment;
      payPills.forEach((p) => p.classList.remove('is-selected'));
      pill.classList.add('is-selected');
      document.getElementById('changeGroup').hidden = paymentMethod !== 'Dinheiro';
    });
  });

  // GPS Location button
  const locBtn = document.getElementById('getLocationBtn');
  const locStatus = document.getElementById('locationStatus');
  locBtn.addEventListener('click', () => {
    if (!navigator.geolocation) {
      locStatus.textContent = 'Geolocalização não suportada neste navegador.';
      locStatus.classList.add('is-error');
      locStatus.hidden = false;
      return;
    }

    locStatus.textContent = 'Obtendo sua localização...';
    locStatus.classList.remove('is-error');
    locStatus.hidden = false;
    locBtn.disabled = true;

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = pos.coords.latitude.toFixed(6);
        const lng = pos.coords.longitude.toFixed(6);
        customerLocationUrl = `https://maps.google.com/?q=${lat},${lng}`;
        locBtn.disabled = false;
        locBtn.classList.add('is-attached');
        locBtn.textContent = '📍 Localização anexada!';
        locStatus.textContent = 'Link do Google Maps será enviado junto na mensagem.';
        locStatus.classList.remove('is-error');
        locStatus.hidden = false;
      },
      () => {
        locBtn.disabled = false;
        locStatus.textContent = 'Não foi possível obter o GPS. Digite seu endereço acima.';
        locStatus.classList.add('is-error');
        locStatus.hidden = false;
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  });

  // Send WhatsApp
  document.getElementById('sendWhatsappBtn').addEventListener('click', () => {
    const errorEl = document.getElementById('checkoutError');
    const name = document.getElementById('customerName').value.trim();
    const address = document.getElementById('customerAddress').value.trim();

    if (!name) {
      errorEl.textContent = 'Por favor, informe seu nome.';
      errorEl.hidden = false;
      document.getElementById('customerName').focus();
      return;
    }
    if ( !address && !customerLocationUrl) {
      errorEl.textContent = 'Informe o endereço completo ou anexe sua localização (GPS).';
      errorEl.hidden = false;
      document.getElementById('customerAddress').focus();
      return;
    }

    errorEl.hidden = true;
    const phone = String(WHATSAPP_DELIVERY).replace(/\D/g, '');
    const text = buildWhatsappMessage();
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  });
}

document.addEventListener('DOMContentLoaded', async () => {
  await loadMenuFromGoogleSheet();
  renderMenu();
  setupScrollReveal();
  setupActiveNavTracking();
  setupSearch();
  setupBackToTop();
  setupModalsAndCart();
});
