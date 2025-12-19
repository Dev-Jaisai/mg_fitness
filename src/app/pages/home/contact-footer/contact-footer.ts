import { Component, AfterViewInit, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

@Component({
  selector: 'app-contact-footer',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './contact-footer.html',
  styleUrls: ['./contact-footer.css']
})
export class ContactFooterComponent implements AfterViewInit {

  constructor(private el: ElementRef) {
    gsap.registerPlugin(ScrollTrigger);
  }

  ngAfterViewInit(): void {
    
    // 1. CTA Strip Animation
    gsap.from('.cta-strip', {
      scrollTrigger: {
        trigger: '.footer-section',
        start: 'top 85%',
        toggleActions: 'play none none reverse'
      },
      x: -100,
      opacity: 0,
      duration: 1,
      ease: 'power3.out'
    });

    // 2. Footer Columns Animation
    gsap.from('.footer-col', {
      scrollTrigger: {
        trigger: '.footer-container',
        start: 'top 90%',
        toggleActions: 'play none none reverse'
      },
      y: 50,
      opacity: 0,
      duration: 0.8,
      stagger: 0.2,
      delay: 0.5,
      ease: 'back.out(1.7)'
    });

    // 3. Copyright Text - FIXED: Remove the animation or change trigger
    gsap.from('.copyright', {
      scrollTrigger: {
        trigger: '.footer-grid', // Change trigger to footer-grid
        start: 'bottom 90%',
        toggleActions: 'play none none reverse'
      },
      opacity: 0,
      y: 20,
      duration: 1,
      delay: 0.8,
      ease: 'power2.out'
    });
  }
}