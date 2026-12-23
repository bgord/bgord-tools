import { describe, expect, test } from "bun:test";
import { DateFormatter } from "../src/date-formatter.service";
import { Duration } from "../src/duration.service";
import { Timestamp } from "../src/timestamp.vo";

const now = Timestamp.fromInstant(Temporal.Instant.from("2023-01-01T00:01:00Z"));
const ahead = Duration.Hours(-2);
const behind = Duration.Hours(5);

describe("DateFormatter", () => {
  test("datetime", () => {
    expect(DateFormatter.datetime(now)).toEqual("2023/01/01 00:01");
  });

  test("datetime with offset", () => {
    expect(DateFormatter.datetime(now, ahead)).toEqual("2023/01/01 02:01");
    expect(DateFormatter.datetime(now, behind)).toEqual("2022/12/31 19:01");
  });

  test("date", () => {
    expect(DateFormatter.date(now)).toEqual("2023/01/01");
  });

  test("date with offset", () => {
    expect(DateFormatter.date(now, ahead)).toEqual("2023/01/01");
    expect(DateFormatter.date(now, behind)).toEqual("2022/12/31");
  });

  test("relative - just now", () => {
    expect(DateFormatter.relative(now, now)).toEqual("just now");
  });

  test("relative - ago - minute", () => {
    expect(DateFormatter.relative(now, now.subtract(Duration.Minutes(1)))).toEqual("1 minute ago");
    expect(DateFormatter.relative(now, now.subtract(Duration.Minutes(2)))).toEqual("2 minutes ago");
  });

  test("relative - ago - hour", () => {
    expect(DateFormatter.relative(now, now.subtract(Duration.Hours(1)))).toEqual("1 hour ago");
    expect(DateFormatter.relative(now, now.subtract(Duration.Hours(2)))).toEqual("2 hours ago");
  });

  test("relative - ago - day", () => {
    expect(DateFormatter.relative(now, now.subtract(Duration.Days(1)))).toEqual("1 day ago");
    expect(DateFormatter.relative(now, now.subtract(Duration.Days(2)))).toEqual("2 days ago");
  });

  test("relative - in - minute", () => {
    expect(DateFormatter.relative(now, now.add(Duration.Minutes(1)))).toEqual("in 1 minute");
    expect(DateFormatter.relative(now, now.add(Duration.Minutes(2)))).toEqual("in 2 minutes");
  });

  test("relative - in - hour", () => {
    expect(DateFormatter.relative(now, now.add(Duration.Hours(1)))).toEqual("in 1 hour");
    expect(DateFormatter.relative(now, now.add(Duration.Hours(2)))).toEqual("in 2 hours");
  });

  test("relative - in - day", () => {
    expect(DateFormatter.relative(now, now.add(Duration.Days(1)))).toEqual("in 1 day");
    expect(DateFormatter.relative(now, now.add(Duration.Days(2)))).toEqual("in 2 days");
  });

  test("relative - rounds down toward zero - ago", () => {
    expect(DateFormatter.relative(now, now.subtract(Duration.Hours(36)))).toEqual("1 day ago");
    expect(DateFormatter.relative(now, now.subtract(Duration.Minutes(174)))).toEqual("2 hours ago");
  });

  test("relative - rounds down toward zero - in", () => {
    expect(DateFormatter.relative(now, now.add(Duration.Hours(36)))).toEqual("in 1 day");
    expect(DateFormatter.relative(now, now.add(Duration.Minutes(174)))).toEqual("in 2 hours");
  });

  test("relative - just below a unit - ago", () => {
    expect(DateFormatter.relative(now, now.subtract(Duration.Ms(59_999)))).toEqual("just now");
    expect(DateFormatter.relative(now, now.subtract(Duration.Seconds(3_599)))).toEqual("59 minutes ago");
    expect(DateFormatter.relative(now, now.subtract(Duration.Minutes(1_439)))).toEqual("23 hours ago");
    expect(DateFormatter.relative(now, now.subtract(Duration.Minutes(2_879)))).toEqual("1 day ago");
  });

  test("relative - just below a unit - in", () => {
    expect(DateFormatter.relative(now, now.add(Duration.Ms(59_999)))).toEqual("just now");
    expect(DateFormatter.relative(now, now.add(Duration.Seconds(3_599)))).toEqual("in 59 minutes");
    expect(DateFormatter.relative(now, now.add(Duration.Minutes(1_439)))).toEqual("in 23 hours");
    expect(DateFormatter.relative(now, now.add(Duration.Minutes(2_879)))).toEqual("in 1 day");
  });
});
