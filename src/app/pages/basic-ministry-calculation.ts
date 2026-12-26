import { Directive, computed, inject, input, linkedSignal, signal } from '@angular/core';
import { SplitRule } from '../interfaces/split-rule';
import { calculateSplit } from '../utils/offerings.utils';
import { Ministry } from '../interfaces/ministry';
import { SettingsService } from '../services/settings.service';
import { SplitRow } from '../interfaces/split-row';


@Directive() // Required by Angular when a base class uses input()
export abstract class BaseMinistryCalculation {

  settingsService = inject(SettingsService);
  ministry = input.required<Ministry>();
  // Passed down from HomePage: <app-children-calc [rules]="activeMinistry().rules" />
  rules = input.required<SplitRule[]>();

  // Controls whether the donut chart & Exact/Cash table are visible
 showResults = linkedSignal(() => {
    this.settingsService.selectedMonth();
    return false;
  });

  monthAndYear = computed(() => {
  const label = this.settingsService.selectedPeriod().label;
  return label.charAt(0).toUpperCase() + label.slice(1); // Capitalizes "décembre 2026" -> "Décembre 2026"
});

  // Child classes (Children, Main Church, etc.) MUST implement these two members
  abstract totalOffering: () => number;
  protected abstract resetInputs(): void;

  // Shared 25 Frs netCash rounding & exact split calculation
 breakdown = computed<SplitRow[]>(() =>
    calculateSplit(
      this.totalOffering(),
      this.rules(),
      this.settingsService.roundingStep(),
      this.settingsService.favorLocalChurch35() // <-- Must pass this 4th argument!
    )
  );

  // Total remittance netCash (sum of all non-local recipients, e.g., 65%)
  remitCashTotal = computed(() =>
    this.breakdown()
      .filter((_, i) => !this.rules()[i].isLocal)
      .reduce((sum, r) => sum + r.netCash, 0)
  );

  // Local Church netCash share (e.g., 35%)
  localCashTotal = computed(() => {
    const idx = this.rules().findIndex(r => r.isLocal);
    return idx !== -1 ? this.breakdown()[idx].netCash : 0;
  });

  // CSS conic-gradient for the donut ring chart
  // donutGradient = computed(() => {
  //   let acc = 0;
  //   const stops = this.rules().map(r => {
  //     const start = acc;
  //     acc += r.percent;
  //     return `${r.color} ${start}% ${acc}%`;
  //   });
  //   return `conic-gradient(${stops.join(', ')})`;
  // });

  donutGradient = computed(() => {
  const total = this.totalOffering();
  if (total <= 0) return 'conic-gradient(#e5e7eb 0% 100%)';

  let current = 0;
  const stops: string[] = [];

  for (const row of this.breakdown()) {
    const pct = (row.netCash / total) * 100;
    const next = current + pct;
    stops.push(`${row.color} ${current.toFixed(2)}% ${next.toFixed(2)}%`);
    current = next;
  }

  if (current < 99.9) {
    stops.push(`#e5e7eb ${current.toFixed(2)}% 100%`);
  }

  return `conic-gradient(${stops.join(', ')})`;
});


  // Called when <app-calc-actions (calculate)="calculatePercentages()" /> fires
  calculatePercentages() {
    this.showResults.set(true);
  }

  // Called when <app-calc-actions (reset)="resetAll()" /> fires
  resetAll() {
    this.showResults.set(false);
    this.resetInputs();
  }
}
