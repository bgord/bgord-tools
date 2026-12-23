import { describe, expect, test } from "bun:test";
import * as v from "valibot";
import { DirectoryPathRelativeSchema } from "../src/directory-path-relative.vo";
import { FilePathRelativeSchema } from "../src/file-path-relative-schema.vo";

describe("FilePathRelativeSchema", () => {
  test("happy path", () => {
    const path = v.parse(FilePathRelativeSchema, "tmp/file.txt");

    expect(path.directory).toEqual(v.parse(DirectoryPathRelativeSchema, "tmp"));
    expect(path.filename.get()).toEqual("file.txt");
  });

  test("happy path - nested directories", () => {
    const path = v.parse(FilePathRelativeSchema, "a/b/c/avatar.webp");

    expect(path.directory).toEqual(v.parse(DirectoryPathRelativeSchema, "a/b/c"));
    expect(path.filename.get()).toEqual("avatar.webp");
  });

  test("happy path - dot in basename", () => {
    const path = v.parse(FilePathRelativeSchema, "dir/sub/archive.tar.gz");

    expect(path.directory).toEqual(v.parse(DirectoryPathRelativeSchema, "dir/sub"));
    expect(path.filename.get()).toEqual("archive.tar.gz");
  });

  test("rejects non-string - null", () => {
    expect(() => v.parse(FilePathRelativeSchema, null)).toThrow("file.path.relative.type");
  });

  test("rejects non-string - number", () => {
    expect(() => v.parse(FilePathRelativeSchema, 123)).toThrow("file.path.relative.type");
  });

  test("rejects empty", () => {
    expect(() => v.parse(FilePathRelativeSchema, "")).toThrow("file.path.relative.empty");
  });

  test("rejects leading slash", () => {
    expect(() => v.parse(FilePathRelativeSchema, "/tmp/file.txt")).toThrow(
      "file.path.relative.leading.slash",
    );
  });

  test("rejects backslash", () => {
    expect(() => v.parse(FilePathRelativeSchema, "tmp\\file.txt")).toThrow(
      "file.path.relative.backslash.forbidden",
    );
  });

  test("rejects no directory", () => {
    expect(() => v.parse(FilePathRelativeSchema, "file.txt")).toThrow(
      "file.path.relative.requires.directory",
    );
  });

  test("rejects trailing slash", () => {
    expect(() => v.parse(FilePathRelativeSchema, "tmp/")).toThrow("file.path.relative.trailing.slash");
  });

  test("delegated failures", () => {
    const invalid = [
      ["tmp/./file.txt", "directory.path.relative.bad.segments"],
      ["tmp/../file.txt", "directory.path.relative.bad.segments"],
      ["tmp/\u0000/sub/file.txt", "directory.path.relative.bad.segments"],
      ["my dir/file.txt", "directory.path.relative.bad.segments"],
      ["tmp/file", "filename.from.string.invalid"],
      ["tmp/file name.txt", "basename.bad.chars"],
    ] as const;

    for (const [value, message] of invalid) {
      expect(() => v.parse(FilePathRelativeSchema, value)).toThrow(message);
      expect(v.safeParse(FilePathRelativeSchema, value).success).toEqual(false);
    }
  });
});
