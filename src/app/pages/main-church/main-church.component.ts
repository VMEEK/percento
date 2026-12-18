import { Component, computed, inject, input, linkedSignal, OnInit, signal } from '@angular/core';
import { SplitRule } from '../../interfaces/split-rule';
import { SettingsService } from '../../services/settings.service';
import { getDaysOfMonth, WEEKDAY, sumEntries, resetEntries } from '../../utils/offerings.utils';
import { BaseMinistryCalculation } from '../basic-ministry-calculation';

@Component({
  selector: 'app-main-church',
  templateUrl: './main-church.component.html',
  styleUrls: ['./main-church.component.scss'],
  imports: [],
})
export class MainChurchComponent extends BaseMinistryCalculation implements OnInit {

  override rules = input.required<SplitRule[]>();
  constructor() {
    super();
  }

  ngOnInit() {}

   private settings = inject(SettingsService);

  // Automatically rebuilds inputs when Settings changes the weekday
  bibleStudy = linkedSignal(() =>
    getDaysOfMonth(this.settings.bibleStudyDay())
  );
  prayerMeetings = linkedSignal(() =>
    getDaysOfMonth(this.settings.prayerMeetingDay())
  );

  // Sundays stay fixed on Sunday
  sundayTithes = signal(getDaysOfMonth(WEEKDAY.Sunday));
  sundayOfferings = signal(getDaysOfMonth(WEEKDAY.Sunday));

  override totalOffering = computed(() =>
    sumEntries(this.bibleStudy()) +
    sumEntries(this.prayerMeetings()) +
    sumEntries(this.sundayTithes()) +
    sumEntries(this.sundayOfferings())
  );

  protected override resetInputs() {
    this.bibleStudy.update(resetEntries);
    this.prayerMeetings.update(resetEntries);
    this.sundayTithes.update(resetEntries);
    this.sundayOfferings.update(resetEntries);
  }

}



