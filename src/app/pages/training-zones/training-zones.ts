import { Component, AfterViewInit, ElementRef, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { gsap } from 'gsap';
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
    gsap.registerPlugin(ScrollTrigger);
  }

  ngAfterViewInit(): void {
    
    // 1. HEADER MARQUEE (Train Effect - तसाच ठेवा)
    const headerWrapper = this.el.nativeElement.querySelector('.header-wrapper');
    if (headerWrapper) {
      this.headerTween = gsap.to(headerWrapper, {
        xPercent: -50, 
        repeat: -1,   
        duration: 8,  
        ease: 'none', 
      });
    }

    // --- 2. CULT.FIT STYLE PARALLAX EFFECT (Navin Code) ---
    
    // Grid मधील सर्व कार्ड्स निवडा
    const cards = this.el.nativeElement.querySelectorAll('.gallery-card');

    cards.forEach((card: any) => {
      const img = card.querySelector('img'); // कार्डमधील इमेज शोधा

      // Animation: इमेज स्क्रोल करताना Zoom होईल
      gsap.to(img, {
        scale: 1.2, // 20% Zoom होईल
        ease: 'none', // Linear speed (महत्वाचे)
        scrollTrigger: {
          trigger: card,      // जेव्हा कार्ड स्क्रीनवर येईल
          start: 'top bottom', // कार्ड खाली दिसताच सुरू होईल
          end: 'bottom top',   // कार्ड वर गेल्यावर संपेल
          scrub: 1             // ★ MAGIC: स्क्रोल सोबत ॲनिमेशन चालेल (Smoothness साठी 1)
        }
      });
    });

  }

  ngOnDestroy(): void {
    if (this.headerTween) {
      this.headerTween.kill();
    }
  }
}