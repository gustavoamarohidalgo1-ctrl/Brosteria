export interface MenuItem {
  name: string;
  description: string;
  price: number;
  category: 'combos' | 'pollos' | 'extras' | 'bebidas';
  image: string;
  badge?: string;
  badgeType?: 'default' | 'hot';
}

export interface Promo {
  title: string;
  description: string;
  tag: string;
  isMain: boolean;
  oldPrice?: number;
  newPrice?: number;
  buttonText: string;
  whatsappMessage: string;
}

export interface Testimonial {
  authorName: string;
  authorLabel: string;
  authorInitials: string;
  text: string;
  stars: number;
  image?: string;
}

export interface ContactInfo {
  address: string;
  phone: string;
  whatsapp: string;
  hours: string;
  email: string;
}
