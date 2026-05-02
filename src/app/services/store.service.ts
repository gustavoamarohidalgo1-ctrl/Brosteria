import { Injectable, signal, computed } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class StoreService {
  private readonly openingHour = 11; // 11 AM
  private readonly closingHour = 23; // 11 PM

  readonly isOpen = computed(() => {
    const hour = new Date().getHours();
    return hour >= this.openingHour && hour < this.closingHour;
  });

  readonly statusText = computed(() => 
    this.isOpen() ? 'Abierto Ahora' : 'Cerrado por ahora'
  );

  readonly statusColor = computed(() => 
    this.isOpen() ? '#4caf50' : '#f44336'
  );
}
