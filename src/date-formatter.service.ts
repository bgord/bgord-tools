import { Duration } from "./duration.service";
import type { Timestamp } from "./timestamp.vo";

export class DateFormatter {
  // Offset follows Date.prototype.getTimezoneOffset(): UTC+2 is -120 minutes, so it is subtracted
  static datetime(timestamp: Timestamp, offset: Duration = Duration.ZERO): string {
    const time = timestamp.subtract(offset).toZonedDateTimeUTC().toPlainTime();

    return `${DateFormatter.date(timestamp, offset)} ${time.toString({ smallestUnit: "minute" })}`;
  }

  static date(timestamp: Timestamp, offset: Duration = Duration.ZERO): string {
    return timestamp.subtract(offset).toPlainDateUTC().toString().replaceAll("-", "/");
  }

  static relative(now: Timestamp, timestamp: Timestamp): string {
    const rtf = new Intl.RelativeTimeFormat("en-US");
    const { ms } = timestamp.difference(now);

    const days = Math.trunc(ms / Duration.Days(1).ms);
    const hours = Math.trunc(ms / Duration.Hours(1).ms);
    const minutes = Math.trunc(ms / Duration.Minutes(1).ms);

    if (days) return rtf.format(days, "day");
    if (hours) return rtf.format(hours, "hour");
    if (minutes) return rtf.format(minutes, "minute");

    return "just now";
  }
}
