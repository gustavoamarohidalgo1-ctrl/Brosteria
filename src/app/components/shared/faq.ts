import { ChangeDetectionStrategy, Component, signal } from '@angular/core';

interface FAQ {
  question: string;
  answer: string;
}

@Component({
  selector: 'app-faq',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="faq-section">
      <div class="container">
        <div class="section-header animate-on-scroll">
          <span class="section-tag">❓ Preguntas Frecuentes</span>
          <h2 class="section-title">¿Tienes <span class="gold">Dudas?</span></h2>
        </div>
        
        <div class="faq-grid animate-on-scroll">
          @for (faq of faqs; track faq.question; let i = $index) {
            <div class="faq-item" [class.active]="activeIndex() === i" (click)="toggle(i)">
              <div class="faq-question">
                <span>{{ faq.question }}</span>
                <span class="faq-icon">{{ activeIndex() === i ? '−' : '+' }}</span>
              </div>
              <div class="faq-answer">
                <p>{{ faq.answer }}</p>
              </div>
            </div>
          }
        </div>
      </div>
    </section>
  `,
  styles: `
    .faq-section {
      padding: 100px 0;
      background: var(--dark);
    }
    .faq-grid {
      max-width: 800px;
      margin: 0 auto;
      display: flex;
      flex-direction: column;
      gap: 15px;
    }
    .faq-item {
      background: var(--dark2);
      border: 1px solid var(--glass-border);
      border-radius: 16px;
      overflow: hidden;
      cursor: pointer;
      transition: all 0.3s ease;
    }
    .faq-item:hover {
      border-color: rgba(245, 166, 35, 0.3);
    }
    .faq-item.active {
      border-color: var(--gold);
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
    }
    .faq-question {
      padding: 24px 30px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-weight: 700;
      font-size: 1.1rem;
    }
    .faq-icon {
      color: var(--gold);
      font-size: 1.5rem;
    }
    .faq-answer {
      max-height: 0;
      overflow: hidden;
      transition: max-height 0.3s cubic-bezier(0, 1, 0, 1);
      background: rgba(255, 255, 255, 0.02);
    }
    .active .faq-answer {
      max-height: 500px;
      transition: max-height 0.3s cubic-bezier(1, 0, 1, 0);
    }
    .faq-answer p {
      padding: 0 30px 24px;
      color: var(--gray);
      line-height: 1.6;
    }
  `,
})
export class FAQComponent {
  protected readonly activeIndex = signal<number | null>(null);

  protected readonly faqs: FAQ[] = [
    {
      question: '¿Cuál es el tiempo promedio de entrega?',
      answer: 'Nuestro tiempo promedio de entrega es de 30 a 45 minutos, dependiendo de tu ubicación y la demanda del momento. ¡Siempre volamos para que llegue crujiente!',
    },
    {
      question: '¿Qué métodos de pago aceptan?',
      answer: 'Aceptamos efectivo, tarjetas de débito/crédito, y transferencias vía Yape o Plin al momento de la entrega o por adelantado.',
    },
    {
      question: '¿Tienen opciones para eventos grandes?',
      answer: '¡Claro! Tenemos combos corporativos y familiares gigantes. Contáctanos por WhatsApp para darte un presupuesto especial para tu evento.',
    },
    {
      question: '¿El pollo es fresco o congelado?',
      answer: 'Trabajamos únicamente con pollos de granja seleccionados del día. Nunca congelamos nuestro producto principal para garantizar el mejor sabor.',
    },
  ];

  toggle(index: number) {
    this.activeIndex.update((current) => (current === index ? null : index));
  }
}
