import { Component, Inject, OnInit, PLATFORM_ID } from '@angular/core';
import { NavBarComponent } from '../../shared/components/nav-bar/nav-bar.component';
import { PRIVACY } from '../../shared/legals';
import { FooterComponent } from '../../shared/components/footer/footer.component';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { ActivatedRoute } from '@angular/router';
import { isPlatformBrowser } from '@angular/common';


@Component({
  selector: 'app-privacy',
  standalone: true,
  imports: [
    NavBarComponent,
    FooterComponent,
  ],
  templateUrl: './privacy.component.html',
  styleUrl: './privacy.component.scss'
})
export class PrivacyComponent implements OnInit {
  public privacy: SafeHtml;

  constructor(
    private sanitizer: DomSanitizer,
    @Inject(PLATFORM_ID) private platformId: string,
    private activateRoute: ActivatedRoute
    ) {
    this.privacy = sanitizer.bypassSecurityTrustHtml(PRIVACY);
  }

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      window.scroll({ top: 0, behavior: 'smooth' });
    }
  }
}
