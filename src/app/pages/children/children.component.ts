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
  IonInput,
  IonIcon,
  IonButton,
} from '@ionic/angular';
import { SplitRule } from '../../interfaces/split-rule';
import { DecimalPipe , DatePipe } from '@angular/common';
import { BaseMinistryCalculation } from '../basic-ministry-calculation';
import { addIcons } from 'ionicons';
import { pieChartOutline, bookmarkOutline, refreshOutline } from 'ionicons/icons';
import { HistoryService } from '../../services/history.service';
import { LanguageService } from '../../services/language.service';

@Component({
  selector: 'app-children',
  templateUrl: './children.component.html',
  styleUrls: ['./children.component.scss'],
  imports: [
    FormsModule,
    IonInput,
    IonIcon,
    IonButton,
    DecimalPipe,
    DatePipe
  ],
})
export class ChildrenComponent extends BaseMinistryCalculation {
  private historyService = inject(HistoryService);
  override rules = input.required<SplitRule[]>();
 sundays = linkedSignal(() => {
  const [yStr, mStr] = this.settingsService.selectedMonth().split('-');
  return getDaysOfMonth(WEEKDAY.Sunday, Number(yStr), Number(mStr) - 1);
});




   
  langService = inject(LanguageService);
  
  activeMinistryId = signal('children');
  constructor() {
    super();
    addIcons({ pieChartOutline, bookmarkOutline, refreshOutline });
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
