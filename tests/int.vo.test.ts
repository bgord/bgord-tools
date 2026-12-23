import { describe, expect, test } from "bun:test";
import * as v from "valibot";
import { Int } from "../src/int.vo";
import { IntegerNonNegative } from "../src/integer-non-negative.vo";
import { IntegerPositive } from "../src/integer-positive.vo";
import { Integer } from "../src/integer.vo";

describe("Int VO", () => {
  test("positive", () => {
    expect(Int.positive(1)).toEqual(v.parse(IntegerPositive, 1));
    expect(() => Int.positive(0)).toThrow("integer.positive.invalid");
  });

  test("nonNegative", () => {
    expect(Int.nonNegative(0)).toEqual(v.parse(IntegerNonNegative, 0));
    expect(() => Int.nonNegative(-1)).toThrow("integer.non.negative.invalid");
  });

  test("of", () => {
    expect(Int.of(1)).toEqual(v.parse(Integer, 1));
    expect(() => Int.of(1.5)).toThrow("integer.type");
  });
});
