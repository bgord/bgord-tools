import { describe, expect, test } from "bun:test";
import * as v from "valibot";
import { Duration } from "../src/duration.service";
import { TimestampValue } from "../src/timestamp-value.vo";
import { Timestamp } from "../src/timestamp.vo";
import * as mocks from "./mocks";

const later = mocks.TIME_ZERO.add(Duration.MIN);
const earlier = mocks.TIME_ZERO.subtract(Duration.MIN);

describe("Timestamp", () => {
  test("fromInstant", () => {
    expect(Timestamp.fromInstant(Temporal.Instant.from(mocks.TIME_ZERO_PLAIN_DATE_TIME)).ms).toEqual(
      mocks.TIME_ZERO.ms,
    );
  });

  test("fromString - success", () => {
    expect(Timestamp.fromString(mocks.TIME_ZERO_PLAIN_DATE_TIME).ms).toEqual(mocks.TIME_ZERO.ms);
  });

  test("fromString - error", () => {
    expect(() => Timestamp.fromString("not-a-date")).toThrow(/not a valid Temporal.Instant string/);
  });

  test("fromValueSafe - success", () => {
    expect(Timestamp.fromValueSafe(mocks.TIME_ZERO.ms).ms).toEqual(mocks.TIME_ZERO.ms);
  });

  test("fromValueSafe - error", () => {
    expect(() => Timestamp.fromValueSafe(v.parse(TimestampValue, -1))).toThrow("timestamp.invalid");
  });

  test("fromNumber - success", () => {
    expect(Timestamp.fromNumber(mocks.TIME_ZERO.ms).ms).toEqual(mocks.TIME_ZERO.ms);
  });

  test("fromNumber - error", () => {
    expect(() => Timestamp.fromNumber(-1)).toThrow("timestamp.invalid");
  });

  test("add", () => {
    expect(mocks.TIME_ZERO.add(Duration.Ms(500)).ms).toEqual(
      v.parse(TimestampValue, mocks.TIME_ZERO.ms + 500),
    );
  });

  test("subtract", () => {
    expect(mocks.TIME_ZERO.subtract(Duration.Ms(500)).ms).toEqual(
      v.parse(TimestampValue, mocks.TIME_ZERO.ms - 500),
    );
  });

  test("difference", () => {
    expect(mocks.TIME_ZERO.difference(mocks.TIME_ZERO.subtract(Duration.Minutes(30)))).toEqual(
      Duration.Minutes(30),
    );
  });

  test("isBefore", () => {
    expect(mocks.TIME_ZERO.isBefore(later)).toEqual(true);
    expect(mocks.TIME_ZERO.isBefore(earlier)).toEqual(false);
    expect(mocks.TIME_ZERO.isBefore(mocks.TIME_ZERO)).toEqual(false);
  });

  test("isBeforeOrEqual", () => {
    expect(mocks.TIME_ZERO.isBeforeOrEqual(later)).toEqual(true);
    expect(mocks.TIME_ZERO.isBeforeOrEqual(earlier)).toEqual(false);
    expect(mocks.TIME_ZERO.isBeforeOrEqual(mocks.TIME_ZERO)).toEqual(true);
  });

  test("isAfter", () => {
    expect(mocks.TIME_ZERO.isAfter(earlier)).toEqual(true);
    expect(mocks.TIME_ZERO.isAfter(later)).toEqual(false);
    expect(mocks.TIME_ZERO.isAfter(mocks.TIME_ZERO)).toEqual(false);
  });

  test("isAfterOrEqual", () => {
    expect(mocks.TIME_ZERO.isAfterOrEqual(later)).toEqual(false);
    expect(mocks.TIME_ZERO.isAfterOrEqual(earlier)).toEqual(true);
    expect(mocks.TIME_ZERO.isAfterOrEqual(mocks.TIME_ZERO)).toEqual(true);
  });

  test("equals", () => {
    expect(mocks.TIME_ZERO.equals(mocks.TIME_ZERO)).toEqual(true);
    expect(mocks.TIME_ZERO.equals(later)).toEqual(false);
  });

  test("toInstant", () => {
    expect(mocks.TIME_ZERO.toInstant().toString()).toEqual(mocks.TIME_ZERO_PLAIN_DATE_TIME);
  });

  test("toZonedDateTimeUTC", () => {
    expect(mocks.TIME_ZERO.toZonedDateTimeUTC().toInstant().toString()).toEqual(
      mocks.TIME_ZERO_PLAIN_DATE_TIME,
    );
  });

  test("toPlainDateUTC", () => {
    expect(mocks.TIME_ZERO.toPlainDateUTC().toString()).toEqual("2023-11-14");
  });

  test("toJSON", () => {
    expect(mocks.TIME_ZERO.toJSON()).toEqual(mocks.TIME_ZERO.ms);
  });

  test("toString", () => {
    expect(mocks.TIME_ZERO.toString()).toEqual(mocks.TIME_ZERO.ms.toString());
  });
});
