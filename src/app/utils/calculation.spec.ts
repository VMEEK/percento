import { DEFAULT_CHILDREN_RULES, DEFAULT_MAIN_CHURCH_RULES } from "../data";
import { calculateSplit } from "./offerings.utils";



describe('calculateSplit', () => {
  it('should split exact multiples of 25 Frs accurately for Children Ministry (30/20/15/35)', () => {
    const result = calculateSplit(100000, DEFAULT_CHILDREN_RULES, 25, true);

    expect(result.find(r => r.name === 'National (N)')?.netCash).toBe(30000);
    expect(result.find(r => r.name === 'Area (A)')?.netCash).toBe(20000);
    expect(result.find(r => r.name === 'District (D)')?.netCash).toBe(15000);
    expect(result.find(r => r.name === 'Local Church')?.netCash).toBe(35000);
    expect(result.reduce((sum, r) => sum + r.netCash, 0)).toBe(100000);
  });

  it('should split exact multiples of 25 Frs accurately for Main Church (10/10/2/1/1/76)', () => {
    const result = calculateSplit(100000, DEFAULT_MAIN_CHURCH_RULES, 25, true);

    expect(result.find(r => r.name === 'Central Funds')?.netCash).toBe(10000);
    expect(result.find(r => r.name === 'Area Funds')?.netCash).toBe(10000);
    expect(result.find(r => r.name === 'Missions')?.netCash).toBe(2000);
    expect(result.find(r => r.name === 'Bible School')?.netCash).toBe(1000);
    expect(result.find(r => r.name === 'Media')?.netCash).toBe(1000);
    expect(result.find(r => r.name === 'Local Church')?.netCash).toBe(76000);
    expect(result.reduce((sum, r) => sum + r.netCash, 0)).toBe(100000);
  });

  it('should round remittances DOWN and give remainder to Local Church when favorLocalChurch35 is true', () => {
    // Main Church Central Funds: 10% of 12,070 = 1,207 -> rounds down to 1,200
    const result = calculateSplit(12070, DEFAULT_MAIN_CHURCH_RULES, 25, true);

    expect(result.find(r => r.name === 'Central Funds')?.exactAmount).toBeCloseTo(1207, 2);
    expect(result.find(r => r.name === 'Central Funds')?.netCash).toBe(1200);
    expect(result.reduce((sum, r) => sum + r.netCash, 0)).toBe(12070);
  });

  it('should round remittances UP to next 25 Frs when favorLocalChurch35 is false', () => {
    // Main Church Central Funds: 10% of 12,070 = 1,207 -> rounds up to 1,225
    const result = calculateSplit(12070, DEFAULT_MAIN_CHURCH_RULES, 25, false);

    expect(result.find(r => r.name === 'Central Funds')?.netCash).toBe(1225);
    expect(result.reduce((sum, r) => sum + r.netCash, 0)).toBe(12070);
  });

  it('should always ensure total netCash equals exact input total on awkward amounts', () => {
    const awkwardTotals = [0, 75, 2304.75, 9999, 43825];

    for (const total of awkwardTotals) {
      for (const rules of [DEFAULT_CHILDREN_RULES, DEFAULT_MAIN_CHURCH_RULES]) {
        const favorLocal = calculateSplit(total, rules, 25, true);
        const favorRemit = calculateSplit(total, rules, 25, false);

        expect(favorLocal.reduce((s, r) => s + r.netCash, 0)).toBe(total);
        expect(favorRemit.reduce((s, r) => s + r.netCash, 0)).toBe(total);
      }
    }
  });
});
