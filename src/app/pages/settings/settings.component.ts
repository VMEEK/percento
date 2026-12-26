import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { IonContent, IonHeader, IonTitle, IonToggle, IonToolbar, IonIcon, IonButton, IonModal, IonDatetime, IonButtons } from "@ionic/angular";
import { SettingsService } from '../../services/settings.service';
import { WeekdayNumber, WEEKDAY } from '../../utils/offerings.utils';
import { FormsModule } from '@angular/forms';
import { addIcons } from 'ionicons';
import { addOutline, checkmarkOutline, pencilOutline, trashOutline } from 'ionicons/icons';
import {  LanguageService } from '../../services/language.service';

@Component({
  selector: 'app-settings',
  templateUrl: './settings.component.html',
  styleUrls: ['./settings.component.scss'],
  imports: [
    IonToggle,
    FormsModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonButton,
    IonIcon,
    IonModal,
    IonDatetime,
    IonButtons
],
})
export class SettingsComponent implements OnInit {

  settingsService = inject(SettingsService);
   langService = inject(LanguageService);
  favorLocalChurch35 = this.settingsService.favorLocalChurch35;
  pickerOpen = signal(false);

   readonly dayOptions = Object.entries(WEEKDAY).map(([label, value]) => ({
    label,
    value,
  }));

  editingId = signal<string | null>(null);
editName = signal('');
editDay = signal<WeekdayNumber>(WEEKDAY.Wednesday);
newMeetingName = signal('');
newMeetingDay = signal<WeekdayNumber>(WEEKDAY.Thursday);


  constructor() {
  addIcons({ pencilOutline, trashOutline, addOutline, checkmarkOutline });
}
  

  ngOnInit() {}


   monthOptions = computed(() => {
    const locale = this.langService.lang() === 'fr' ? 'fr-FR' : 'en-US';
    return Array.from({ length: 12 }, (_, idx) => {
      const raw = new Date(2026, idx, 1).toLocaleString(locale, { month: 'long' });
      const label = raw.charAt(0).toUpperCase() + raw.slice(1);
      return { value: idx, label };
    });
  });

  readonly yearOptions = Array.from({ length: 5 }, (_, i) => new Date().getFullYear() - i);

  onModeToggle(checked: boolean) {
    this.settingsService.setFavorLocalChurch35(checked);
  }

  
  onFavorLocalToggle(checked: boolean) {
  this.settingsService.setFavorLocalChurch35(checked);
}

// Runs when the "Favor Remittance (65% N, A & D)" toggle changes
onFavorRemittanceToggle(checked: boolean) {
  this.settingsService.setFavorLocalChurch35(!checked);
}



  onPeriodPicked(isoValue: string | string[] | null | undefined) {
  const raw = Array.isArray(isoValue) ? isoValue[0] : isoValue;
  if (raw) {
    this.settingsService.setSelectedMonth(raw.slice(0, 7));
  }
}


async confirmAndClose(picker: IonDatetime, modal: IonModal) {
  await picker.confirm();
  const raw = Array.isArray(picker.value) ? picker.value[0] : picker.value;
  if (raw) {
    this.settingsService.setSelectedMonth(raw.slice(0, 7));
  }
  await modal.dismiss();
}



 
}

