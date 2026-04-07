import { Component } from '@angular/core';
import { SharedModule } from '../../shared.module';
import { MaterialModule } from '../../material.module';
import { LOCATION_IFRAME, LOCATION_URL } from '../../data';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-location',
  standalone: true,
  imports: [
    SharedModule,
    MaterialModule
  ],
  templateUrl: './location.component.html',
  styleUrl: './location.component.scss'
})
export class LocationComponent {

  public url: SafeResourceUrl;
  public urlMaps: SafeResourceUrl;

  constructor(
    private sanitizer: DomSanitizer,
  ) {
    this.url = this.sanitizer.bypassSecurityTrustResourceUrl(LOCATION_IFRAME);
    this.urlMaps = this.sanitizer.bypassSecurityTrustResourceUrl(LOCATION_URL);
  }

}
