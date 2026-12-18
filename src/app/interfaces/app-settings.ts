import { WeekdayNumber } from "../utils/offerings.utils";

export interface AppSettings {
  selectedMonth: string;
  bibleStudyDay: WeekdayNumber;
  prayerMeetingDay: WeekdayNumber;
  favorLocalChurch35: boolean;
  roundingStep: number;
  
}