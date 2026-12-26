import { MidweekMeeting } from "./interfaces/midweek-meeting";
import { Ministry } from "./interfaces/ministry";
import { SplitRow } from "./interfaces/split-row";
import { SplitRule } from "./interfaces/split-rule";
import { WEEKDAY } from "./utils/offerings.utils";




export const DEFAULT_CHILDREN_ROW: SplitRow[] = [
  { name: 'National (N)', percent: 30, color: '#2563eb', exactAmount: 0, netCash:0 },
  { name: 'Area (A)', percent: 20, color: '#0d9488', exactAmount: 0, netCash:0  },
  { name: 'District (D)', percent: 15, color: '#7c3aed', exactAmount: 0, netCash:0  },
  { name: 'Local Church', percent: 35, color: '#059669', exactAmount: 0, netCash:0  },
];

export const DEFAULT_CHILDREN_RULES: SplitRule[] = [
  { name: 'National (N)', percent: 30, color: '#2563eb', isLocal: false },
  { name: 'Area (A)',     percent: 20, color: '#0d9488', isLocal: false },
  { name: 'District (D)', percent: 15, color: '#7c3aed', isLocal: false },
  { name: 'Local Church', percent: 35, color: '#059669', isLocal: true },
];

export const DEFAULT_MAIN_CHURCH_RULES: SplitRule[] = [
   { name: 'Central Funds', percent: 10, color: '#0284c7', isLocal: false }, // Sky Blue
  { name: 'Area Funds',    percent: 10, color: '#e11d48', isLocal: false }, // Crimson Rose
  { name: 'Missions',      percent: 2,  color: '#7c3aed', isLocal: false }, // Deep Violet
  { name: 'Bible School',  percent: 1,  color: '#0891b2', isLocal: false }, // Cyan Teal
  { name: 'Media',         percent: 1,  color: '#ea580c', isLocal: false }, // Burnt Orange
  { name: 'Local Church',  percent: 76, color: '#059669', isLocal: true  }, // Emerald Green (Remaining 76%)
];




export const MINISTRIES: Ministry[] = [
  {
    id: 'children',
    name: 'Children Ministry',
    rules: DEFAULT_CHILDREN_RULES,
  },
  {
    id: 'main-church',
    name: 'Main Church',
    rules: DEFAULT_MAIN_CHURCH_RULES,
  },
];

export const DEFAULT_MEETINGS: MidweekMeeting[] = [
  {
    id: 'bible-study',
    name: 'Bible Study',
    weekday: WEEKDAY.Wednesday,
    isCore: true,
   
  },
  {
    id: 'prayer-meeting',
    name: 'Prayer Meeting',
    weekday: WEEKDAY.Friday,
    isCore: true,
  },
];