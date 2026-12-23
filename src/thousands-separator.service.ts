export class ThousandsSeparator {
  private static readonly DEFAULT_SEPARATOR = " ";

  static format(value: number, separator = ThousandsSeparator.DEFAULT_SEPARATOR): string {
    return value
      .toString()
      .replace(/^-?[0-9]+/, (whole) => whole.replaceAll(/\B(?=([0-9]{3})+$)/g, separator));
  }
}
