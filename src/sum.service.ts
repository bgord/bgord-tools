export class Sum {
  static of(values: ReadonlyArray<number>): number {
    return values.reduce((sum, x) => sum + x, 0);
  }

  static precise(values: ReadonlyArray<number>): number {
    return Math.sumPrecise(values);
  }
}
