import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { s3FilesLocationSchema, type S3FilesLocation } from "./s3-files-location.js";

/** Exactly one member is set. */
export type SourceLocation = {
  /** The Amazon Simple Storage Service URI of the notebook source file. */
  s3?: string;
  s3Files?: S3FilesLocation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sourceLocationSchema: Schema<SourceLocation> = s.object<SourceLocation>(
  {
    s3: s.optional(s.string()),
    s3Files: s.optional(s.lazy(() => s3FilesLocationSchema)),
  },
  { additionalProperties: s.json() },
);
