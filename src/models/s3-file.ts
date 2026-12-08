import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type S3File = {
  /** The key of the Amazon Simple Storage Service object to import. */
  key: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const s3FileSchema: Schema<S3File> = s.object<S3File>(
  {
    key: s.string(),
  },
  { additionalProperties: s.json() },
);
