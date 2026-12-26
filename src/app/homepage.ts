import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { addIcons } from 'ionicons';
import { ChildrenComponent } from './pages/children/children.component';
import { MainChurchComponent } from './pages/main-church/main-church.component';
import { MINISTRIES } from './data';
import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonIcon,
  IonButton,
  IonButtons,
  IonToast,
  IonModal,
} from '@ionic/angular';
import { helpCircleOutline } from 'ionicons/icons';
import { Ministry } from './interfaces/ministry';
import { HistoryService } from './services/history.service';
import { SettingsService } from './services/settings.service';
import { LanguageService } from './services/language.service';
import { Capacitor } from '@capacitor/core';


@Component({
  selector: 'app-home',
  imports: [
    FormsModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonModal,
    IonContent,
    IonIcon,
    IonButton,
    IonButtons,
    IonToast,
    ChildrenComponent,
    MainChurchComponent,
  ],
  styleUrls: ['homepage.scss'],
  template: `
    <ion-header class="ion-no-border">
      <ion-toolbar class="app-toolbar">
        <div class="header-row">
          <div class="brand-group">
             <img src="icon-only.png" alt="Percento" class="brand-logo" />
            <div>
              <div class="brand-title">Percento</div>
              <div class="brand-sub">Mode: {{ settingsService.modeLabel() }}</div>
            </div>
          </div>
        </div>

        <ion-buttons slot="end">
          <ion-button aria-label="Help" (click)="helpOpen.set(true)">
            <ion-icon slot="icon-only" name="help-circle-outline" />
          </ion-button>
        </ion-buttons>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding">
      <div class="ministry-strip">
  @for (m of ministries; track m.id) {
    <button
      type="button"
      class="ministry-pill"
      [class.active]="activeMinistryId() === m.id"
      (click)="activeMinistryId.set(m.id)"
    >
      {{ m.id === 'children' ? langService.t().childrenMinistry : langService.t().mainChurch }}
    </button>
  }
</div>

      @if (activeMinistryId() === 'children') {
        <app-children [rules]="activeMinistry().rules" [ministry]="activeMinistry()" />
      } @else if (activeMinistryId() === 'main-church') {
        <app-main-church [rules]="activeMinistry().rules" [ministry]="activeMinistry()" />
      }

      <ion-toast
        [isOpen]="historyService.toastOpen()"
        [message]="historyService.toastMessage()"
        [color]="historyService.toastColor()"
        [duration]="2000"
        position="top"
        (didDismiss)="historyService.toastOpen.set(false)"
      />
    </ion-content>


    <ion-modal [isOpen]="helpOpen()" (didDismiss)="helpOpen.set(false)">
  <ng-template>
    <ion-header class="ion-no-border">
      <ion-toolbar class="clean-toolbar">
        <ion-title>{{ langService.t().helpTitle }}</ion-title>
        <ion-buttons slot="end">
          <ion-button class="modal-ok-link" (click)="helpOpen.set(false)">
            OK
          </ion-button>
        </ion-buttons>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding help-body">
     <div class="help-card">
  <h3>{{ langService.t().helpSec1Title }}</h3>

  <p><strong>{{ langService.t().childrenMinistry }}</strong></p>
  <ul>
    <li><strong>{{ langService.recipientName('National (N)') }}:</strong> 30%</li>
    <li><strong>{{ langService.recipientName('Area (A)') }}:</strong> 20%</li>
    <li><strong>{{ langService.recipientName('District (D)') }}:</strong> 15%</li>
    <li><strong>{{ langService.t().localChurch }}:</strong> 35%</li>
  </ul>

  <p style="margin-top: 10px;"><strong>{{ langService.t().mainChurch }}</strong></p>
<ul>
  <li><strong>{{ langService.recipientName('Central Funds') }}:</strong> 10%</li>
  <li><strong>{{ langService.recipientName('Area Funds') }}:</strong> 10%</li>
  <li><strong>{{ langService.recipientName('Missions') }}:</strong> 2%</li>
  <li><strong>{{ langService.recipientName('Bible School') }}:</strong> 1%</li>
  <li><strong>{{ langService.recipientName('Media') }}:</strong> 1%</li>
  <li><strong>{{ langService.t().localChurch }}:</strong> 76%</li>
</ul>

</div>


      <div class="help-card">
        <h3>{{ langService.t().helpSec2Title }}</h3>
        <p [innerHTML]="langService.t().helpSec2P1"></p>
        <p [innerHTML]="langService.t().helpSec2P2"></p>
        <ul>
          <li [innerHTML]="langService.t().helpSec2Li1"></li>
          <li [innerHTML]="langService.t().helpSec2Li2"></li>
        </ul>
      </div>

      <div class="help-card">
        <h3>{{ langService.t().helpSec3Title }}</h3>
        <p [innerHTML]="langService.t().helpSec3P1"></p>
      </div>

      <ion-button expand="block" fill="outline" class="help-ok-btn" (click)="helpOpen.set(false)">
        OK
      </ion-button>

      <div class="help-contact">
  <button type="button" class="help-contact-link" (click)="openWhatsApp()">
    {{ langService.t().contactDeveloper }}
  </button>
</div>


    </ion-content>
  </ng-template>
</ion-modal>

  `,
})
export class HomePage implements OnInit {
  historyService = inject(HistoryService);
  settingsService = inject(SettingsService);
  langService = inject(LanguageService);
  activeMinistryId = signal('children');

  readonly ministries: Ministry[] = MINISTRIES;
  activeMinistry = computed(
    () => this.ministries.find((m) => m.id === this.activeMinistryId()) ?? this.ministries[0],
  );

  helpOpen = signal(false);

  constructor() {
    addIcons({
      helpCircleOutline,
    });
  }

  openWhatsApp() {
  const phone = '237673316599'; // Replace with your 12-digit Cameroon number
  const text = encodeURIComponent('Hello from Percento!');
   if (Capacitor.isNativePlatform()) {
    window.location.href = `whatsapp://send?phone=${phone}&text=${text}`;
  } else {
    window.open(`https://wa.me{phone}?text=${text}`, '_blank', 'noopener,noreferrer');
  }
}


  ngOnInit() {}
}
