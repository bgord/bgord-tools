import { Random } from "./random.service";

export class VisuallyUnambiguousCharactersGenerator {
  static readonly chars: ReadonlyArray<string> = Object.freeze(Array.from("abcdefhijkmnoprstwxy34"));

  static generate(length = 1): string {
    const { chars } = VisuallyUnambiguousCharactersGenerator;

    return Array.from({ length }, () => chars[Random.generate({ min: 0, max: chars.length - 1 })]).join("");
  }
}
