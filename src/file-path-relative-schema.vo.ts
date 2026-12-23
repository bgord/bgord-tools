import * as v from "valibot";
import { DirectoryPathRelativeSchema } from "./directory-path-relative.vo";
import { FilenameFromString } from "./filename-from-string.vo";
import { Filename } from "./filename.vo";

export const FilePathRelativeSchemaError = {
  Type: "file.path.relative.type",
  LeadingSlash: "file.path.relative.leading.slash",
  TrailingSlash: "file.path.relative.trailing.slash",
  BackslashForbidden: "file.path.relative.backslash.forbidden",
  RequiresDirectory: "file.path.relative.requires.directory",
  Empty: "file.path.relative.empty",
};

export const FilePathRelativeSchema = v.pipe(
  v.string(FilePathRelativeSchemaError.Type),
  v.minLength(1, FilePathRelativeSchemaError.Empty),
  v.check((value) => !value.startsWith("/"), FilePathRelativeSchemaError.LeadingSlash),
  v.check((value) => !value.endsWith("/"), FilePathRelativeSchemaError.TrailingSlash),
  v.check((value) => !value.includes("\\"), FilePathRelativeSchemaError.BackslashForbidden),
  v.check((value) => value.includes("/"), FilePathRelativeSchemaError.RequiresDirectory),
  v.transform((value) => {
    const index = value.lastIndexOf("/");

    return { directory: value.slice(0, index), filename: value.slice(index + 1) };
  }),
  v.object({
    directory: DirectoryPathRelativeSchema,
    filename: v.pipe(
      FilenameFromString,
      v.transform(({ basename, extension }) => Filename.fromPartsSafe(basename, extension)),
    ),
  }),
  v.brand("FilePathRelativeSchema"),
);

export type FilePathRelativeType = v.InferOutput<typeof FilePathRelativeSchema>;
