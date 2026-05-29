import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Hero } from '../../sections/hero/hero';
import { SignatureLooks } from '../../sections/signature-looks/signature-looks';
import { TransformationGallery } from '../../sections/transformation-gallery/transformation-gallery';
import { LookBook } from '../../sections/look-book/look-book';
import { Stylists } from '../../sections/stylists/stylists';
import { Experience } from '../../sections/experience/experience';
import { Testimonials } from '../../sections/testimonials/testimonials';
import { Booking } from '../../sections/booking/booking';
import { InstagramFeed } from '../../sections/instagram-feed/instagram-feed';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    Hero,
    SignatureLooks,
    TransformationGallery,
    LookBook,
    Stylists,
    Experience,
    Testimonials,
    Booking,
    InstagramFeed
  ],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home { }
