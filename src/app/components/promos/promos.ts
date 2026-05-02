import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PROMOS, buildWhatsAppUrl } from '../../data/menu-data';
import { Promo } from '../../models/menu-item';
import { Countdown } from './countdown';

@Component({
  selector: 'app-promos',
  standalone: true,
  imports: [Countdown],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './promos.html',
  styleUrl: './promos.css',
})
export class Promos {
  protected readonly promos: Promo[] = PROMOS;

  protected getWhatsAppUrl(promo: Promo): string {
    return buildWhatsAppUrl(promo.whatsappMessage);
  }
}
