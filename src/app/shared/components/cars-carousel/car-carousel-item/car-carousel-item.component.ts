import { CarGalleryComponent } from '../../car-gallery/car-gallery.component';
import { CarData } from '../../../../interfaces/car.interface';
import { MaterialModule } from '../../../material.module';
import { SharedModule } from '../../../shared.module';
import { MatDialog } from '@angular/material/dialog';
import { Component, Input } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-car-carousel-item',
  standalone: true,
  imports: [
    SharedModule,
    MaterialModule,
    CurrencyPipe,
    RouterLink,
  ],
  templateUrl: './car-carousel-item.component.html',
  styleUrl: './car-carousel-item.component.scss'
})
export class CarCarouselItemComponent {

  @Input() car!: CarData;

  constructor(private dialog: MatDialog) { }

  public showGallery() {
    this.dialog.open(CarGalleryComponent, {
      data: this.car,
      width: '95vw',
      maxWidth: '1024px',
      height: '95vh',
      maxHeight: '630px',
      panelClass: ['ch-gallery-dialog']
    });
  }
}
