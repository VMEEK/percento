import { Injectable, inject, signal } from '@angular/core';
import { Preferences } from '@capacitor/preferences';
import type { CalculationRecord } from '../interfaces/calculation-record';
import { LanguageService } from './language.service';

const HISTORY_KEY = 'percento_history_v1';

@Injectable({ providedIn: 'root' })
export class HistoryService {
  private langService = inject(LanguageService);

  records = signal<CalculationRecord[]>([]);
  toastOpen = signal(false);
  toastMessage = signal('');
  toastColor = signal<'success' | 'warning'>('success');

  async init() {
    try {
      const { value } = await Preferences.get({ key: HISTORY_KEY });
      if (value) {
        const parsed = JSON.parse(value);
        if (Array.isArray(parsed)) {
          this.records.set(parsed);
        }
      }
    } catch {
      // Keep empty array
    }
  }

  saveAndNotify(entry: Omit<CalculationRecord, 'id' | 'savedAt'>): boolean {
    const isDuplicate = this.records().some(rec => {
      const sameHeader =
        rec.ministryId === entry.ministryId &&
        rec.monthAndYear === entry.monthAndYear &&
        rec.totalAmount === entry.totalAmount;

      if (!sameHeader || !Array.isArray(rec.breakdown)) return false;

      return (
        rec.breakdown.length === entry.breakdown.length &&
        rec.breakdown.every(
          (row, idx) =>
            row.name === entry.breakdown[idx]?.name &&
            row.netCash === entry.breakdown[idx]?.netCash
        )
      );
    });

    if (isDuplicate) {
      this.triggerToast(this.langService.t().duplicateToast, 'warning');
      return false;
    }

    this.addRecord(entry);

    const translatedName =
      entry.ministryId === 'children'
        ? this.langService.t().childrenMinistry
        : this.langService.t().mainChurch;

    this.triggerToast(`${translatedName} ${this.langService.t().savedToast}`, 'success');
    return true;
  }

  async addRecord(entry: Omit<CalculationRecord, 'id' | 'savedAt'>) {
    const newRecord: CalculationRecord = {
      ...entry,
      id: Date.now().toString(),
      savedAt: new Date().toISOString(),
    };

    const updated = [newRecord, ...this.records()];
    this.records.set(updated);
    await this.save(updated);
  }

  async deleteRecord(id: string) {
    const updated = this.records().filter(r => r.id !== id);
    this.records.set(updated);
    await this.save(updated);
  }

  triggerToast(message: string, color: 'success' | 'warning' = 'success') {
    this.toastOpen.set(false);
    this.toastMessage.set(message);
    this.toastColor.set(color);

    setTimeout(() => {
      this.toastOpen.set(true);
    }, 10);
  }

  private async save(list: CalculationRecord[]) {
    await Preferences.set({
      key: HISTORY_KEY,
      value: JSON.stringify(list),
    });
  }
}
