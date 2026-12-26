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
import { LanguageService } from '../../services/language.service';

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

  dateLocale = computed(() => (this.langService.lang() === 'fr' ? 'fr-FR' : 'en-US'));


  filteredRecords = computed(() => {
    const filter = this.selectedFilter();
    const all = this.historyService.records();
    return filter === 'all' ? all : all.filter((r) => r.ministryId === filter);
  });

   private langService = inject(LanguageService);

  constructor() {
    addIcons({ timeOutline, trashOutline, chevronDownOutline, chevronUpOutline,shareSocialOutline });
  }
  ngOnInit() {}

  
async shareRecord(rec: CalculationRecord) {
  const t = this.langService.t();
  const isFr = this.langService.lang() === 'fr';
  const locale = this.dateLocale();

  const ministryLabel =
    rec.ministryId === 'children' ? t.childrenMinistry : t.mainChurch;

  // Format saved period using this.dateLocale()
  const periodLabel = this.formatSavedPeriod(rec.monthAndYear, locale);

  const lines = rec.breakdown.map(row => {
    const recipient = this.langService.recipientName(row.name);
    const cash = row.netCash.toLocaleString(locale);
    const exact = row.exactAmount.toLocaleString(locale, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
    return `• ${recipient} (${row.percent}%): *${cash} Frs* (${t.netCash25}: ${exact})`;
  });

  const text = [
    `*Percento — ${ministryLabel}*`,
    `${isFr ? 'Période' : 'Period'}: ${periodLabel}`,
    `${isFr ? 'Total Collecté' : 'Total Collected'}: *${rec.totalAmount.toLocaleString(locale)} Frs*`,
    ``,
    ...lines,
    ``,
    `${isFr ? 'Total à Verser' : 'Total Remittance'}: *${rec.remitCashTotal.toLocaleString(locale)} Frs*`,
    `${t.localChurch}: *${rec.localCashTotal.toLocaleString(locale)} Frs*`,
  ].join('\n');

  await Share.share({
    title: `${ministryLabel} (${periodLabel})`,
    text,
    dialogTitle: isFr ? 'Partager le calcul' : 'Share Offering Breakdown',
  });
}

private formatSavedPeriod(raw: string, locale: string): string {
  const frMonths: Record<string, number> = {
    janvier: 0, février: 1, fevrier: 1, mars: 2, avril: 3, mai: 4, juin: 5,
    juillet: 6, août: 7, aout: 7, septembre: 8, octobre: 9, novembre: 10,
    décembre: 11, decembre: 11,
  };

  const [mPart, yPart] = raw.trim().toLowerCase().split(/\s+/);
  const year = Number(yPart);

  if (mPart && !Number.isNaN(year)) {
    const monthIdx =
      mPart in frMonths
        ? frMonths[mPart]
        : new Date(`${mPart} 1, ${year}`).getMonth();

    if (!Number.isNaN(monthIdx)) {
      const label = new Date(year, monthIdx, 1).toLocaleString(locale, {
        month: 'long',
        year: 'numeric',
      });
      return label.charAt(0).toUpperCase() + label.slice(1);
    }
  }

  return raw;
}

}
