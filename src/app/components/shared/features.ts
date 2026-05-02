import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-features',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="features-section">
      <div class="container">
        <div class="features-grid">
          <div class="feature-card animate-on-scroll">
            <div class="feature-icon">🌿</div>
            <h3>Ingredientes Naturales</h3>
            <p>Usamos especias frescas y naturales para nuestro marinado secreto.</p>
          </div>
          <div class="feature-card animate-on-scroll">
            <div class="feature-icon">🍗</div>
            <h3>Pollo de Granja</h3>
            <p>Seleccionamos los mejores pollos para asegurar frescura y sabor.</p>
          </div>
          <div class="feature-card animate-on-scroll">
            <div class="feature-icon">💎</div>
            <h3>Calidad Premium</h3>
            <p>Cada pieza es inspeccionada para garantizar el crujido perfecto.</p>
          </div>
          <div class="feature-card animate-on-scroll">
            <div class="feature-icon">⚡</div>
            <h3>Entrega Veloz</h3>
            <p>Tu pedido llega caliente y crujiente en tiempo récord.</p>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: `
    .features-section {
      padding: 60px 0;
      background: var(--dark2);
      border-bottom: 1px solid var(--glass-border);
    }
    .features-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 30px;
    }
    .feature-card {
      text-align: center;
      padding: 20px;
    }
    .feature-icon {
      font-size: 2.5rem;
      margin-bottom: 20px;
      display: block;
    }
    h3 {
      font-size: 1.2rem;
      margin-bottom: 12px;
      color: var(--gold);
    }
    p {
      font-size: 0.9rem;
      color: var(--gray);
      line-height: 1.5;
    }
  `,
})
export class FeaturesComponent {}
