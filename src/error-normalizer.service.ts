import { isPlainObject } from "./is-plain-object";

export type NormalizedError = { message: string; name?: string; stack?: string; cause?: NormalizedError };

export class ErrorNormalizer {
  static normalize(error: unknown): NormalizedError {
    return ErrorNormalizer.normalizeWithGuard(error, new WeakSet());
  }

  static isNormalizedError(value: unknown): value is NormalizedError {
    return isPlainObject(value) && "message" in value && typeof value["message"] === "string";
  }

  private static normalizeWithGuard(error: unknown, seen: WeakSet<object>): NormalizedError {
    if (ErrorNormalizer.isNormalizedError(error)) {
      if (seen.has(error)) return { message: error.message, name: error.name };

      seen.add(error);

      const cause = error.cause ? ErrorNormalizer.normalizeWithGuard(error.cause, seen) : undefined;

      return { message: error.message, name: error.name, stack: error.stack, cause };
    }

    if (error instanceof Error) {
      if (seen.has(error)) return { message: error.message, name: error.name };

      seen.add(error);

      const cause = ErrorNormalizer.normalizeCause(error.cause, seen);

      return { message: error.message, name: error.name, stack: error.stack, cause };
    }

    return { message: String(error) };
  }

  private static normalizeCause(cause: unknown, seen: WeakSet<object>): NormalizedError | undefined {
    if (cause instanceof Error) return ErrorNormalizer.normalizeWithGuard(cause, seen);
    if (typeof cause === "string") return { message: cause };
    return undefined;
  }
}
