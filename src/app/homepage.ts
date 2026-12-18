import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { addIcons } from 'ionicons';
import { ChildrenComponent } from './pages/children/children.component';
import { MainChurchComponent } from './pages/main-church/main-church.component';
import { DEFAULT_MAIN_CHURCH_RULES, MINISTRIES } from './data';
import {
  IonContent,
  IonHeader,
  IonInput,
  IonItem,
  IonLabel,
  IonList,
  IonNote,
  IonTitle,
  IonToolbar,
  IonIcon,
  IonButton,
  IonSelect,
  IonSelectOption,
  IonButtons,
  IonToast,
  IonModal,
} from '@ionic/angular';
import { helpCircleOutline } from 'ionicons/icons';
import { Ministry } from './interfaces/ministry';
import { HistoryService } from './services/history.service';
import { SettingsService } from './services/settings.service';

@Component({
  selector: 'app-home',
  imports: [
    FormsModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonModal,
    IonContent,
    IonList,
    IonItem,
    IonInput,
    IonLabel,
    IonNote,
    IonIcon,
    IonButton,
    IonSelect,
    IonSelectOption,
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
            <div class="brand-badge">
              <ion-icon name="calculator-outline" />
            </div>
            <div>
              <div class="brand-title">Percento</div>
              <div class="brand-sub">{{ settingsService.modeLabel() }}</div>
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
            {{ m.name }}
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
        <ion-title>How Percento Works</ion-title>
        <ion-buttons slot="end">
          <ion-button aria-label="Close" (click)="helpOpen.set(false)">
            <ion-icon slot="icon-only" name="close-outline" />
          </ion-button>
        </ion-buttons>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding help-body">
      <div class="help-card">
        <h3>1. Standard Split Ratios</h3>
        <p>Every total offering is divided into four shares:</p>
        <ul>
          <li><strong>National (N):</strong> 30%</li>
          <li><strong>Area (A):</strong> 20%</li>
          <li><strong>District (D):</strong> 15%</li>
          <li><strong>Local Church:</strong> 35%</li>
        </ul>
      </div>

      <div class="help-card">
  <h3>2. Physical 25 Frs Cash Rounding</h3>
  <p>
    Because the smallest FCFA coin in circulation is <strong>25 Frs</strong> (alongside 50,
    100, and 200 Frs coins), an exact figure like <code>2,065 Frs</code> cannot be paid out
    physically since there is no 15 Frs coin—you can only hand over <code>2,050 Frs</code> or
    <code>2,075 Frs</code>.
  </p>
  <p>
    Amounts already ending in <code>00</code>, <code>25</code>, <code>50</code>, or
    <code>75</code> (like <code>1,375 Frs</code>) are never changed. Awkward remainders follow
    your active setting:
  </p>
  <ul>
    <li>
      <strong>Favor Local Church (Recommended):</strong> Rounds awkward remittance shares
      <em>down</em> to the nearest 25 Frs (<code>2,065 &rarr; 2,050 Frs</code>) so the
      leftover coins stay with Local Church.
    </li>
    <li>
      <strong>Favor Remittance:</strong> Rounds awkward remittance shares <em>up</em> to
      the next 25 Frs (<code>2,065 &rarr; 2,075 Frs</code>) and subtracts the difference
      from Local Church's balance.
    </li>
  </ul>
</div>

      <div class="help-card">
        <h3>3. Saving &amp; Past Months</h3>
        <p>
          Tapping <strong>Calculate Percentages</strong> automatically saves a snapshot to
          the <strong>History</strong> tab. To calculate an earlier month, select it in
          <strong>Settings.</strong> The app resets back to the current month whenever you
          reopen it.
        </p>
      </div>
    </ion-content>
  </ng-template>
</ion-modal>
  `,
})
export class HomePage implements OnInit {
  historyService = inject(HistoryService);
  settingsService = inject(SettingsService);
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

  ngOnInit() {}
}
