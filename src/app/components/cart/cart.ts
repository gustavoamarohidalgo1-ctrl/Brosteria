import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-cart',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './cart.html',
  styleUrl: './cart.css',
})
export class Cart {
  protected readonly cartService = inject(CartService);
  protected readonly isOpen = signal(false);

  protected toggleCart(): void {
    this.isOpen.update((v) => !v);
  }

  protected checkout(): void {
    const message = this.cartService.generateWhatsAppMessage();
    const url = `https://wa.me/51900000000?text=${message}`;
    window.open(url, '_blank');
  }
}
