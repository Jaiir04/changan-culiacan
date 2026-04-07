import { Component, OnDestroy, OnInit, signal } from '@angular/core';
import { RouterOutlet, NavigationEnd, Router } from '@angular/router';
import { MatIconRegistry } from '@angular/material/icon';
import { DomSanitizer } from '@angular/platform-browser';
import { ICONS } from './shared/icons';
import { LoaderComponent } from './shared/components/loader/loader.component';
import { SubSink } from 'subsink';
import { LoadingService } from './services/loading.service';
import { debounceTime } from 'rxjs';
import { GoogleTagManagerService } from 'angular-google-tag-manager';
import { environment } from '../environments/environment.development';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    LoaderComponent,

  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent implements OnInit, OnDestroy {

  public itsLoading = signal(false);

  private subs = new SubSink();

  constructor(
    private iconRegistry: MatIconRegistry,
    private sanitizer: DomSanitizer,
    private loadingService: LoadingService,
    private gtmService: GoogleTagManagerService,
    private router: Router
  ) {
    Object.keys(ICONS).forEach(name => {
      this.iconRegistry.addSvgIcon(name, this.sanitizer.bypassSecurityTrustResourceUrl(`${ICONS[name as keyof typeof ICONS]}`));
    });
  }

  ngOnInit(): void {
    this.subs.add(
      this.loadingService.loading.pipe(debounceTime(10)).subscribe((l) => this.itsLoading.update(() => l))
    );

    this.router.events.forEach(item => {
      if (item instanceof NavigationEnd) {
        const gtmTag = {
          event: 'page',
          pageName: item.url
        };

        if (environment.tagManager) {
        this.gtmService.pushTag(gtmTag);
        }

      }
    });
  }

  ngOnDestroy(): void {

  }
}
