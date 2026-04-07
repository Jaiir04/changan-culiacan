import { Component, HostListener, Inject, OnInit, PLATFORM_ID, signal } from '@angular/core';
import { MaterialModule } from '../../material.module';
import { isPlatformBrowser } from '@angular/common';
import { SharedModule } from '../../shared.module';
import { URLS_VIDEOS } from '../../data';

@Component({
  selector: 'app-post-sale',
  standalone: true,
  imports: [
    SharedModule,
    MaterialModule,
  ],
  templateUrl: './post-sale.component.html',
  styleUrl: './post-sale.component.scss'
})
export class PostSaleComponent implements OnInit {
  public itsMobile = signal(false);
  public URLS_VIDEOS = URLS_VIDEOS;


  @HostListener('window:resize', ['$event'])
  onResize(event: any) {
    this.itsMobile.update(() => event.target.innerWidth < 768);
  }


  constructor(
    @Inject(PLATFORM_ID) private platformId: string,
  ) {

  }

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.itsMobile.update(() => window.innerWidth < 768);
    }
  }
}
