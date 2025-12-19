import { Component, AfterViewInit, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

@Component({
  selector: 'app-why-choose-us',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './why-choose-us.html',
  styleUrls: ['./why-choose-us.css']
})
export class WhyChooseUsComponent implements AfterViewInit {

  constructor(private el: ElementRef) {
    gsap.registerPlugin(ScrollTrigger);
  }

  ngAfterViewInit(): void {
    // 1. Counting Animation (Juna logic)
    const counters = this.el.nativeElement.querySelectorAll('.counter');
    counters.forEach((counter: any) => {
      const target = +counter.getAttribute('data-target');
      gsap.to(counter, {
        innerText: target,
        duration: 2,
        snap: { innerText: 1 },
        scrollTrigger: {
          trigger: counter,
          start: 'top 85%',
          toggleActions: 'play none none reverse'
        }
      });
    });

    // 2. Entrance Animation (Cards khali hun var yetil)
    gsap.from('.feature-card', {
      scrollTrigger: {
        trigger: '.features-grid',
        start: 'top 80%',
      },
      y: 100,
      opacity: 0,
      duration: 1,
      stagger: 0.2,
      ease: 'back.out(1.7)' // Thoda bounce effect
    });
  }

  // --- 3D TILT LOGIC (Mouse halchalivar card firnar) ---
  
  onMouseMove(event: MouseEvent, card: HTMLDivElement) {
    const rect = card.getBoundingClientRect();
    const x = event.clientX - rect.left; // Mouse position inside card
    const y = event.clientY - rect.top;
    
    // Calculate rotation
    const xMid = rect.width / 2;
    const yMid = rect.height / 2;
    
    // Max rotation 20 degrees
    const xRotate = ((y - yMid) / yMid) * -15; 
    const yRotate = ((x - xMid) / xMid) * 15;

    // Apply simple transform directly
    card.style.transform = `perspective(1000px) rotateX(${xRotate}deg) rotateY(${yRotate}deg) scale(1.05)`;
  }

  onMouseLeave(card: HTMLDivElement) {
    // Mouse gelyavar card parat saral (flat) hoil
    card.style.transform = `perspective(1000px) rotateX(0) rotateY(0) scale(1)`;
  }
}