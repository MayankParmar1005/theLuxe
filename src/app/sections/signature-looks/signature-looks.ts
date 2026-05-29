import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-signature-looks',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './signature-looks.html',
  styleUrl: './signature-looks.css',
})
export class SignatureLooks {
  services = [
    {
      id: 'hair-styling',
      title: 'Hair Styling',
      subtitle: 'Artistry in Every Strand',
      image: 'assets/images/service_hair.png',
      link: '#booking'
    },
    {
      id: 'hair-color',
      title: 'Hair Color',
      subtitle: 'Dimensional Color Art',
      image: 'assets/images/service_color.png',
      link: '#booking'
    },
    {
      id: 'bridal',
      title: 'Bridal Makeup',
      subtitle: 'Your Most Radiant Self',
      image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?q=80&w=2071&auto=format&fit=crop',
      link: '#booking'
    },
    {
      id: 'spa',
      title: 'Luxury Spa',
      subtitle: 'Pure Holistic Escape',
      image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=2070&auto=format&fit=crop',
      link: '#booking'
    },
    {
      id: 'grooming',
      title: 'Men\'s Grooming',
      subtitle: 'Refined Masculine Style',
      image: 'https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?q=80&w=1780&auto=format&fit=crop',
      link: '#booking'
    }
  ];
}
