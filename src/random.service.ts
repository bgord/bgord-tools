type RandomGenerateConfigType = { min: number; max: number };

export const RandomError = { MinMax: "random.min.max", NotInteger: "random.not.integer" };

export class Random {
  // Inclusive integer range - both bounds are reachable
  static generate({ min, max }: RandomGenerateConfigType = { min: 0, max: 1 }): number {
    if (!(Number.isInteger(min) && Number.isInteger(max))) throw new Error(RandomError.NotInteger);
    if (min >= max) throw new Error(RandomError.MinMax);

    return Math.floor(Math.random() * (max - min + 1)) + min;
  }
}
