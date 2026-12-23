import * as v from "valibot";
import { DirectoryPathAbsoluteSchema } from "./directory-path-absolute.vo";
import { FilenameFromString } from "./filename-from-string.vo";
import { Filename } from "./filename.vo";

export const FilePathAbsoluteSchemaError = {
  Type: "file.path.absolute.type",
  LeadingSlash: "file.path.absolute.leading.slash",
  TrailingSlash: "file.path.absolute.trailing.slash",
  BackslashForbidden: "file.path.absolute.backslash.forbidden",
  Empty: "file.path.absolute.empty",
};

export const FilePathAbsoluteSchema = v.pipe(
  v.string(FilePathAbsoluteSchemaError.Type),
  v.minLength(1, FilePathAbsoluteSchemaError.Empty),
  v.check((value) => value.startsWith("/"), FilePathAbsoluteSchemaError.LeadingSlash),
  v.check((value) => !value.endsWith("/"), FilePathAbsoluteSchemaError.TrailingSlash),
  v.check((value) => !value.includes("\\"), FilePathAbsoluteSchemaError.BackslashForbidden),
  v.transform((value) => {
    const index = value.lastIndexOf("/");

    return { directory: value.slice(0, index) || "/", filename: value.slice(index + 1) };
  }),
  v.object({
    directory: DirectoryPathAbsoluteSchema,
    filename: v.pipe(
      FilenameFromString,
      v.transform(({ basename, extension }) => Filename.fromPartsSafe(basename, extension)),
    ),
  }),
  v.brand("FilePathAbsoluteSchema"),
);

export type FilePathAbsoluteType = v.InferOutput<typeof FilePathAbsoluteSchema>;
