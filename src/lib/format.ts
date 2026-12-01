/** "2025", "2019 – 2024" or "2023 – present". */
export function formatPeriod(start: number, end: number | null, presentLabel: string): string {
  if (end === start) return String(start);
  return `${start} – ${end ?? presentLabel}`;
}
