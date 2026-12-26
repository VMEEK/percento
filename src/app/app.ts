import { Component, inject, OnInit, signal } from '@angular/core';
import { IonApp, IonRouterOutlet, IonToast } from '@ionic/angular';
import { UpdateService } from './services/update.service';

@Component({
  selector: 'app-root',
  imports: [IonApp, IonRouterOutlet],
  template: `<ion-app><ion-router-outlet /></ion-app>`,
})
export class App implements OnInit{
  protected readonly title = signal('percento');
private updateService = inject(UpdateService);

ngOnInit(): void {
  this.updateService.init();
}
}
