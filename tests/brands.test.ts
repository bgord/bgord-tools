import { describe, expect, test } from "bun:test";
import * as tools from "../src";

const brands = Object.entries(tools).flatMap(([name, value]) =>
  "pipe" in value
    ? value.pipe.filter((action) => action.type === "brand").map((action) => [name, action.name])
    : [],
);

describe("brands", () => {
  test.each(brands)("%s", (name, brand) => {
    expect(brand).toEqual(name);
  });
});
