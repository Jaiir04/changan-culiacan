import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { GalleryComponent, GalleryItem } from '@daelmaak/ngx-gallery';
import { CarData } from '../../../interfaces/car.interface';
import { Component, Inject, OnInit } from '@angular/core';
import { MaterialModule } from '../../material.module';


@Component({
  selector: 'app-car-gallery',
  standalone: true,
  imports: [GalleryComponent, MaterialModule],
  templateUrl: './car-gallery.component.html',
  styleUrl: './car-gallery.component.scss'
})
export class CarGalleryComponent implements OnInit {
  public images: GalleryItem[] = [];

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: CarData,
    private dialogRef: MatDialogRef<CarGalleryComponent>,
  ) { }

  ngOnInit(): void {
    this.parseImages();
  }

  public close() {
    this.dialogRef.close();
  }

  private parseImages() {
    this.images = this.data.gallery.map((d) => ({ src: d, thumbSrc: d }));
    if (!this.data.videos.length) return;

    this.data.videos.forEach(element => this.images.push({ src: element, thumbSrc: element, video: true }));
  }
}
