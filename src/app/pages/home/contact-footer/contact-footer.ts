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
    // Plugin register karayla visru naka
    gsap.registerPlugin(ScrollTrigger);
  }

  ngAfterViewInit(): void {
    
    // 1. CTA Strip Animation (Left to Right Slide)
    gsap.from('.cta-strip', {
      scrollTrigger: {
        trigger: '.footer-section', // Footer dislya-dislya chalu hoil
        start: 'top 85%',           // Thoda lavkar
        toggleActions: 'play none none reverse'
      },
      x: -100,      // Left kadun yeil
      opacity: 0,   // Invisible asel
      duration: 1,
      ease: 'power3.out'
    });

    // 2. Footer Columns Animation (Ek-ek var yetil)
    gsap.from('.footer-col', {
      scrollTrigger: {
        trigger: '.footer-container',
        start: 'top 90%',
      },
      y: 50,        // Khali hun var yeil
      opacity: 0,
      duration: 0.8,
      stagger: 0.2, // ★ 0.2s cha gap pratyek column madhe
      delay: 0.5,   // CTA aalyavar ardha second thambun he yeil
      ease: 'back.out(1.7)' // Thoda bounce effect
    });

    // 3. Copyright Text (Fade In)
    gsap.from('.copyright', {
      scrollTrigger: {
        trigger: '.footer-container',
        start: 'bottom 100%',
      },
      opacity: 0,
      y: 20,
      duration: 1,
      delay: 1.5, // Saglyat shevati yeil
      ease: 'power2.out'
    });
  }
}