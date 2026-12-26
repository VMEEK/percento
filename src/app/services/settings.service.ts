import { Injectable, computed, inject, signal } from '@angular/core';
import { Preferences } from '@capacitor/preferences';
import { LanguageService } from './language.service';

const SETTINGS_KEY = 'percento_settings_v3';

interface AppSettings {
  favorLocalChurch35: boolean;
  roundingStep: number;
}

@Injectable({ providedIn: 'root' })
export class SettingsService {
  private langService = inject(LanguageService);

  favorLocalChurch35 = signal<boolean>(true);
  roundingStep = signal<number>(25);

  // Always defaults to the current month when the app opens
  selectedMonth = signal<string>(this.currentMonthKey());

  modeLabel = computed(() =>
    this.favorLocalChurch35()
      ? this.langService.t().modeFavorLocal
      : this.langService.t().modeFavorRemit
  );

  selectedPeriod = computed(() => {
    const locale = this.langService.lang() === 'fr' ? 'fr-FR' : 'en-US';
    const raw = this.selectedMonth() || this.currentMonthKey();
    const [yStr, mStr] = raw.split('-');
    const year = Number(yStr);
    const month = Number(mStr) - 1;
    const label = new Date(year, month, 1).toLocaleString(locale, {
      month: 'long',
      year: 'numeric',
    });
    return { year, month, label };
  });

  async init() {
    try {
      const { value } = await Preferences.get({ key: SETTINGS_KEY });
      if (value) {
        const parsed: AppSettings = { ...this.defaults(), ...JSON.parse(value) };
        this.favorLocalChurch35.set(parsed.favorLocalChurch35);
        this.roundingStep.set(parsed.roundingStep);
      }
    } catch {
      // Keep defaults
    }
  }

  currentMonthKey(): string {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
  }

  async setFavorLocalChurch35(value: boolean) {
    this.favorLocalChurch35.set(value);
    await this.save();
  }

  setSelectedMonth(ym: string) {
    this.selectedMonth.set(ym || this.currentMonthKey());
  }

  private defaults(): AppSettings {
    return {
      favorLocalChurch35: true,
      roundingStep: 25,
    };
  }

  private async save() {
    await Preferences.set({
      key: SETTINGS_KEY,
      value: JSON.stringify({
        favorLocalChurch35: this.favorLocalChurch35(),
        roundingStep: this.roundingStep(),
      }),
    });
  }
}
