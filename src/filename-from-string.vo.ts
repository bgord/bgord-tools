import * as v from "valibot";
import { Basename } from "./basename.vo";
import { Extension } from "./extension.vo";

export const FilenameFromStringError = {
  Type: "filename.from.string.type",
  Invalid: "filename.from.string.invalid",
};

// .+ at least one character, advances to the last dot
// .
// .+ at least one character
const DOT_WITH_SIDES = /^.+\..+$/;

export const FilenameFromString = v.pipe(
  v.string(FilenameFromStringError.Type),
  v.regex(DOT_WITH_SIDES, FilenameFromStringError.Invalid),
  v.transform((value) => {
    const index = value.lastIndexOf(".");

    return { basename: value.slice(0, index), extension: value.slice(index + 1) };
  }),
  v.object({ basename: Basename, extension: Extension }),
);

export type FilenameFromStringType = v.InferOutput<typeof FilenameFromString>;
