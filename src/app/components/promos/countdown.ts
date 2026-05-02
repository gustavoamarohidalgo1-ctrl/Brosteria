import { ChangeDetectionStrategy, Component, signal, OnInit, OnDestroy } from '@angular/core';

@Component({
  selector: 'app-countdown',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="countdown-container">
      <div class="time-box">
        <span class="value">{{ hours() }}</span>
        <span class="label">HRS</span>
      </div>
      <div class="separator">:</div>
      <div class="time-box">
        <span class="value">{{ minutes() }}</span>
        <span class="label">MIN</span>
      </div>
      <div class="separator">:</div>
      <div class="time-box">
        <span class="value">{{ seconds() }}</span>
        <span class="label">SEG</span>
      </div>
    </div>
  `,
  styles: `
    .countdown-container {
      display: flex;
      align-items: center;
      gap: 15px;
      margin-top: 20px;
    }
    .time-box {
      display: flex;
      flex-direction: column;
      align-items: center;
      background: rgba(245, 166, 35, 0.1);
      border: 1px solid rgba(245, 166, 35, 0.3);
      padding: 10px;
      border-radius: 12px;
      min-width: 60px;
      backdrop-filter: blur(5px);
    }
    .value {
      font-size: 1.5rem;
      font-weight: 900;
      color: #f5a623;
    }
    .label {
      font-size: 0.6rem;
      font-weight: 700;
      color: #a0a0a0;
      text-transform: uppercase;
      letter-spacing: 1px;
    }
    .separator {
      font-size: 1.5rem;
      font-weight: 900;
      color: #f5a623;
      animation: blink 1s infinite;
    }
    @keyframes blink {
      0%, 100% { opacity: 1; }
      50% { opacity: 0.3; }
    }
  `,
})
export class Countdown implements OnInit, OnDestroy {
  protected readonly hours = signal('00');
  protected readonly minutes = signal('00');
  protected readonly seconds = signal('00');

  private timerId: any;

  ngOnInit(): void {
    this.updateTime();
    this.timerId = setInterval(() => this.updateTime(), 1000);
  }

  ngOnDestroy(): void {
    if (this.timerId) clearInterval(this.timerId);
  }

  private updateTime(): void {
    const now = new Date();
    const endOfDay = new Date();
    endOfDay.setHours(23, 59, 59);

    const diff = endOfDay.getTime() - now.getTime();
    if (diff <= 0) {
      this.hours.set('00');
      this.minutes.set('00');
      this.seconds.set('00');
      return;
    }
    
    const h = Math.floor(diff / (1000 * 60 * 60));
    const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const s = Math.floor((diff % (1000 * 60)) / 1000);

    this.hours.set(h.toString().padStart(2, '0'));
    this.minutes.set(m.toString().padStart(2, '0'));
    this.seconds.set(s.toString().padStart(2, '0'));
  }
}
