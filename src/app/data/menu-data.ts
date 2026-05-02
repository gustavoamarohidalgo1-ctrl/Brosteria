import { MenuItem, Promo, Testimonial, ContactInfo } from '../models/menu-item';

export const MENU_ITEMS: MenuItem[] = [
  // --- COMBOS ---
  {
    name: 'Balde Mega Familiar (12 pcs)',
    description: '12 piezas de pollo crujiente, 2 papas familiares, ensalada grande y gaseosa de 2L.',
    price: 75.90,
    category: 'combos',
    image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?q=80&w=2070&auto=format&fit=crop',
    badge: 'Familiar',
  },
  {
    name: 'Combo Personal Pro',
    description: '2 piezas de pollo, papas medianas, ensalada y gaseosa personal.',
    price: 18.50,
    category: 'combos',
    image: 'https://images.unsplash.com/photo-1527477396000-e27163b481c2?q=80&w=2070&auto=format&fit=crop',
    badge: 'Más Vendido',
  },
  {
    name: 'Sándwich Broster Supreme',
    description: 'Filete de pollo extra crujiente, lechuga, tomate y nuestra salsa secreta.',
    price: 15.90,
    category: 'combos',
    image: 'https://images.unsplash.com/photo-1606755962773-533664c8a14d?q=80&w=1974&auto=format&fit=crop',
    badge: 'Nuevo',
  },

  // --- POLLOS ---
  {
    name: '8 Piezas de Pollo',
    description: 'Solo pollo. 8 piezas de nuestra receta secreta, crujiente por fuera y jugoso por dentro.',
    price: 45.00,
    category: 'pollos',
    image: 'https://images.unsplash.com/photo-1626645738196-c2a7c8d38958?q=80&w=2070&auto=format&fit=crop',
  },
  {
    name: 'Alitas BBQ x12',
    description: 'Docena de alitas bañadas en salsa BBQ artesanal ahumada.',
    price: 28.00,
    category: 'pollos',
    image: 'https://images.unsplash.com/photo-1567620832903-9fc6debc209f?q=80&w=2070&auto=format&fit=crop',
    badge: 'Picante',
    badgeType: 'hot',
  },
  {
    name: 'Popcorn Chicken Box',
    description: 'Troceado de pollo crocante ideal para picar.',
    price: 14.50,
    category: 'pollos',
    image: 'https://images.unsplash.com/photo-1562967962-e1eec502b47b?q=80&w=2070&auto=format&fit=crop',
  },

  // --- EXTRAS ---
  {
    name: 'Salchipapa Poderosa',
    description: 'Papas fritas, hot dog ahumado, huevo frito y todas las cremas.',
    price: 16.00,
    category: 'extras',
    image: 'https://images.unsplash.com/photo-1573014133633-568d810239b3?q=80&w=1934&auto=format&fit=crop',
  },
  {
    name: 'Papas Fritas XL',
    description: 'Porción gigante de nuestras papas fritas clásicas.',
    price: 12.00,
    category: 'extras',
    image: 'https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?q=80&w=2070&auto=format&fit=crop',
  },
  {
    name: 'Aros de Cebolla',
    description: 'Cebollas seleccionadas, empanizadas y fritas al momento.',
    price: 10.50,
    category: 'extras',
    image: 'https://images.unsplash.com/photo-1639024471283-03518883512d?q=80&w=2070&auto=format&fit=crop',
  },

  // --- BEBIDAS ---
  {
    name: 'Chicha Morada Natural',
    description: 'Elaborada con maíz morado, piña y membrillo. ¡Súper helada!',
    price: 8.00,
    category: 'bebidas',
    image: 'https://images.unsplash.com/photo-1534353436294-0dbd4bdac845?q=80&w=1974&auto=format&fit=crop',
    badge: 'Natural',
  },
  {
    name: 'Inca Kola 1.5L',
    description: 'El sabor nacional que combina con todo.',
    price: 9.00,
    category: 'bebidas',
    image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?q=80&w=2070&auto=format&fit=crop',
  },
  {
    name: 'Limonada Frozen',
    description: 'Limones frescos batidos con hielo para un frescor total.',
    price: 8.50,
    category: 'bebidas',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=1974&auto=format&fit=crop',
  }
];

export const PROMOS: Promo[] = [
  {
    title: 'Martes de Locura',
    description: '2x1 en piezas de pollo seleccionadas solo por hoy.',
    tag: '2x1',
    isMain: true,
    buttonText: 'Aprovechar Oferta',
    whatsappMessage: '¡Hola! Quiero el 2x1 de Martes de Locura.',
  },
  {
    title: 'Combo Estudiantil',
    description: '1 pieza + papas + gaseosa a un precio especial.',
    tag: 'Económico',
    isMain: false,
    oldPrice: 15.00,
    newPrice: 11.90,
    buttonText: 'Pedir Combo',
    whatsappMessage: '¡Hola! Quiero el Combo Estudiantil.',
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    authorName: 'Juan Pérez',
    authorLabel: 'Cliente Fiel',
    authorInitials: 'JP',
    text: '¡El mejor pollo broster que he probado en años! Súper crujiente y jugoso.',
    stars: 5,
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1974&auto=format&fit=crop'
  },
  {
    authorName: 'María García',
    authorLabel: 'Amante del Pollo',
    authorInitials: 'MG',
    text: 'Las alitas BBQ son otro nivel. La atención es rápida y amable.',
    stars: 5,
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1974&auto=format&fit=crop'
  },
  {
    authorName: 'Carlos Ruiz',
    authorLabel: 'Foodie Local',
    authorInitials: 'CR',
    text: 'Excelente relación calidad-precio. Los combos familiares son gigantes.',
    stars: 5,
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1974&auto=format&fit=crop'
  }
];

export const CONTACT_INFO: ContactInfo = {
  address: 'Av. Principal 123, Tu Ciudad',
  phone: '+51 900 000 000',
  whatsapp: '51900000000',
  hours: '11:00 AM - 11:00 PM',
  email: 'contacto@brosteria.com'
};

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${CONTACT_INFO.whatsapp}?text=${encodeURIComponent(message)}`;
}
