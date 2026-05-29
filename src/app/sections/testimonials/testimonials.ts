import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-testimonials',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './testimonials.html',
  styleUrl: './testimonials.css',
})
export class Testimonials {
  reviews = [
    {
      text: "The Luxe reimagined my entire concept of a salon experience. The attention to detail and the cinematic atmosphere make every visit feel like a red-carpet event.",
      author: "Isabella Rossi",
      role: "Fashion Consultant"
    },
    {
      text: "Never before have I encountered such artistry in hair color. Julian Thorne is a visionary who truly understands the science and soul of beauty.",
      author: "Marcus Sterling",
      role: "Creative Director"
    },
    {
      text: "A sanctuary of peace in the heart of the city. The bridal experience was ethereal, leaving me more radiant than I ever imagined.",
      author: "Alexandra Dubois",
      role: "Architect"
    }
  ];

  currentIndex = signal(0);

  next() {
    this.currentIndex.update(i => (i + 1) % this.reviews.length);
  }

  prev() {
    this.currentIndex.update(i => (i - 1 + this.reviews.length) % this.reviews.length);
  }
}
