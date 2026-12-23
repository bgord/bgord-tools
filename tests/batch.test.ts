import { describe, expect, test } from "bun:test";
import { batch } from "../src/batch";
import { Int } from "../src/int.vo";

const size = Int.positive(2);

describe("batch", () => {
  test("happy path", () => {
    expect(batch(["a", "b", "c", "d", "e"], size)).toEqual([["a", "b"], ["c", "d"], ["e"]]);
  });

  test("happy path - less than size", () => {
    expect(batch(["a"], size)).toEqual([["a"]]);
  });

  test("empty array", () => {
    expect(batch([], size)).toEqual([]);
  });
});
