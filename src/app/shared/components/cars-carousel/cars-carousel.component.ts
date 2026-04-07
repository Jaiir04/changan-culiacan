import { CarCarouselItemComponent } from './car-carousel-item/car-carousel-item.component';
import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { SharedModule } from '../../shared.module';
import { CARS } from '../../data';

@Component({
  selector: 'app-cars-carousel',
  standalone: true,
  imports: [CarCarouselItemComponent, SharedModule],
  templateUrl: './cars-carousel.component.html',
  styleUrl: './cars-carousel.component.scss',
  schemas: [CUSTOM_ELEMENTS_SCHEMA],

})
export class CarsCarouselComponent {

  public cars = CARS;

}
