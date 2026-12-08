import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { s3DestinationSchema, type S3Destination } from "./s3-destination.js";

/** Exactly one member is set. */
export type OutputLocation = {
  s3?: S3Destination;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const outputLocationSchema: Schema<OutputLocation> = s.object<OutputLocation>(
  {
    s3: s.optional(s.lazy(() => s3DestinationSchema)),
  },
  { additionalProperties: s.json() },
);
