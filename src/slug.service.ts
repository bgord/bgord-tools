export class Slug {
  // Runs of any letters or any numbers
  private static readonly WORDS = /[\p{L}\p{N}]+/gu;

  static generate(input: string, separator = "-"): string {
    const words = input.normalize("NFC").match(Slug.WORDS) ?? [];

    return words.join(separator).toLocaleLowerCase();
  }
}
