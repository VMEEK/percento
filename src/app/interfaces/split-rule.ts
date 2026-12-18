export interface SplitRule {
  name: string;     // Recipient label shown in the table (e.g., 'National (N)')
  percent: number;  // Percentage share (all rules in a ministry should sum to 100)
  color: string;    // Hex color used for the donut chart ring and table dot
  isLocal: boolean; // true = receives the balancing cash adjustment after 25 Frs rounding
}


