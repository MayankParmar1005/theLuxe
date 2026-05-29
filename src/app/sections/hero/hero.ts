import { Component, AfterViewInit, ElementRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { gsap } from 'gsap';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './hero.html',
  styleUrl: './hero.css',
})
export class Hero implements AfterViewInit {
  @ViewChild('heroContent') heroContent!: ElementRef;
  @ViewChild('bgImage') bgImage!: ElementRef;

  ngAfterViewInit() {
    const tl = gsap.timeline();

    tl.from(this.bgImage.nativeElement, {
      scale: 1.2,
      duration: 3,
      ease: 'power2.out',
    })
      .from(this.heroContent.nativeElement.querySelectorAll('.reveal'), {
        y: 50,
        opacity: 0,
        duration: 1.2,
        stagger: 0.2,
        ease: 'power3.out',
      }, '-=2');

    // Continuous slow zoom effect
    gsap.to(this.bgImage.nativeElement, {
      scale: 1.1,
      duration: 20,
      repeat: -1,
      yoyo: true,
      ease: 'none'
    });
  }
}
