import { Component, computed, inject, input, linkedSignal, OnInit } from '@angular/core';
import { SettingsService } from '../../services/settings.service';
import { getDaysOfMonth, WEEKDAY} from '../../utils/offerings.utils';
import { BaseMinistryCalculation } from '../basic-ministry-calculation';
import { HistoryService } from '../../services/history.service';
import { addIcons } from 'ionicons';
import { calculatorOutline, refreshOutline, pieChartOutline } from 'ionicons/icons';
import { DecimalPipe } from '@angular/common';
import { IonButton, IonIcon, IonInput } from '@ionic/angular';
import { MainChurchSundayEntry } from '../../interfaces/main-church-sunday-entry';
import { LanguageService } from '../../services/language.service';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-main-church',
  templateUrl: './main-church.component.html',
  styleUrls: ['./main-church.component.scss'],
  imports: [DecimalPipe, IonButton, IonIcon, DatePipe,IonInput],
})
export class MainChurchComponent extends BaseMinistryCalculation {

   private historyService = inject(HistoryService);
   override settingsService = inject(SettingsService);
   private langService = inject(LanguageService);
   
// Only depends on year & month — switching language will NEVER wipe entered amounts!
sundays = linkedSignal<MainChurchSundayEntry[]>(() => {
  const [yStr, mStr] = this.settingsService.selectedMonth().split('-');
  return getDaysOfMonth(WEEKDAY.Sunday, Number(yStr), Number(mStr) - 1).map(d => ({
    position: d.position,
    dateKey: d.dateKey,
    label: d.label,
    tithe: 0,
    offering: 0,
  }));
});




  tithesSubtotal = computed(() =>
    this.sundays().reduce((sum, s) => sum + s.tithe, 0)
  );
  offeringsSubtotal = computed(() =>
    this.sundays().reduce((sum, s) => sum + s.offering, 0)
  );

  override totalOffering = computed(
    () => this.tithesSubtotal() + this.offeringsSubtotal()
  );

  remitPercent = computed(() =>
    this.rules()
      .filter(r => !r.isLocal)
      .reduce((sum, r) => sum + r.percent, 0)
  );

  localPercent = computed(() =>
    this.rules()
      .filter(r => r.isLocal)
      .reduce((sum, r) => sum + r.percent, 0)
  );

  constructor() {
    super();
    addIcons({ calculatorOutline, refreshOutline, pieChartOutline });
  }


  onAmountChange(
    dateKey: string,
    field: 'tithe' | 'offering',
    val: string | number | null | undefined
  ) {
    const parsed = Math.max(0, Number(val) || 0);
    this.sundays.update(list =>
      list.map(item => (item.dateKey === dateKey ? { ...item, [field]: parsed } : item))
    );
  }

  protected override resetInputs() {
    this.sundays.update(list =>
      list.map(item => ({ ...item, tithe: 0, offering: 0 }))
    );
  }

  override calculatePercentages() {
    super.calculatePercentages();
    this.saveToHistory();
  }

  saveToHistory() {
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



