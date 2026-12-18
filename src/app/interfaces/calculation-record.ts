import type { SplitRow } from "./split-row";

export interface CalculationRecord {
  id: string;
  ministryId: string;
  ministryName: string;
  monthAndYear: string;
  savedAt: string; // ISO timestamp for sorting/display
  totalAmount: number;
  remitCashTotal: number;
  localCashTotal: number;
  breakdown: SplitRow[];
}
