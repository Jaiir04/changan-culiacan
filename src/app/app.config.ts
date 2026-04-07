import { ApplicationConfig, provideZoneChangeDetection, isDevMode, importProvidersFrom } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { provideClientHydration } from '@angular/platform-browser';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { provideHttpClient, withFetch } from '@angular/common/http';
import { TranslocoHttpLoader } from './transloco-loader';
import { provideTransloco } from '@jsverse/transloco';
import { provideEnvironmentNgxMask } from 'ngx-mask';


import { provideLottieOptions } from 'ngx-lottie';
import player from 'lottie-web';
import { GoogleTagManagerModule } from 'angular-google-tag-manager';
import { PixelModule } from 'ngx-pixel-eventid';
import { environment } from '../environments/environment.development';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideClientHydration(),
    provideAnimationsAsync(),
    provideHttpClient(withFetch()),
    provideTransloco({
      config: {
        availableLangs: ['es'],
        defaultLang: 'es',
        // Remove this option if your application doesn't support changing language in runtime.
        reRenderOnLangChange: false,
        prodMode: !isDevMode(),
      },
      loader: TranslocoHttpLoader
    }),
    provideRouter(routes),
    provideEnvironmentNgxMask(),
    provideLottieOptions({
      player: () => player,
    }),

  importProvidersFrom(
  environment.tagManager
    ? [
        GoogleTagManagerModule.forRoot({
          id: environment.tagManager,
        }),
        // PixelModule.forRoot({ enabled: false, pixelId: environment.pixelId })
      ]
    : [
        // PixelModule.forRoot({ enabled: false, pixelId: environment.pixelId })
      ]
    ),

    ]
  };