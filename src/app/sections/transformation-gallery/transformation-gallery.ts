import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-transformation-gallery',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './transformation-gallery.html',
  styleUrl: './transformation-gallery.css',
})
export class TransformationGallery {
  sliderValue = signal(50);

  onSliderInput(event: Event) {
    const input = event.target as HTMLInputElement;
    this.sliderValue.set(parseInt(input.value));
  }
}
