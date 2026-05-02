import { Injectable, signal, computed } from '@angular/core';
import { MenuItem } from '../models/menu-item';

export interface CartItem extends MenuItem {
  quantity: number;
}

@Injectable({
  providedIn: 'root',
})
export class CartService {
  private readonly cartItems = signal<CartItem[]>([]);

  readonly items = this.cartItems.asReadonly();

  readonly totalItems = computed(() =>
    this.cartItems().reduce((acc, item) => acc + item.quantity, 0),
  );

  readonly totalPrice = computed(() =>
    this.cartItems().reduce((acc, item) => acc + item.price * item.quantity, 0),
  );

  addToCart(item: MenuItem): void {
    this.cartItems.update((items) => {
      const existingItem = items.find((i) => i.name === item.name);
      if (existingItem) {
        return items.map((i) =>
          i.name === item.name ? { ...i, quantity: i.quantity + 1 } : i,
        );
      }
      return [...items, { ...item, quantity: 1 }];
    });
  }

  removeFromCart(itemName: string): void {
    this.cartItems.update((items) =>
      items
        .map((i) => (i.name === itemName ? { ...i, quantity: i.quantity - 1 } : i))
        .filter((i) => i.quantity > 0),
    );
  }

  clearCart(): void {
    this.cartItems.set([]);
  }

  generateWhatsAppMessage(): string {
    const items = this.cartItems();
    if (items.length === 0) return '¡Hola! Quiero hacer un pedido.';

    let message = '¡Hola Brostería del Sabor! 🍗\n\nQuiero realizar el siguiente pedido:\n';
    items.forEach((item) => {
      message += `• ${item.quantity}x ${item.name} ($${(item.price * item.quantity).toFixed(2)})\n`;
    });
    message += `\n*Total: $${this.totalPrice().toFixed(2)}*\n\n¿Me confirman el tiempo de entrega?`;

    return encodeURIComponent(message);
  }
}
