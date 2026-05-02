import { ChangeDetectionStrategy, Component, signal, HostListener } from '@angular/core';

@Component({
  selector: 'app-back-to-top',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <button 
      class="back-to-top" 
      [class.visible]="isVisible()" 
      (click)="scrollToTop()"
      aria-label="Volver arriba"
    >
      <span class="icon">↑</span>
      <div class="flame"></div>
    </button>
  `,
  styles: `
    .back-to-top {
      position: fixed;
      bottom: 24px;
      right: 24px;
      width: 50px;
      height: 50px;
      border-radius: 50%;
      background: var(--dark2);
      border: 1px solid var(--glass-border);
      color: var(--gold);
      cursor: pointer;
      z-index: 1500;
      opacity: 0;
      visibility: hidden;
      transform: translateY(20px);
      transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1.5rem;
      font-weight: 900;
    }
    
    .back-to-top.visible {
      opacity: 1;
      visibility: visible;
      transform: translateY(0);
    }
    
    .back-to-top:hover {
      background: var(--gold);
      color: var(--dark);
      border-color: var(--gold);
      transform: scale(1.1);
    }
    
    .icon {
      position: relative;
      z-index: 2;
    }
    
    .flame {
      position: absolute;
      bottom: -5px;
      width: 20px;
      height: 20px;
      background: var(--gold);
      filter: blur(10px);
      opacity: 0;
      transition: opacity 0.3s;
    }
    
    .back-to-top:hover .flame {
      opacity: 0.6;
    }
  `,
})
export class BackToTop {
  isVisible = signal(false);

  @HostListener('window:scroll')
  onWindowScroll() {
    this.isVisible.set(window.scrollY > 500);
  }

  scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
