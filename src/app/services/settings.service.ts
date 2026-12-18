import { computed, Injectable, signal } from '@angular/core';

import { WEEKDAY, WeekdayNumber } from '../utils/offerings.utils';
import { AppSettings } from '../interfaces/app-settings';
import { MidweekMeeting } from '../interfaces/midweek-meeting';
import { DEFAULT_MEETINGS } from '../data';

const SETTINGS_KEY = 'percento_App_days_v1';



@Injectable({ providedIn: 'root' })
export class SettingsService {
  private readonly initial = this.load();

  bibleStudyDay = signal<WeekdayNumber>(this.initial.bibleStudyDay);
  prayerMeetingDay = signal<WeekdayNumber>(this.initial.prayerMeetingDay);
  favorLocalChurch35 = signal<boolean>(this.initial.favorLocalChurch35);
  roundingStep = signal<number>(this.initial.roundingStep);
  midweekMeetings = signal<MidweekMeeting[]>(DEFAULT_MEETINGS);
  selectedMonth = signal<string>(this.currentMonthKey());

  modeLabel = computed(() =>
  this.favorLocalChurch35() ? 'Favor Local Church (35%)' : 'Favor Remittance (65%)'
);

selectedPeriod = computed(() => {
  const raw  = this.selectedMonth() || this.currentMonthKey();
  const [yStr, mStr] = raw.split('-');
  const year = Number(yStr);
  const month = Number(mStr) - 1; // 0-indexed for JS Date
  const label = new Date(year, month, 1).toLocaleString('en-US', {
    month: 'long',
    year: 'numeric',
  });
  return { year, month, label };
});


  setBibleStudyDay(day: WeekdayNumber) {
    this.bibleStudyDay.set(day);
    this.save();
  }

  setPrayerMeetingDay(day: WeekdayNumber) {
    this.prayerMeetingDay.set(day);
    this.save();
  }

  setFavorLocalChurch35(value: boolean) {
    this.favorLocalChurch35.set(value);
    this.save();
  }

 private currentMonthKey(): string {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
}

setSelectedMonth(ym: string) {
 this.selectedMonth.set(ym || this.currentMonthKey());
}

addMeeting(name: string, weekday: WeekdayNumber) {
  const clean = name.trim();
  if (!clean) return;

  const newItem: MidweekMeeting = {
    id: `${clean.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${Date.now()}`,
    name: clean,
    weekday,
    isCore: false,
    createdMonth: this.currentMonthKey(), // Auto-expires when the next month starts
  };

  this.midweekMeetings.update(list => [...list, newItem]);
  this.save();
}

  updateMeeting(id: string, name: string, weekday: WeekdayNumber) {
  const clean = name.trim();
  if (!clean) return;

  this.midweekMeetings.update(list =>
    list.map(m =>
      m.id === id
        ? { ...m, name: m.isCore ? m.name : clean, weekday }
        : m
    )
  );
  this.save();
}

deleteMeeting(id: string) {
  // Keeps core meetings (Bible Study & Prayer Meeting) and removes only the matching custom activity
  this.midweekMeetings.update(list =>
    list.filter(m => m.isCore || m.id !== id)
  );
  this.save();
}


  private load(): AppSettings {
    try {
      const raw = localStorage.getItem(SETTINGS_KEY);
      if (raw) {
        return { ...this.defaults(), ...JSON.parse(raw) };
      }
    } catch {
      // Fall back to defaults
    }
    return this.defaults();
  }

  private defaults(): AppSettings {
    return {
      selectedMonth: this.currentMonthKey(),
      bibleStudyDay: WEEKDAY.Tuesday,
      prayerMeetingDay: WEEKDAY.Friday,
      favorLocalChurch35: true,
      roundingStep: 25
      
    };
  }

  private save() {
    localStorage.setItem(
      SETTINGS_KEY,
      JSON.stringify({
        selectedMonth: this.selectedMonth(),
        bibleStudyDay: this.bibleStudyDay(),
        prayerMeetingDay: this.prayerMeetingDay(),
        favorLocalChurch35: this.favorLocalChurch35(),
        roundingStep: this.roundingStep()
        
      })
    );
  }
}

