import { ChangeDetectionStrategy, Component, input, output, inject } from '@angular/core';
import { MenuItem } from '../../models/menu-item';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-product-modal',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="modal-backdrop" (click)="close.emit()">
      <div class="modal-content" (click)="$event.stopPropagation()">
        <button class="btn-close" (click)="close.emit()">✕</button>
        
        <div class="modal-body">
          <div class="modal-image" [style.background-image]="'url(' + item()?.image + ')'">
            @if (item()?.badge) {
              <div class="badge">{{ item()?.badge }}</div>
            }
          </div>
          
          <div class="modal-info">
            <span class="category-tag">{{ item()?.category }}</span>
            <h2>{{ item()?.name }}</h2>
            <p class="description">{{ item()?.description }}</p>
            
            <div class="modal-features">
              <div class="feature">🔥 Receta Secreta</div>
              <div class="feature">⚡ Entrega Rápida</div>
              <div class="feature">✅ Ingredientes Frescos</div>
            </div>

            <div class="modal-footer">
              <span class="price">$ {{ item()?.price?.toFixed(2) }}</span>
              <button class="btn-add-modal" (click)="add()">
                Añadir al Carrito 🛒
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: `
    .modal-backdrop {
      position: fixed;
      inset: 0;
      background: rgba(0, 0, 0, 0.85);
      backdrop-filter: blur(10px);
      z-index: 3000;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 20px;
      animation: fadeIn 0.3s ease;
    }
    .modal-content {
      background: #0d0d1a;
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 24px;
      width: 100%;
      max-width: 800px;
      position: relative;
      overflow: hidden;
      animation: slideUp 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
    }
    @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
    @keyframes slideUp { from { transform: translateY(50px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
    
    .btn-close {
      position: absolute;
      top: 20px;
      right: 20px;
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid rgba(255, 255, 255, 0.1);
      color: #fff;
      width: 40px;
      height: 40px;
      border-radius: 50%;
      cursor: pointer;
      z-index: 10;
      font-size: 1.2rem;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    
    .modal-body {
      display: grid;
      grid-template-columns: 1fr 1fr;
    }
    
    .modal-image {
      height: 100%;
      min-height: 400px;
      background-size: cover;
      background-position: center;
      position: relative;
    }
    
    .modal-image .badge {
      position: absolute;
      top: 20px;
      left: 20px;
      background: #f5a623;
      color: #0d0d1a;
      padding: 6px 16px;
      border-radius: 50px;
      font-weight: 800;
      font-size: 0.8rem;
    }
    
    .modal-info {
      padding: 40px;
      display: flex;
      flex-direction: column;
    }
    
    .category-tag {
      color: #f5a623;
      text-transform: uppercase;
      font-weight: 800;
      font-size: 0.75rem;
      letter-spacing: 2px;
      margin-bottom: 12px;
    }
    
    h2 {
      font-size: 2.5rem;
      font-weight: 900;
      margin-bottom: 16px;
      color: white;
    }
    
    .description {
      color: #a0a0a0;
      line-height: 1.6;
      margin-bottom: 24px;
    }
    
    .modal-features {
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
      margin-bottom: 40px;
    }
    
    .feature {
      background: rgba(255, 255, 255, 0.05);
      padding: 8px 16px;
      border-radius: 50px;
      font-size: 0.8rem;
      font-weight: 600;
      color: #fff;
    }
    
    .modal-footer {
      margin-top: auto;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 20px;
    }
    
    .price {
      font-size: 2rem;
      font-weight: 900;
      color: #f5a623;
    }
    
    .btn-add-modal {
      background: linear-gradient(135deg, #f5a623, #d48c1a);
      color: #0d0d1a;
      border: none;
      padding: 16px 32px;
      border-radius: 50px;
      font-weight: 800;
      cursor: pointer;
      transition: transform 0.3s;
    }
    
    .btn-add-modal:hover {
      transform: scale(1.05);
    }
    
    @media (max-width: 768px) {
      .modal-body { grid-template-columns: 1fr; }
      .modal-image { min-height: 250px; }
      .modal-info { padding: 30px; }
      h2 { font-size: 1.8rem; }
    }
  `,
})
export class ProductModal {
  item = input<MenuItem | null>(null);
  close = output<void>();
  private readonly cartService = inject(CartService);

  add(): void {
    const currentItem = this.item();
    if (currentItem) {
      this.cartService.addToCart(currentItem);
      this.close.emit();
    }
  }
}
