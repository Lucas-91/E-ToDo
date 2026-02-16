import { Component, AfterViewInit, ElementRef, Renderer2 } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './navbar.html',
  styleUrls: ['./navbar.css']
})
export class NavbarComponent implements AfterViewInit {
  currentRoute: string = '';

  constructor(private router: Router, private el: ElementRef, private renderer: Renderer2) {
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe((event: NavigationEnd) => {
      this.currentRoute = event.urlAfterRedirects;
      setTimeout(() => this.updateBubble(), 0); // attend le rendu du DOM
    });
  }

  ngAfterViewInit(): void {
    this.initThemeSwitcher();
    this.initBubbleEffect();
    this.initCustomCursor();
  }

  private initThemeSwitcher() {
    const switcher = this.el.nativeElement.querySelector('.switcher') as HTMLElement;
    if (!switcher) return;

    const radios = switcher.querySelectorAll('input[type="radio"]') as NodeListOf<HTMLInputElement>;
    let previousValue: string | null = null;

    const initiallyChecked = switcher.querySelector('input[type="radio"]:checked') as HTMLInputElement | null;
    if (initiallyChecked) {
      previousValue = initiallyChecked.getAttribute('c-option');
      switcher.setAttribute('c-previous', previousValue || '');
    }

    radios.forEach((radio) => {
      this.renderer.listen(radio, 'change', () => {
        if (radio.checked) {
          switcher.setAttribute('c-previous', previousValue || '');
          previousValue = radio.getAttribute('c-option');
        }
      });
    });
  }

  private initBubbleEffect() {
    this.updateBubble(); // initial
    const links = this.el.nativeElement.querySelectorAll('.nav a');
    const bubble = this.el.nativeElement.querySelector('.bubble');

    links.forEach((link: HTMLElement) => {
      this.renderer.listen(link, 'click', (e) => {
        e.preventDefault();
        links.forEach((l: HTMLElement) => l.classList.remove('active'));
        link.classList.add('active');
        this.moveBubble(link);
        this.router.navigateByUrl(link.getAttribute('routerLink') || '/'); // navigation réelle
      });
    });

    window.addEventListener('resize', () => this.updateBubble());
  }

  private updateBubble() {
    const bubble = this.el.nativeElement.querySelector('.bubble');
    if (!bubble) return;
    const activeLink = this.el.nativeElement.querySelector('.nav a.active') ||
                       this.el.nativeElement.querySelector('.nav a');
    if (activeLink) this.moveBubble(activeLink as HTMLElement);
  }

  private moveBubble(target: HTMLElement) {
    const nav = this.el.nativeElement.querySelector('.nav');
    const bubble = this.el.nativeElement.querySelector('.bubble');
    if (!nav || !bubble || !target) return;

    const rect = target.getBoundingClientRect();
    const navRect = nav.getBoundingClientRect();
    const x = rect.left - navRect.left;
    bubble.style.transform = `translateX(${x}px)`;
    bubble.style.width = `${rect.width}px`;
  }

  private initCustomCursor() {
    const cursor = this.el.nativeElement.querySelector('.custom-cursor') as HTMLElement;
    if (!cursor) return;

    window.addEventListener('mousemove', (e: MouseEvent) => {
      cursor.style.top = `${e.clientY}px`;
      cursor.style.left = `${e.clientX}px`;
    });

    const hoverTargets = this.el.nativeElement.querySelectorAll('a, .switcher__option') as NodeListOf<HTMLElement>;
    hoverTargets.forEach((el) => {
      this.renderer.listen(el, 'mouseenter', () => cursor.classList.add('custom-cursor--link'));
      this.renderer.listen(el, 'mouseleave', () => cursor.classList.remove('custom-cursor--link'));
    });
  }
}
