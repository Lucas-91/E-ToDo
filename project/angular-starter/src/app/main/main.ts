import { Component, AfterViewInit, ElementRef, Renderer2 } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import SplitText from 'gsap/SplitText';
import Lenis from '@studio-freight/lenis';

@Component({
  selector: 'app-main',
  templateUrl: './main.html',
  styleUrls: ['./main.css'],
  standalone: true,
  imports: [CommonModule],
})
export class Main implements AfterViewInit {
  constructor(private el: ElementRef, private renderer: Renderer2, private router: Router) {}

  ngAfterViewInit(): void {
    gsap.registerPlugin(ScrollTrigger, SplitText);
    const lenis = new Lenis();
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);

    // ===== CUSTOM CURSOR =====
    const cursor = this.el.nativeElement.querySelector('.custom-cursor') as HTMLDivElement;
    const links = this.el.nativeElement.querySelectorAll('a, button, #nav-btn') as NodeListOf<HTMLElement>;

    links.forEach((link: HTMLElement) => {
      this.renderer.listen(link, 'mouseover', () => cursor.classList.add('custom-cursor--link'));
      this.renderer.listen(link, 'mouseout', () => cursor.classList.remove('custom-cursor--link'));
    });

    let initCursor = false;
    const moveCursor = (x: number, y: number) => {
      if (!initCursor) {
        gsap.to(cursor, { duration: 0.5, opacity: 1 });
        initCursor = true;
      }
      gsap.set(cursor, { top: y, left: x });
    };
    window.addEventListener('mousemove', (e: MouseEvent) => moveCursor(e.clientX, e.clientY));
    window.addEventListener('touchmove', (e: TouchEvent) => moveCursor(e.touches[0].clientX, e.touches[0].clientY));
    window.addEventListener('mouseout', () => {
      gsap.to(cursor, { duration: 0.3, opacity: 0 });
      initCursor = false;
    });

    // ===== FLEX SECTION HOVER =====
    const flexSlides = this.el.nativeElement.querySelectorAll('.flex-slide') as NodeListOf<HTMLElement>;
    flexSlides.forEach(slide => {
      this.renderer.listen(slide, 'mouseenter', () => {
        const title = slide.querySelector('.flex-title') as HTMLElement;
        const about = slide.querySelector('.flex-about') as HTMLElement;
        if (title) gsap.to(title, { rotate: 0, top: '10%', duration: 0.5 });
        if (about) gsap.to(about, { opacity: 1, duration: 0.5 });
      });
      this.renderer.listen(slide, 'mouseleave', () => {
        const title = slide.querySelector('.flex-title') as HTMLElement;
        const about = slide.querySelector('.flex-about') as HTMLElement;
        if (title) gsap.to(title, { rotate: 90, top: '15%', duration: 0.5 });
        if (about) gsap.to(about, { opacity: 0, duration: 0.5 });
      });
    });

    // ===== ROTATING WORDS =====
    const words = this.el.nativeElement.querySelectorAll('.animated-words li') as NodeListOf<HTMLLIElement>;
    let currentIndex = 0;
    if (words.length > 0) {
      words[0].classList.add('active');
      window.addEventListener('scroll', () => {
        const scrollPercent = window.scrollY / (document.body.scrollHeight - window.innerHeight);
        const speedFactor = 5;
        const newIndex = Math.floor(scrollPercent * words.length * speedFactor) % words.length;
        if (newIndex !== currentIndex) {
          words[currentIndex].classList.remove('active');
          words[newIndex].classList.add('active');
          currentIndex = newIndex;
        }
      });
    }

    // ===== CAROUSEL =====
    const next = this.el.nativeElement.querySelector('.next') as HTMLElement | null;
    const prev = this.el.nativeElement.querySelector('.prev') as HTMLElement | null;
    const slide = this.el.nativeElement.querySelector('.slide') as HTMLElement | null;
    if (next && prev && slide) {
      next.addEventListener('click', () => {
        const items = slide.querySelectorAll('.item') as NodeListOf<HTMLElement>;
        slide.appendChild(items[0]);
      });
      prev.addEventListener('click', () => {
        const items = slide.querySelectorAll('.item') as NodeListOf<HTMLElement>;
        slide.prepend(items[items.length - 1]);
      });
    }

    // ===== ROUTE BUTTONS (Give it a try) =====
    const tryButtons = this.el.nativeElement.querySelectorAll('.seeMore button') as NodeListOf<HTMLButtonElement>;
    tryButtons.forEach((btn: HTMLButtonElement) => {
      this.renderer.listen(btn, 'click', () => {
        this.router.navigate(['/login']);
      });
    });
    // ============================================================
    // ===== IMAGE-MOTION + TRANSITION TO NEXT SECTION ============
    // ============================================================
    const imageSections = this.el.nativeElement.querySelectorAll('.image-motion') as NodeListOf<HTMLElement>;

    imageSections.forEach((section: HTMLElement) => {
      // Initial rotation
      gsap.set(section, {
        rotateX: 90,
        transformOrigin: '50% 0%'
      });

      // Main image-motion animation
      gsap.to(section, {
        rotateX: 0,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: section.parentElement as HTMLElement,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        }
      });

      // ===== Smooth transition to next section =====
      const nextSection = section.parentElement?.nextElementSibling as HTMLElement;

      if (nextSection) {
        gsap.fromTo(
          nextSection,
          { y: 200, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: section,
              start: 'bottom 80%',
              end: 'bottom 20%',
              scrub: true,
            },
          }
        );
      }
    });

    // ===== TEXT CONTENT =====
    const textSections = this.el.nativeElement.querySelectorAll('.text-content') as NodeListOf<HTMLElement>;
    textSections.forEach((section: HTMLElement) => {
      const textEl = section.querySelector('.text') as HTMLElement;
      if (!textEl) return;

      const split = new SplitText(textEl, { type: 'lines', linesClass: 'line-child' });

      gsap.fromTo(
        split.lines,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.2,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    });

    // ===== TITLES =====
    const titles = this.el.nativeElement.querySelectorAll('.title') as NodeListOf<HTMLElement>;
    titles.forEach((title: HTMLElement) => {
      gsap.fromTo(
        title,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: title,
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    });

    // ===== SUBTITLES =====
    const subtitles = this.el.nativeElement.querySelectorAll('.subtitle') as NodeListOf<HTMLElement>;
    subtitles.forEach((sub: HTMLElement) => {
      gsap.fromTo(
        sub,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          delay: 0.3,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sub,
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    });

    // ===== FEATURES =====
    const features = this.el.nativeElement.querySelectorAll('.feature') as NodeListOf<HTMLElement>;
    features.forEach((feature: HTMLElement) => {
      gsap.fromTo(
        feature,
        { opacity: 0, y: 50, scale: 0.9 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          stagger: 0.2,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: feature.parentElement as HTMLElement,
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    });
  }
}
