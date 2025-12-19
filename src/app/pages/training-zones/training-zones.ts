import { Component, AfterViewInit, ElementRef, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { gsap } from 'gsap';
// 1. ScrollTrigger IMPORT kara
import { ScrollTrigger } from 'gsap/ScrollTrigger';

@Component({
  selector: 'app-training-zones',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './training-zones.html',
  styleUrls: ['./training-zones.css']
})
export class TrainingZonesComponent implements AfterViewInit, OnDestroy {

  private headerTween: gsap.core.Tween | undefined;

  constructor(private el: ElementRef) {
    // 2. Plugin REGISTER kara
    gsap.registerPlugin(ScrollTrigger);
  }

  ngAfterViewInit(): void {
    
    // --- PART 1: HEADER MARQUEE (Juna 'Train' wala code) ---
    const headerWrapper = this.el.nativeElement.querySelector('.header-wrapper');
    if (headerWrapper) {
      this.headerTween = gsap.to(headerWrapper, {
        xPercent: -50, 
        repeat: -1,   
        duration: 10,  
        ease: 'none', 
      });
    }

    // --- PART 2: CARDS SCROLL ANIMATION (Navin 'Ek Ek' wala code) ---
    
    // Cards select kara (Grid madhle)
    // Note: '.gallery-grid .gallery-card' vapara mhanje fakt grid madhle cards animate hotil
    const cards = this.el.nativeElement.querySelectorAll('.gallery-grid .gallery-card');

    if (cards.length > 0) {
      gsap.from(cards, {
        scrollTrigger: {
          trigger: '.gallery-grid', // Jevha grid screen var yeil
          start: 'top 85%',         // Thoda lavkar chalu hoil (85% viewport)
          toggleActions: 'play none none reverse' // Var gelyavar parat animate hoil
        },
        y: 100,       // 100px khali hun var yeil
        opacity: 0,   // Invisible asun visible hoil
        duration: 2,  // Animation time
        stagger: 0.2, // ★ MAHATTVACHA: Ha 'ek ek' effect deto (0.2s gap)
        ease: 'power4.out' // Smooth landing
      });
    }
  }

  ngOnDestroy(): void {
    if (this.headerTween) {
      this.headerTween.kill();
    }
  }
}