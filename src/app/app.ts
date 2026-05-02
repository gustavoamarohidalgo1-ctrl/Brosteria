import { Component, ChangeDetectionStrategy, afterNextRender } from '@angular/core';
import { Navbar } from './components/navbar/navbar';
import { Hero } from './components/hero/hero';
import { Menu } from './components/menu/menu';
import { About } from './components/about/about';
import { Promos } from './components/promos/promos';
import { Testimonials } from './components/testimonials/testimonials';
import { Contact } from './components/contact/contact';
import { Footer } from './components/footer/footer';
import { WhatsappFloat } from './components/whatsapp-float/whatsapp-float';
import { Cart } from './components/cart/cart';
import { BackToTop } from './components/shared/back-to-top';
import { FAQComponent } from './components/shared/faq';
import { FeaturesComponent } from './components/shared/features';

@Component({
  selector: 'app-root',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    Navbar,
    Hero,
    Menu,
    About,
    Promos,
    Testimonials,
    Contact,
    Footer,
    WhatsappFloat,
    Cart,
    BackToTop,
    FAQComponent,
    FeaturesComponent,
  ],
  template: `
    <app-navbar />
    <main>
      <app-hero />
      <app-features />
      <app-menu />
      <app-about />
      <app-promos />
      <app-faq />
      <app-testimonials />
      <app-contact />
    </main>
    <app-footer />
    <app-cart />
    <app-back-to-top />
    <app-whatsapp-float />
  `,
  styles: `
    :host {
      display: block;
    }
  `,
})
export class AppComponent {
  constructor() {
    afterNextRender(() => {
      this.initScrollAnimations();
    });
  }

  private initScrollAnimations(): void {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, i) => {
          if (entry.isIntersecting) {
            setTimeout(() => entry.target.classList.add('visible'), i * 100);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 },
    );

    document.querySelectorAll('.animate-on-scroll').forEach((el) => observer.observe(el));
  }
}
