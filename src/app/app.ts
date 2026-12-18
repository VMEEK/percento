import { Component, signal } from '@angular/core';
import { IonApp, IonRouterOutlet, IonToast } from '@ionic/angular';

@Component({
  selector: 'app-root',
  imports: [IonApp, IonRouterOutlet],
  template: `<ion-app><ion-router-outlet /></ion-app>`,
})
export class App {
  protected readonly title = signal('percento');
}
