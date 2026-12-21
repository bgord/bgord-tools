import * as v from "valibot";
import { PackageVersionSchema, type PackageVersionSchemaType } from "./package-version-schema.vo";

export class PackageVersion {
  private constructor(
    private readonly major: number,
    private readonly minor: number,
    private readonly patch: number,
  ) {}

  static fromVersionString(candidate: string): PackageVersion {
    return PackageVersion.fromVersionStringSafe(v.parse(PackageVersionSchema, candidate));
  }

  static fromVersionStringSafe(candidate: PackageVersionSchemaType): PackageVersion {
    const withoutPrefix = candidate.startsWith("v") ? candidate.slice(1) : candidate;
    const parts = withoutPrefix.split(".");
    const major = Number(parts[0]);
    const minor = Number(parts[1]);
    const patch = Number(parts[2]);

    return new PackageVersion(major, minor, patch);
  }

  private compareTo(another: PackageVersion): -1 | 0 | 1 {
    const difference = this.major - another.major || this.minor - another.minor || this.patch - another.patch;

    return Math.sign(difference) as -1 | 0 | 1;
  }

  equals(another: PackageVersion): boolean {
    return this.compareTo(another) === 0;
  }

  isGreaterThan(another: PackageVersion): boolean {
    return this.compareTo(another) === 1;
  }

  isGreaterThanOrEqual(another: PackageVersion): boolean {
    return this.compareTo(another) !== -1;
  }

  isSmallerThan(another: PackageVersion): boolean {
    return this.compareTo(another) === -1;
  }

  isSmallerThanOrEqual(another: PackageVersion): boolean {
    return this.compareTo(another) !== 1;
  }

  toString(): string {
    return `${this.major}.${this.minor}.${this.patch}`;
  }

  toJSON(): { major: number; minor: number; patch: number } {
    return { major: this.major, minor: this.minor, patch: this.patch };
  }
}
