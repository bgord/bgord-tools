import * as v from "valibot";
import { RoundingDecimalStrategy } from "./rounding-decimal.strategy";
import { SizeBytes, type SizeBytesType } from "./size-bytes.vo";

enum SizeUnitEnum {
  b = "b",
  kB = "kB",
  MB = "MB",
  GB = "GB",
}

type SizeConfigType = { unit: SizeUnitEnum; value: number };

export class Size {
  private readonly unit: SizeUnitEnum;
  private readonly bytes: SizeBytesType;

  private static readonly MULTIPLIERS: Record<SizeUnitEnum, number> = {
    [SizeUnitEnum.b]: 1,
    [SizeUnitEnum.kB]: 1024,
    [SizeUnitEnum.MB]: 1024 ** 2,
    [SizeUnitEnum.GB]: 1024 ** 3,
  };

  private static readonly FORMAT_ROUND = new RoundingDecimalStrategy(2);

  private constructor(config: SizeConfigType) {
    this.unit = config.unit;
    this.bytes = v.parse(SizeBytes, config.value * Size.MULTIPLIERS[config.unit]);
  }

  static fromBytes(value: SizeConfigType["value"]): Size {
    return new Size({ value, unit: SizeUnitEnum.b });
  }

  static fromKb(value: SizeConfigType["value"]): Size {
    return new Size({ value, unit: SizeUnitEnum.kB });
  }

  static fromMB(value: SizeConfigType["value"]): Size {
    return new Size({ value, unit: SizeUnitEnum.MB });
  }

  static fromGB(value: SizeConfigType["value"]): Size {
    return new Size({ value, unit: SizeUnitEnum.GB });
  }

  toBytes(): SizeBytesType {
    return this.bytes;
  }

  tokB(): number {
    return this.toUnit(SizeUnitEnum.kB);
  }

  toMB(): number {
    return this.toUnit(SizeUnitEnum.MB);
  }

  toGB(): number {
    return this.toUnit(SizeUnitEnum.GB);
  }

  private toUnit(unit: SizeUnitEnum): number {
    return Size.FORMAT_ROUND.round(this.bytes / Size.MULTIPLIERS[unit]);
  }

  equals(another: Size): boolean {
    return this.bytes === another.toBytes();
  }

  isSmallerThan(another: Size): boolean {
    return this.bytes < another.toBytes();
  }

  isGreaterThan(another: Size): boolean {
    return this.bytes > another.toBytes();
  }

  format(unit: SizeUnitEnum): string {
    return `${this.toUnit(unit)} ${unit}`;
  }

  static toBytes(config: SizeConfigType): SizeBytesType {
    return new Size(config).toBytes();
  }

  static readonly unit = SizeUnitEnum;

  toString(): string {
    return this.format(this.unit);
  }

  toJSON(): { bytes: number } {
    return { bytes: this.bytes };
  }
}
