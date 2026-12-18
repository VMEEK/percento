import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { MINISTRIES } from '../../data';
import { DatePipe, DecimalPipe } from '@angular/common';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonButton, IonIcon, IonAccordionGroup,
    IonAccordion,
    IonItem } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { timeOutline,shareSocialOutline,  trashOutline, chevronDownOutline, chevronUpOutline } from 'ionicons/icons';
import { HistoryService } from '../../services/history.service';
import { CalculationRecord } from '../../interfaces/calculation-record';
import { Share } from '@capacitor/share';

@Component({
  selector: 'app-history',
  templateUrl: './history.component.html',
  styleUrls: ['./history.component.scss'],
  imports: [DatePipe, DecimalPipe, IonHeader, IonToolbar, IonTitle, IonContent, IonButton, IonIcon, IonAccordionGroup,
    IonAccordion, IonItem],
})
export class HistoryComponent implements OnInit {
  readonly ministries = MINISTRIES;
  selectedFilter = signal<string>('all');

  historyService = inject(HistoryService);

  expandedId = signal<string | null>(null);

  filteredRecords = computed(() => {
    const filter = this.selectedFilter();
    const all = this.historyService.records();
    return filter === 'all' ? all : all.filter((r) => r.ministryId === filter);
  });

  constructor() {
    addIcons({ timeOutline, trashOutline, chevronDownOutline, chevronUpOutline,shareSocialOutline });
  }
  ngOnInit() {}

  // toggleExpand(id: string) {
  //   this.expandedId.update((current) => (current === id ? null : id));
  // }

  async shareRecord(rec: CalculationRecord) {
    const lines = rec.breakdown.map(
      row => `• ${row.name} (${row.percent}%): *${row.netCash.toLocaleString()} Frs* (Exact: ${row.exactAmount.toFixed(2)})`
    );

    const text = [
      `*Percento — ${rec.ministryName}*`,
      `Period: ${rec.monthAndYear}`,
      `Total Collected: *${rec.totalAmount.toLocaleString()} Frs*`,
      ``,
      ...lines,
      ``,
      `Total Remittance (65%): *${rec.remitCashTotal.toLocaleString()} Frs*`,
      `Local Church (35%): *${rec.localCashTotal.toLocaleString()} Frs*`,
    ].join('\n');

   await Share.share({
      title: `${rec.ministryName} (${rec.monthAndYear})`,
      text,
      dialogTitle: 'Share Offering Breakdown',
    });

}
}
