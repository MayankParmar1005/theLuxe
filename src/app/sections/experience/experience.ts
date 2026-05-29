import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './experience.html',
  styleUrl: './experience.css',
})
export class Experience {
  pillars = [
    {
      title: 'Personalized Consultation',
      description: 'Your journey begins with a deep, cinematic exploration of your unique style and aspirations. We listen, we vision, we create.',
      image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=2070&auto=format&fit=crop',
      reversed: false
    },
    {
      title: 'Premium Products',
      description: 'We curate only the finest sustainable elixirs and luxury formulas to ensure your transformation is as healthy as it is beautiful.',
      image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=2070&auto=format&fit=crop',
      reversed: true
    },
    {
      title: 'Relaxing Ambience',
      description: 'Step into a sanctuary designed for the senses. Every detail, from lighting to scent, is orchestrated for your ultimate peace.',
      image: 'https://images.unsplash.com/photo-1600334129128-685c5582fd35?q=80&w=2070&auto=format&fit=crop',
      reversed: false
    }
  ];
}
