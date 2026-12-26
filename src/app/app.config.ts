import { ApplicationConfig, inject, provideAppInitializer } from '@angular/core';
import { provideRouter, RouteReuseStrategy } from '@angular/router';
import { IonicRouteStrategy, provideIonicAngular } from '@ionic/angular';
import { routes } from './app.routes';
import { HistoryService } from './services/history.service';
import { LanguageService } from './services/language.service';
import { SettingsService } from './services/settings.service';

export const appConfig: ApplicationConfig = {
  providers: [
    { provide: RouteReuseStrategy, useClass: IonicRouteStrategy },
    provideIonicAngular({mode: 'md' }),
    provideRouter(routes),
      provideAppInitializer(() => {
      const lang = inject(LanguageService);
      const settings = inject(SettingsService);
      const history = inject(HistoryService);
      return Promise.all([lang.init(), settings.init(), history.init()]);
    }),
  
  ],
};
