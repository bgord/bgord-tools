import { describe, expect, test } from "bun:test";
import * as v from "valibot";
import { DirectoryPathAbsoluteSchema } from "../src/directory-path-absolute.vo";
import { FilePathAbsoluteSchema } from "../src/file-path-absolute-schema.vo";

describe("FilePathAbsoluteSchema", () => {
  test("happy path", () => {
    const path = v.parse(FilePathAbsoluteSchema, "/var/uploads/avatar.webp");

    expect(path.directory).toEqual(v.parse(DirectoryPathAbsoluteSchema, "/var/uploads"));
    expect(path.filename.get()).toEqual("avatar.webp");
  });

  test("happy path - root directory", () => {
    const path = v.parse(FilePathAbsoluteSchema, "/avatar.webp");

    expect(path.directory).toEqual(v.parse(DirectoryPathAbsoluteSchema, "/"));
    expect(path.filename.get()).toEqual("avatar.webp");
  });

  test("rejects non-string - number", () => {
    expect(() => v.parse(FilePathAbsoluteSchema, 123)).toThrow("file.path.absolute.type");
  });

  test("rejects non-string - null", () => {
    expect(() => v.parse(FilePathAbsoluteSchema, null)).toThrow("file.path.absolute.type");
  });

  test("rejects empty", () => {
    expect(() => v.parse(FilePathAbsoluteSchema, "")).toThrow("file.path.absolute.empty");
  });

  test("rejects lacking leading slash", () => {
    expect(() => v.parse(FilePathAbsoluteSchema, "var/uploads/avatar.webp")).toThrow(
      "file.path.absolute.leading.slash",
    );
  });

  test("rejects backslashes", () => {
    expect(() => v.parse(FilePathAbsoluteSchema, "/var\\uploads/avatar.webp")).toThrow(
      "file.path.absolute.backslash.forbidden",
    );
  });

  test("rejects trailing slash", () => {
    expect(() => v.parse(FilePathAbsoluteSchema, "/var/uploads/avatar.webp/")).toThrow(
      "file.path.absolute.trailing.slash",
    );
  });

  test("delegated failures", () => {
    const invalid = [
      ["/var/./avatar.webp", "directory.path.absolute.bad.segments"],
      ["/var/../avatar.webp", "directory.path.absolute.bad.segments"],
      ["/var/\u0000/uploads/avatar.webp", "directory.path.absolute.bad.segments"],
      ["/var/uploads/avatar", "filename.from.string.invalid"],
      ["/var/uploads/avatar name.webp", "basename.bad.chars"],
      ["/var/upload s/avatar.webp", "directory.path.absolute.bad.segments"],
    ] as const;

    for (const [value, message] of invalid) {
      expect(() => v.parse(FilePathAbsoluteSchema, value)).toThrow(message);
      expect(v.safeParse(FilePathAbsoluteSchema, value).success).toEqual(false);
    }
  });
});
