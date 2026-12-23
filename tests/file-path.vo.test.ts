import { describe, expect, test } from "bun:test";
import * as v from "valibot";
import { DirectoryPathAbsoluteSchema } from "../src/directory-path-absolute.vo";
import { DirectoryPathRelativeSchema } from "../src/directory-path-relative.vo";
import { FilePathAbsolute, FilePathRelative } from "../src/file-path.vo";
import { Filename } from "../src/filename.vo";

describe("FilePathRelative", () => {
  test("fromParts", () => {
    expect(FilePathRelative.fromParts("users/avatars", Filename.fromString("avatar.webp")).get()).toEqual(
      "users/avatars/avatar.webp",
    );
  });

  test("fromString", () => {
    const path = FilePathRelative.fromString("tmp/file.txt");

    expect(path.get()).toEqual("tmp/file.txt");
    expect(path.getDirectory()).toEqual(v.parse(DirectoryPathRelativeSchema, "tmp"));
    expect(path.getFilename().get()).toEqual("file.txt");
  });

  test("rejects absolute paths", () => {
    expect(() => FilePathRelative.fromString("/tmp/file.txt")).toThrow("file.path.relative.leading.slash");
  });

  test("withFilename", () => {
    expect(
      FilePathRelative.fromParts("users/avatars", Filename.fromString("avatar.webp"))
        .withFilename(Filename.fromString("avatar.png"))
        .get(),
    ).toEqual("users/avatars/avatar.png");
  });

  test("withDirectory", () => {
    expect(
      FilePathRelative.fromParts("users/avatars", Filename.fromString("avatar.webp"))
        .withDirectory(v.parse(DirectoryPathRelativeSchema, "users/pictures"))
        .get(),
    ).toEqual("users/pictures/avatar.webp");
  });

  test("toAbsolute", () => {
    expect(
      FilePathRelative.fromParts("users/avatars", Filename.fromString("avatar.webp"))
        .toAbsolute(v.parse(DirectoryPathAbsoluteSchema, "/tmp/app"))
        .get(),
    ).toEqual("/tmp/app/avatar.webp");
  });
});

describe("FilePathAbsolute", () => {
  test("fromParts", () => {
    expect(FilePathAbsolute.fromParts("/tmp/app/users", Filename.fromString("avatar.webp")).get()).toEqual(
      "/tmp/app/users/avatar.webp",
    );
  });

  test("fromString", () => {
    const path = FilePathAbsolute.fromString("/avatar.webp");

    expect(path.get()).toEqual("/avatar.webp");
    expect(path.getDirectory()).toEqual(v.parse(DirectoryPathAbsoluteSchema, "/"));
    expect(path.getFilename().get()).toEqual("avatar.webp");
  });

  test("rejects relative paths", () => {
    expect(() => FilePathAbsolute.fromString("var/uploads/avatar.webp")).toThrow(
      "file.path.absolute.leading.slash",
    );
  });

  test("withFilename", () => {
    expect(
      FilePathAbsolute.fromParts("/tmp/app/users", Filename.fromString("avatar.webp"))
        .withFilename(Filename.fromString("avatar.png"))
        .get(),
    ).toEqual("/tmp/app/users/avatar.png");
  });

  test("withDirectory", () => {
    expect(
      FilePathAbsolute.fromParts("/tmp/app/users", Filename.fromString("avatar.webp"))
        .withDirectory(v.parse(DirectoryPathAbsoluteSchema, "/var/lib/app/users"))
        .get(),
    ).toEqual("/var/lib/app/users/avatar.webp");
  });

  test("toRelative", () => {
    expect(
      FilePathAbsolute.fromParts("/tmp/app/users", Filename.fromString("avatar.webp"))
        .toRelative(v.parse(DirectoryPathRelativeSchema, "users/avatars"))
        .get(),
    ).toEqual("users/avatars/avatar.webp");
  });
});
