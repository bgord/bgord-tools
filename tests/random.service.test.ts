import { describe, expect, spyOn, test } from "bun:test";
import { Random } from "../src/random.service";

describe("Random", () => {
  test("throws when min equals max", () => {
    expect(() => Random.generate({ min: 1, max: 1 })).toThrow("random.min.max");
  });

  test("throws when min greater than max", () => {
    expect(() => Random.generate({ min: 2, max: 1 })).toThrow("random.min.max");
  });

  test("throws for non-integer bounds", () => {
    expect(() => Random.generate({ min: 0, max: 2.5 })).toThrow("random.not.integer");
    expect(() => Random.generate({ min: 0.5, max: 3 })).toThrow("random.not.integer");
  });

  test("happy path - default config", () => {
    using random = spyOn(Math, "random").mockReturnValue(0.9999999);

    expect(Random.generate()).toEqual(1);

    random.mockReturnValue(0);

    expect(Random.generate()).toEqual(0);
  });

  test("calculation integrity", () => {
    using randomSpy = spyOn(Math, "random").mockReturnValue(0.9999999);
    const min = 100;
    const max = 110;

    expect(Random.generate({ min, max })).toEqual(max);

    randomSpy.mockReturnValue(0);

    expect(Random.generate({ min, max })).toEqual(min);
  });
});
