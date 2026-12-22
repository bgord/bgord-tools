export class Slug {
  // Any letter or any number
  private static readonly WHITELIST = /[\p{L}\p{N}]/u;

  static generate(input: string, separator = "-"): string {
    return (
      Array.from(input.normalize("NFC"))
        .map((character) => (Slug.WHITELIST.test(character) ? character : separator))
        .join("")
        // Collapse multiple consecutive separators
        .replaceAll(new RegExp(`\\${separator}+`, "g"), separator)
        // Trim leading and trailing separators
        .replaceAll(new RegExp(`^\\${separator}|\\${separator}$`, "g"), "")
        .toLocaleLowerCase()
    );
  }
}
