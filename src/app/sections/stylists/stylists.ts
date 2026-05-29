import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-stylists',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './stylists.html',
  styleUrl: './stylists.css',
})
export class Stylists {
  team = [
    {
      name: 'Elena Valli',
      role: 'Creative Director & Hair Artist',
      bio: 'With over 15 years in high-fashion editorial styling, Elena brings a cinematic vision to every transformation.',
      image: 'https://images.unsplash.com/photo-1595959183082-7b570b7e08e2?q=80&w=1936&auto=format&fit=crop'
    },
    {
      name: 'Julian Thorne',
      role: 'Master Color Specialist',
      bio: 'A pioneer in dimensional color techniques, Julian specializes in creating bespoke hues that radiate elegance.',
      image: 'https://images.unsplash.com/photo-1534030347209-c87ae369ad0c?q=80&w=1887&auto=format&fit=crop'
    },
    {
      name: 'Sophia Chen',
      role: 'Bridal Beauty Expert',
      bio: 'Sophia\'s artistry focuses on ethereal radiance, ensuring every bride feels like a masterpiece on her day.',
      image: 'https://images.unsplash.com/photo-1580489140c84-9fb1e3505191?q=80&w=1912&auto=format&fit=crop'
    }
  ];
}
