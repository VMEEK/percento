import { WeekdayNumber } from "../utils/offerings.utils";

export interface MidweekMeeting {
  id: string;
  name: string;
  weekday: WeekdayNumber;
  isCore?: boolean;      
  createdMonth?: string; 
}
