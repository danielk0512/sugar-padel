import type { Product } from '../types';

export const products: Product[] = [
  {
    id: '1',
    name: 'Sugar Vertex Pro',
    slug: 'sugar-vertex-pro',
    price: 1499,
    category: 'padelbat',
    shortDescription: 'Professionelt padelbat til den krævende spiller.',
    description: 'Sugar Vertex Pro er designet til spillere, der søger den perfekte balance mellem kontrol og kraft. Med en hybridform, carbonfiber-ramme og EVA-kerne giver dette bat en enestående spilleoplevelse. Ideelt til både avancerede og semi-professionelle spillere, der vil have det bedste udstyr på banen.',
    image: 'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?w=800&q=80',
      'https://images.unsplash.com/photo-1612872087720-bb876e2e67d1?w=800&q=80',
      'https://images.unsplash.com/photo-1554068865-24cecd4e34b8?w=800&q=80'
    ],
    stock: 15,
    featured: true,
    rating: 4.8,
    reviews: 42
  },
  {
    id: '2',
    name: 'Sugar Control Elite',
    slug: 'sugar-control-elite',
    price: 1199,
    category: 'padelbat',
    shortDescription: 'Maksimal kontrol til præcise slag.',
    description: 'Sugar Control Elite er skabt til spillere, der prioriterer kontrol og præcision. Den runde form og bløde kerne gør det nemt at placere bolden præcist, mens den stadig leverer god power. Perfekt til spillere på mellem- til højt niveau.',
    image: 'https://images.unsplash.com/photo-1612872087720-bb876e2e67d1?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1612872087720-bb876e2e67d1?w=800&q=80',
      'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?w=800&q=80'
    ],
    stock: 22,
    featured: true,
    rating: 4.6,
    reviews: 38
  },
  {
    id: '3',
    name: 'Sugar Power X',
    slug: 'sugar-power-x',
    price: 1699,
    category: 'padelbat',
    shortDescription: 'Eksplosiv kraft til aggressive spillere.',
    description: 'Sugar Power X er det ultimative power-bat. Med diamantform, stiv carbon-konstruktion og høj balancepunkt leverer det maksimal smashkraft. Til den angribende spiller, der vil dominere banen.',
    image: 'https://images.unsplash.com/photo-1554068865-24cecd4e34b8?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1554068865-24cecd4e34b8?w=800&q=80',
      'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?w=800&q=80'
    ],
    stock: 8,
    featured: true,
    rating: 4.9,
    reviews: 27
  },
  {
    id: '4',
    name: 'Sugar Motion Court',
    slug: 'sugar-motion-court',
    price: 899,
    category: 'padelsko',
    shortDescription: 'Komfortable og støttende padelsko.',
    description: 'Sugar Motion Court kombinerer komfort, stabilitet og greb. Med speciel sål designet til padelbanens overflade, god støddæmpning og åndbart materiale. Ideel til lange kampe og træning.',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80',
      'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800&q=80'
    ],
    stock: 30,
    featured: true,
    rating: 4.7,
    reviews: 56
  },
  {
    id: '5',
    name: 'Sugar Speed Pro',
    slug: 'sugar-speed-pro',
    price: 999,
    category: 'padelsko',
    shortDescription: 'Letvægts sko til hurtige bevægelser.',
    description: 'Sugar Speed Pro er bygget til hastighed. Ultra-let konstruktion, responsiv mellemsål og overlegen greb gør dig hurtigere på banen. Til den dynamiske spiller.',
    image: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800&q=80',
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80'
    ],
    stock: 18,
    featured: false,
    rating: 4.5,
    reviews: 31
  },
  {
    id: '6',
    name: 'Premium Grip 3-pak',
    slug: 'premium-grip-3-pak',
    price: 89,
    category: 'tilbehoer',
    shortDescription: 'Højkvalitets overgrips for bedre greb.',
    description: 'Vores Premium Grip 3-pak giver dig det bedste greb og svedabsorption. Let at montere og holder længe. Perfekt til både træning og kamp.',
    image: 'https://images.unsplash.com/photo-1517649763962-0c623066027b?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1517649763962-0c623066027b?w=800&q=80'
    ],
    stock: 100,
    featured: false,
    rating: 4.4,
    reviews: 89
  },
  {
    id: '7',
    name: 'Sugar Padel Bag',
    slug: 'sugar-padel-bag',
    price: 499,
    category: 'tilbehoer',
    shortDescription: 'Rummelig og stilfuld padeltaske.',
    description: 'Sugar Padel Bag har plads til flere bat, sko, tøj og tilbehør. Med polstrede rum, skulderstropper og et elegant design, der matcher vores brand.',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=80'
    ],
    stock: 25,
    featured: true,
    rating: 4.6,
    reviews: 19
  },
  {
    id: '8',
    name: 'Padelbolde 3-pak',
    slug: 'padelbolde-3-pak',
    price: 79,
    category: 'tilbehoer',
    shortDescription: 'Officielle padelbolde med god holdbarhed.',
    description: 'Højkvalitets padelbolde godkendt til både træning og turneringer. God bounce og holdbarhed. 3-pak.',
    image: 'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?w=800&q=80'
    ],
    stock: 150,
    featured: false,
    rating: 4.3,
    reviews: 112
  }
];

export const getProductBySlug = (slug: string) => products.find(p => p.slug === slug);
export const getProductsByCategory = (category: string) => products.filter(p => p.category === category);
export const getFeaturedProducts = () => products.filter(p => p.featured);
