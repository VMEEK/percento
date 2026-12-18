import { Component, computed, inject, input, linkedSignal, OnInit, Signal, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  getDaysOfMonth,
  resetEntries,
  sumEntries,
  updateEntryAmount,
  WEEKDAY,
} from '../../utils/offerings.utils';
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
  ToastController,
} from '@ionic/angular';
import { SplitRule } from '../../interfaces/split-rule';
import { DecimalPipe } from '@angular/common';
import { BaseMinistryCalculation } from '../basic-ministry-calculation';
import { addIcons } from 'ionicons';
import { pieChartOutline, bookmarkOutline, refreshOutline } from 'ionicons/icons';
import { HistoryService } from '../../services/history.service';

@Component({
  selector: 'app-children',
  templateUrl: './children.component.html',
  styleUrls: ['./children.component.scss'],
  imports: [
    FormsModule,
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
    DecimalPipe,
  ],
})
export class ChildrenComponent extends BaseMinistryCalculation implements OnInit {
  private historyService = inject(HistoryService);
  override monthAndYear = signal('');
  override rules = input.required<SplitRule[]>();
  sundays = linkedSignal(() => {
    const { year, month } = this.settingsService.selectedPeriod();
    return getDaysOfMonth(WEEKDAY.Sunday, year, month);
  });
  
  activeMinistryId = signal('children');
  constructor() {
    super();
    addIcons({ pieChartOutline, bookmarkOutline, refreshOutline });
  }

  ngOnInit() {
    this.sundays.set(getDaysOfMonth(WEEKDAY.Sunday));
  }
  override totalOffering = computed(() => sumEntries(this.sundays()));

  onAmountChange(dateKey: string, val: string | number | null | undefined) {
    this.sundays.update((list) => updateEntryAmount(list, dateKey, val));
  }

  resetInputs() {
    this.sundays.update(resetEntries);
  }

  override calculatePercentages() {
   super.calculatePercentages();
   this.saveToHistory();
  }

  async saveToHistory() {
    this.historyService.saveAndNotify({
      ministryId: this.ministry().id,
      ministryName: this.ministry().name,
      monthAndYear: this.monthAndYear(),
      totalAmount: this.totalOffering(),
      remitCashTotal: this.remitCashTotal(),
      localCashTotal: this.localCashTotal(),
      breakdown: this.breakdown(),
    });

  }
}
