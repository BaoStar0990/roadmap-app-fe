export function timeAgo(timestampMs: number): string {
  const now = Date.now();
  let diff = now - timestampMs;

  const isFuture = diff < 0;
  diff = Math.abs(diff);

  const seconds = Math.floor(diff / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours   = Math.floor(minutes / 60);
  const days    = Math.floor(hours / 24);
  const months  = Math.floor(days / 30);
  const years   = Math.floor(days / 365);

  const format = (value: number, unit: string) =>
    `${value} ${unit}${value !== 1 ? "s" : ""} ${isFuture ? "from now" : "ago"}`;

  if (seconds < 5) return "just now";
  if (seconds < 60) return format(seconds, "second");
  if (minutes < 60) return format(minutes, "minute");
  if (hours < 24)   return format(hours, "hour");
  if (days < 30)    return format(days, "day");
  if (months < 12)  return format(months, "month");

  return format(years, "year");
}
