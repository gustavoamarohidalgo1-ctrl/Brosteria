import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  viewChild,
  afterNextRender,
  inject,
} from '@angular/core';
import { buildWhatsAppUrl } from '../../data/menu-data';
import { CartService } from '../../services/cart.service';

interface HeroStat {
  target: number;
  suffix: string;
  label: string;
}

@Component({
  selector: 'app-hero',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './hero.html',
  styleUrl: './hero.css',
})
export class Hero {
  private readonly cartService = inject(CartService);
  
  protected readonly whatsappUrl = buildWhatsAppUrl('¡Hola! Quiero hacer un pedido');

  protected readonly stats: HeroStat[] = [
    { target: 5000, suffix: '+', label: 'Clientes Felices' },
    { target: 15, suffix: '', label: 'Años de Sabor' },
    { target: 20, suffix: '+', label: 'Platos Únicos' },
  ];

  private readonly particlesContainer = viewChild<ElementRef>('particlesContainer');

  constructor() {
    afterNextRender(() => {
      this.createParticles();
      this.animateCounters();
    });
  }

  private createParticles(): void {
    const container = this.particlesContainer()?.nativeElement;
    if (!container) return;

    for (let i = 0; i < 25; i++) {
      const particle = document.createElement('span');
      particle.style.left = `${Math.random() * 100}%`;
      particle.style.top = `${Math.random() * 100}%`;
      particle.style.animationDelay = `${Math.random() * 8}s`;
      particle.style.animationDuration = `${5 + Math.random() * 5}s`;
      const size = `${Math.random() * 3 + 1}px`;
      particle.style.width = size;
      particle.style.height = size;
      container.appendChild(particle);
    }
  }

  private animateCounters(): void {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const counters = entry.target.querySelectorAll<HTMLElement>('.stat-number');
            counters.forEach((counter) => {
              const target = Number(counter.dataset['target']);
              const duration = 2500;
              const start = performance.now();
              const animate = (now: number): void => {
                const progress = Math.min((now - start) / duration, 1);
                const eased = 1 - Math.pow(1 - progress, 4); // Quart easing
                counter.textContent = String(Math.floor(eased * target));
                if (progress < 1) {
                  requestAnimationFrame(animate);
                }
              };
              requestAnimationFrame(animate);
            });
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 },
    );

    const statsContainer = document.querySelector('.hero-stats');
    if (statsContainer) {
      observer.observe(statsContainer);
    }
  }
}
