import { ChangeDetectionStrategy, Component, signal, computed, inject } from '@angular/core';
import { MENU_ITEMS } from '../../data/menu-data';
import { MenuItem } from '../../models/menu-item';
import { CartService } from '../../services/cart.service';
import { ProductModal } from './product-modal';

type FilterCategory = 'all' | 'combos' | 'pollos' | 'extras' | 'bebidas';

interface FilterOption {
  value: FilterCategory;
  label: string;
}

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [ProductModal],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './menu.html',
  styleUrl: './menu.css',
})
export class Menu {
  private readonly cartService = inject(CartService);

  protected readonly filters: FilterOption[] = [
    { value: 'all', label: '🔥 Todos' },
    { value: 'combos', label: '🎁 Combos' },
    { value: 'pollos', label: '🍗 Pollos' },
    { value: 'extras', label: '🍟 Extras' },
    { value: 'bebidas', label: '🥤 Bebidas' },
  ];

  protected readonly activeFilter = signal<FilterCategory>('all');
  protected readonly selectedItem = signal<MenuItem | null>(null);

  protected readonly filteredItems = computed<MenuItem[]>(() => {
    const filter = this.activeFilter();
    if (filter === 'all') {
      return MENU_ITEMS;
    }
    return MENU_ITEMS.filter((item) => item.category === filter);
  });

  protected setFilter(filter: FilterCategory): void {
    this.activeFilter.set(filter);
  }

  protected openDetail(item: MenuItem): void {
    this.selectedItem.set(item);
  }

  protected closeDetail(): void {
    this.selectedItem.set(null);
  }

  protected addToCart(item: MenuItem, event: Event): void {
    event.preventDefault();
    event.stopPropagation();
    this.cartService.addToCart(item);
    
    const btn = event.currentTarget as HTMLElement;
    btn.classList.add('added');
    setTimeout(() => btn.classList.remove('added'), 1000);
  }
}
