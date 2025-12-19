import { Component, AfterViewInit, ViewChild, ElementRef } from '@angular/core';
import { gsap } from 'gsap';
import { TrainingZonesComponent } from '../training-zones/training-zones';
import { WhyChooseUsComponent } from './why-choose-us/why-choose-us';
import { ContactFooterComponent } from './contact-footer/contact-footer';
import Lenis from 'lenis';
// IMPORTANT: Path change jhala ahe

@Component({
  selector: 'app-home',
  standalone: true,
  // Ithe Import kara
  imports: [TrainingZonesComponent, WhyChooseUsComponent, ContactFooterComponent],
  templateUrl: './home.html',
  styleUrls: ['./home.css'],
})
export class Home implements AfterViewInit {
// ▼▼▼ हे नवीन ॲड करा ▼▼▼
  videoPath: string = '/assets/video/gym-hero.mp4'; 
  // ▲▲▲ ▲▲▲

  @ViewChild('mainnavbar', { static: true }) navbar!: ElementRef<HTMLElement>;
  ngAfterViewInit(): void {
 

    // --- EXISTING ANIMATIONS ---
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    tl.from(this.navbar.nativeElement, {
      y: -100,
      opacity: 0,
      duration: 1,
    })
      .from('.line-1', { x: -80, y: -60, opacity: 0, duration: 0.8 }, '-=0.3')
      .from('.line-2', { scale: 0.8, opacity: 0, duration: 0.6 }, '-=0.4')
      .from('.line-3', { y: 60, opacity: 0, duration: 0.8 }, '-=0.3');
  }

  scrollTo(id: string) {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }
}
