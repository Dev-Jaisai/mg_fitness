import { Component, AfterViewInit, ViewChild, ElementRef, HostListener, OnInit } from '@angular/core';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TrainingZonesComponent } from '../training-zones/training-zones';
import { WhyChooseUsComponent } from './why-choose-us/why-choose-us';
import { ContactFooterComponent } from './contact-footer/contact-footer';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [TrainingZonesComponent, WhyChooseUsComponent, ContactFooterComponent],
  templateUrl: './home.html',
  styleUrls: ['./home.css'],
})
export class Home implements AfterViewInit, OnInit {
  videoPath: string = '/assets/video/gym-hero.mp4'; 
  private resizeTimeout: any;

  @ViewChild('mainnavbar', { static: true }) navbar!: ElementRef<HTMLElement>;

  ngOnInit(): void {
    gsap.registerPlugin(ScrollTrigger);
  }

  ngAfterViewInit(): void {
    // --- NAVBAR ENTRANCE ANIMATION ---
    gsap.from(this.navbar.nativeElement, {
      y: -100,
      opacity: 0,
      duration: 1,
      ease: 'power3.out'
    });

    // --- HERO SECTION ANIMATIONS ---
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    // Text animations
    tl.from('.line-1', { 
      x: -100, 
      opacity: 0, 
      duration: 0.8,
      ease: "back.out(1.7)"
    })
    .from('.line-2', { 
      scale: 0, 
      rotation: -10,
      opacity: 0, 
      duration: 0.7,
      ease: "elastic.out(1, 0.5)"
    }, '-=0.4')
    .from('.line-3', { 
      y: 60, 
      opacity: 0, 
      duration: 0.8,
      ease: "power4.out"
    }, '-=0.3')
    .from('.hero-content p', {
      opacity: 0,
      y: 20,
      duration: 0.6
    }, '-=0.2')
    .from('.hero-buttons', {
      opacity: 0,
      y: 20,
      duration: 0.6,
      stagger: 0.1
    }, '-=0.2');

    // Section reveal animations
    this.setupSectionReveals();
    
    // REMOVED: this.setupNavbarScrollEffect();
  }

  private setupSectionReveals(): void {
    // Animate zones section
    gsap.from('#zones', {
      scrollTrigger: {
        trigger: '#zones',
        start: 'top 80%',
        toggleActions: 'play none none none'
      },
      y: 50,
      opacity: 0,
      duration: 1,
      ease: 'power3.out'
    });

    // Animate mission section
    gsap.from('#mission', {
      scrollTrigger: {
        trigger: '#mission',
        start: 'top 80%',
        toggleActions: 'play none none none'
      },
      y: 50,
      opacity: 0,
      duration: 1,
      ease: 'power3.out',
      delay: 0.2
    });

    // Animate contact section
    gsap.from('#connect', {
      scrollTrigger: {
        trigger: '#connect',
        start: 'top 80%',
        toggleActions: 'play none none none'
      },
      y: 50,
      opacity: 0,
      duration: 1,
      ease: 'power3.out',
      delay: 0.4
    });
  }

  scrollTo(id: string): void {
    const element = document.getElementById(id);
    if (element) {
      const navbarHeight = this.navbar.nativeElement.offsetHeight;
      const offset = navbarHeight + 20;
      
      window.scrollTo({
        top: element.offsetTop - offset,
        behavior: 'smooth'
      });
    }
  }

  @HostListener('window:resize')
  onResize(): void {
    clearTimeout(this.resizeTimeout);
    this.resizeTimeout = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 150);
  }

  ngOnDestroy(): void {
    ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    clearTimeout(this.resizeTimeout);
  }
}