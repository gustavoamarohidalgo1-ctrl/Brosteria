import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CONTACT_INFO } from '../../data/menu-data';
import { ContactInfo } from '../../models/menu-item';

@Component({
  selector: 'app-contact',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {
  protected readonly contactInfo: ContactInfo = CONTACT_INFO;
}
