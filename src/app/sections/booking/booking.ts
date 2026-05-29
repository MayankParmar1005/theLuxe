import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-booking',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './booking.html',
  styleUrl: './booking.css',
})
export class Booking {
  isSubmitted = signal(false);

  onSubmit() {
    this.isSubmitted.set(true);
    setTimeout(() => this.isSubmitted.set(false), 5000);
  }
}
