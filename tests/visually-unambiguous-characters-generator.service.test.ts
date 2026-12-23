import { describe, expect, spyOn, test } from "bun:test";
import { Random } from "../src/random.service";
import { VisuallyUnambiguousCharactersGenerator } from "../src/visually-unambiguous-characters-generator.service";

describe("VisuallyUnambiguousCharactersGenerator", () => {
  test("default length", () => {
    using _ = spyOn(Random, "generate").mockReturnValue(0);

    expect(VisuallyUnambiguousCharactersGenerator.generate()).toEqual("a");
  });

  test("length of 5", () => {
    using _ = spyOn(Random, "generate").mockReturnValue(21);

    expect(VisuallyUnambiguousCharactersGenerator.generate(5)).toEqual("44444");
  });

  test("chars", () => {
    expect(VisuallyUnambiguousCharactersGenerator.chars.join("")).toEqual("abcdefhijkmnoprstwxy34");
  });

  test("correct random bounds", () => {
    using randomGenerate = spyOn(Random, "generate").mockReturnValue(0);

    VisuallyUnambiguousCharactersGenerator.generate();

    expect(randomGenerate).toHaveBeenCalledWith({ min: 0, max: 21 });
  });
});
