import { Component, inject, OnInit, signal } from '@angular/core';
import {
  IonContent,
  IonHeader,
  IonItem,
  IonList,
  IonListHeader,
  IonSelect,
  IonSelectOption,
  IonTitle,
  IonToggle,
  IonToolbar,
  IonLabel,
  IonIcon,
  IonButton,
  IonInput
} from "@ionic/angular";
import { SettingsService } from '../../services/settings.service';
import { WeekdayNumber, WEEKDAY } from '../../utils/offerings.utils';
import { FormsModule } from '@angular/forms';
import { MidweekMeeting } from '../../interfaces/midweek-meeting';
import { addIcons } from 'ionicons';
import { addOutline, checkmarkOutline, pencilOutline, trashOutline } from 'ionicons/icons';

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
    IonList,
    IonListHeader,
    IonItem,
    IonSelect,
    IonSelectOption,
  IonLabel,
   IonButton,
IonIcon,
IonInput
],
})
export class SettingsComponent implements OnInit {

  settingsService = inject(SettingsService);
  favorLocalChurch35 = this.settingsService.favorLocalChurch35;
  bibleStudyDay = this.settingsService.bibleStudyDay;
  prayerMeetingDay = this.settingsService.prayerMeetingDay;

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

   

  onModeToggle(checked: boolean) {
    this.settingsService.setFavorLocalChurch35(checked);
  }

  onBibleStudyChange(day: WeekdayNumber) {
    this.settingsService.setBibleStudyDay(day);
  }

  onPrayerMeetingChange(day: WeekdayNumber) {
    this.settingsService.setPrayerMeetingDay(day);
  }

  onFavorLocalToggle(checked: boolean) {
  this.settingsService.setFavorLocalChurch35(checked);
}

// Runs when the "Favor Remittance (65% N, A & D)" toggle changes
onFavorRemittanceToggle(checked: boolean) {
  this.settingsService.setFavorLocalChurch35(!checked);
}

  startEdit(meeting: MidweekMeeting) {
  this.editingId.set(meeting.id);
  this.editName.set(meeting.name);
  this.editDay.set(meeting.weekday);
}

// Runs when you tap the blue checkmark icon to confirm changes
saveEdit(id: string) {
  this.settingsService.updateMeeting(id, this.editName(), this.editDay());
  this.editingId.set(null);
}

addWeeklyMeeting() {
  this.settingsService.addMeeting(this.newMeetingName(), this.newMeetingDay());
  this.newMeetingName.set(''); // Clears the text box after adding
}
}

