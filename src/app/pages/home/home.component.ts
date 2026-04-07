import {
  Component,
  HostListener,
  Inject,
  OnDestroy,
  OnInit,
  PLATFORM_ID,
  signal,
} from '@angular/core';
import { CarsCarouselComponent } from '../../shared/components/cars-carousel/cars-carousel.component';
import { BrandPhrasesComponent } from '../../shared/components/brand-phrases/brand-phrases.component';
import { DriveTestComponent } from '../../shared/components/drive-test/drive-test.component';
import { PostSaleComponent } from '../../shared/components/post-sale/post-sale.component';
import { LocationComponent } from '../../shared/components/location/location.component';
import { ContactComponent } from '../../shared/components/contact/contact.component';
import { NavBarComponent } from '../../shared/components/nav-bar/nav-bar.component';
import { FooterComponent } from '../../shared/components/footer/footer.component';
import { BrandComponent } from '../../shared/components/brand/brand.component';
import { MaterialModule } from '../../shared/material.module';
import { SharedModule } from '../../shared/shared.module';
import { isPlatformBrowser } from '@angular/common';
import { URLS_VIDEOS } from '../../shared/data';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    SharedModule,
    MaterialModule,
    BrandComponent,
    NavBarComponent,
    CarsCarouselComponent,
    BrandPhrasesComponent,
    DriveTestComponent,
    PostSaleComponent,
    LocationComponent,
    ContactComponent,
    FooterComponent,
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent implements OnInit, OnDestroy {
  private subs = new Subscription();
  public itsMobile = signal(false);
  public URLS_VIDEOS = URLS_VIDEOS;

  @HostListener('window:resize', ['$event'])
  onResize(event: any) {
    this.itsMobile.update(() => event.target.innerWidth < 768);
  }

  constructor(@Inject(PLATFORM_ID) private platformId: string) { }

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.itsMobile.update(() => window.innerWidth < 768);
    }
  }

  ngOnDestroy(): void {
    this.subs.unsubscribe();
  }
}
