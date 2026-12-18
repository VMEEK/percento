import { inject, Injectable, signal } from '@angular/core';
import type { CalculationRecord } from '../interfaces/calculation-record';
import { ToastController } from '@ionic/angular';

const HISTORY_KEY = 'percento_history_v1';

@Injectable({ providedIn: 'root' })
export class HistoryService {
  private toastController = inject(ToastController);

  records = signal<CalculationRecord[]>(this.load());

    // Toast state consumed by <ion-toast> in homepage.html
  toastOpen = signal(false);
  toastMessage = signal('');
  toastColor = signal<'success' | 'warning'>('success');

  saveAndNotify(entry: Omit<CalculationRecord, 'id' | 'savedAt'>): boolean {
  const isDuplicate = this.records().some(rec => {
    const sameHeader =
      rec.ministryId === entry.ministryId &&
      rec.monthAndYear === entry.monthAndYear &&
      rec.totalAmount === entry.totalAmount;

    if (!sameHeader) return false;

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
    this.triggerToast('This calculation is already saved in History', 'warning');
    return false;
  }

  this.addRecord(entry);
  this.triggerToast(`${entry.ministryName} saved to History`, 'success');
  return true;
}


triggerToast(message: string, color: 'success' | 'warning' = 'success') {
  console.log('1. triggerToast started:', message);

  this.toastOpen.set(false);
  this.toastMessage.set(message);
  this.toastColor.set(color);

  setTimeout(() => {
    this.toastOpen.set(true);
    console.log('2. toastOpen is now:', this.toastOpen());
    console.log('3. ion-toast element:', document.querySelector('ion-toast'));
  }, 10);
}

  addRecord(entry: Omit<CalculationRecord, 'id' | 'savedAt'>) {
    const newRecord: CalculationRecord = {
      ...entry,
      id: `${entry.ministryId}-${Date.now()}`,
      savedAt: new Date().toISOString(),
    };

    this.records.update((list) => {
      const updated = [newRecord, ...list]; // Newest first
      this.save(updated);
      return updated;
    });
  }

  deleteRecord(id: string) {
    this.records.update((list) => {
      const updated = list.filter((r) => r.id !== id);
      this.save(updated);
      return updated;
    });
  }

  clearAll() {
    this.records.set([]);
    localStorage.removeItem(HISTORY_KEY);
  }

  private load(): CalculationRecord[] {
    try {
      const raw = localStorage.getItem(HISTORY_KEY);
      return raw ? (JSON.parse(raw) as CalculationRecord[]) : [];
    } catch {
      return [];
    }
  }

  private save(list: CalculationRecord[]) {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(list));
  }
}
