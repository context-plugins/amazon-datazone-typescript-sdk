import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { s3Schema, type S3 } from "./s3.js";

/** Exactly one member is set. */
export type Permissions = {
  /** The S3 details of the asset permissions. */
  s3?: S3[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const permissionsSchema: Schema<Permissions> = s.object<Permissions>(
  {
    s3: s.optional(s.array(s.lazy(() => s3Schema))),
  },
  { additionalProperties: s.json() },
);
