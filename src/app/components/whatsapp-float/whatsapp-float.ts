import { ChangeDetectionStrategy, Component } from '@angular/core';
import { buildWhatsAppUrl } from '../../data/menu-data';

@Component({
  selector: 'app-whatsapp-float',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <a
      [href]="whatsappUrl"
      class="whatsapp-float"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contactar por WhatsApp"
    >
      <span class="wa-icon" aria-hidden="true">💬</span>
      <span class="wa-text">¡Haz tu pedido!</span>
    </a>
  `,
  styleUrl: './whatsapp-float.css',
})
export class WhatsappFloat {
  protected readonly whatsappUrl = buildWhatsAppUrl('Hola! Quiero hacer un pedido');
}
