import { describe, expect, test } from "bun:test";
import * as v from "valibot";
import { Duration } from "../src/duration.service";
import { Int } from "../src/int.vo";
import { Timestamp } from "../src/timestamp.vo";
import { WeekIsoId } from "../src/week-iso-id.vo";
import { Week } from "../src/week.vo";
import * as mocks from "./mocks";

const w46 = v.parse(WeekIsoId, "2023-W46");

const start = 1699833600000;
const end = 1700438399999;

describe("Week", () => {
  test("happy path", () => {
    const week = Week.fromTimestamp(mocks.TIME_ZERO);

    expect(week.getStart()).toEqual(Timestamp.fromNumber(start));
    expect(week.getEnd()).toEqual(Timestamp.fromNumber(end));
    expect(week.toIsoId()).toEqual(w46);
    expect(week.contains(mocks.TIME_ZERO)).toEqual(true);
  });

  test("happy path - ISO week spills into the next year", () => {
    const timestamp = Timestamp.fromString("2025-12-31T23:59:59Z");
    const week = Week.fromTimestamp(timestamp);
    const start = 1766966400000;
    const end = 1767571199999;

    expect(week.toIsoId()).toEqual(v.parse(WeekIsoId, "2026-W01"));
    expect(week.getStart()).toEqual(Timestamp.fromNumber(start));
    expect(week.getEnd()).toEqual(Timestamp.fromNumber(end));
  });

  test("fromTimestamp", () => {
    expect(Week.fromTimestamp(mocks.TIME_ZERO).toIsoId()).toEqual(w46);
  });

  test("fromTimestampValue", () => {
    expect(Week.fromTimestampValue(mocks.TIME_ZERO.ms).toIsoId()).toEqual(w46);
  });

  test("fromIsoId", () => {
    expect(Week.fromIsoId(w46).toIsoId()).toEqual(w46);
  });

  test("fromIsoId - invalid", () => {
    // @ts-expect-error Changed schema assertion
    expect(() => Week.fromIsoId("invalid")).toThrow("week.iso.id.bad.chars");
  });

  test("next", () => {
    expect(Week.fromTimestamp(mocks.TIME_ZERO).next().toIsoId()).toEqual(v.parse(WeekIsoId, "2023-W47"));
  });

  test("previous", () => {
    expect(Week.fromTimestamp(mocks.TIME_ZERO).previous().toIsoId()).toEqual(v.parse(WeekIsoId, "2023-W45"));
  });

  test("shift", () => {
    expect(Week.fromTimestamp(mocks.TIME_ZERO).shift(Int.of(2)).toIsoId()).toEqual(
      v.parse(WeekIsoId, "2023-W48"),
    );
    expect(Week.fromTimestamp(mocks.TIME_ZERO).shift(Int.of(-2)).toIsoId()).toEqual(
      v.parse(WeekIsoId, "2023-W44"),
    );
  });

  test("round-trips", () => {
    expect(Week.fromIsoId(w46).toIsoId()).toEqual(w46);
  });

  test("contains", () => {
    const week = Week.fromTimestamp(mocks.TIME_ZERO);

    expect(week.contains(week.getStart().subtract(Duration.MIN))).toEqual(false);
    expect(week.contains(week.getEnd().add(Duration.MIN))).toEqual(false);
  });

  test("toString", () => {
    expect(Week.fromIsoId(w46).toString()).toEqual(w46);
  });

  test("toJSON", () => {
    expect(Week.fromIsoId(w46).toJSON()).toEqual({ start, end });
  });
});
