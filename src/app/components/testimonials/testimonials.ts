import {
  ChangeDetectionStrategy,
  Component,
  signal,
  computed,
  OnInit,
  OnDestroy,
  ElementRef,
  viewChildren,
  afterNextRender,
} from '@angular/core';
import { TESTIMONIALS } from '../../data/menu-data';
import { Testimonial } from '../../models/menu-item';

@Component({
  selector: 'app-testimonials',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './testimonials.html',
  styleUrl: './testimonials.css',
})
export class Testimonials implements OnInit, OnDestroy {
  protected readonly testimonials: Testimonial[] = TESTIMONIALS;
  protected readonly currentIndex = signal(0);
  protected readonly cardsPerView = signal(3);

  protected readonly totalDots = computed(() =>
    Math.ceil(this.testimonials.length / this.cardsPerView()),
  );

  protected readonly dots = computed(() =>
    Array.from({ length: this.totalDots() }, (_, i) => i),
  );

  protected readonly trackCards = viewChildren<ElementRef>('cardRef');

  private intervalId: ReturnType<typeof setInterval> | null = null;

  constructor() {
    afterNextRender(() => {
      this.updateCardsPerView();
      this.startAutoPlay();
    });
  }

  ngOnInit(): void {
    if (typeof window !== 'undefined') {
      window.addEventListener('resize', this.onResize);
    }
  }

  ngOnDestroy(): void {
    this.stopAutoPlay();
    if (typeof window !== 'undefined') {
      window.removeEventListener('resize', this.onResize);
    }
  }

  protected goToSlide(index: number): void {
    const maxIndex = this.totalDots() - 1;
    this.currentIndex.set(Math.max(0, Math.min(index, maxIndex)));
  }

  protected prev(): void {
    this.goToSlide(this.currentIndex() - 1);
  }

  protected next(): void {
    this.goToSlide(this.currentIndex() + 1);
  }

  protected getTransform(): string {
    const cards = this.trackCards();
    if (cards.length === 0) {
      return 'translateX(0)';
    }
    const cardWidth = cards[0].nativeElement.offsetWidth + 24;
    const offset = this.currentIndex() * this.cardsPerView() * cardWidth;
    return `translateX(-${offset}px)`;
  }

  protected getStars(count: number): string {
    return '⭐'.repeat(count);
  }

  private onResize = (): void => {
    this.updateCardsPerView();
    this.goToSlide(0);
  };

  private updateCardsPerView(): void {
    if (typeof window === 'undefined') return;
    if (window.innerWidth <= 768) {
      this.cardsPerView.set(1);
    } else if (window.innerWidth <= 968) {
      this.cardsPerView.set(2);
    } else {
      this.cardsPerView.set(3);
    }
  }

  private startAutoPlay(): void {
    this.intervalId = setInterval(() => {
      const maxIndex = this.totalDots() - 1;
      const nextIndex = this.currentIndex() >= maxIndex ? 0 : this.currentIndex() + 1;
      this.goToSlide(nextIndex);
    }, 5000);
  }

  private stopAutoPlay(): void {
    if (this.intervalId !== null) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }
}
