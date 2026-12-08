import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { s3FileSchema, type S3File } from "./s3-file.js";

export type S3FilesLocation = {
  /** The name of the Amazon Simple Storage Service bucket that contains the files to import. */
  bucket: string;
  /**
   * The files to import. Cells are created in the order in which you list the files. You can
   * specify between 1 and 100 files.
   */
  fileList: S3File[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const s3FilesLocationSchema: Schema<S3FilesLocation> = s.object<S3FilesLocation>(
  {
    bucket: s.string(),
    fileList: s.array(s.lazy(() => s3FileSchema)),
  },
  { additionalProperties: s.json() },
);
