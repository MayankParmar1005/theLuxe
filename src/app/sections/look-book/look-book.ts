import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-look-book',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './look-book.html',
  styleUrl: './look-book.css',
})
export class LookBook {
  looks = [
    { id: 1, title: 'Midnight Grace', category: 'Hair', image: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?q=80&w=2069&auto=format&fit=crop' },
    { id: 2, title: 'Golden Hour', category: 'Color', image: 'https://images.unsplash.com/photo-1634449571010-02389ed0f9b0?q=80&w=2070&auto=format&fit=crop' },
    { id: 3, title: 'Ethereal Bridal', category: 'Makeup', image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?q=80&w=2071&auto=format&fit=crop' },
    { id: 4, title: 'Noir Sculpt', category: 'Grooming', image: 'https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?q=80&w=1780&auto=format&fit=crop' },
    { id: 5, title: 'Luxe Waves', category: 'Styling', image: 'https://images.unsplash.com/photo-1522337360788-8b13df772ad5?q=80&w=2054&auto=format&fit=crop' },
    { id: 6, title: 'Avenue Chic', category: 'Fashion', image: 'https://images.unsplash.com/photo-1492106087820-71f1a00d2b11?q=80&w=1887&auto=format&fit=crop' },
    { id: 7, title: 'Silk Reflection', category: 'Care', image: 'https://images.unsplash.com/photo-1560869713-7d0a29430803?q=80&w=1969&auto=format&fit=crop' },
    { id: 8, title: 'Crimson Depth', category: 'Color', image: 'https://images.unsplash.com/photo-1605497788044-5a32c7078486?q=80&w=1887&auto=format&fit=crop' },
  ];
}
