import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type S3Destination = {
  /** The Amazon Simple Storage Service URI of the exported notebook. */
  uri?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const s3DestinationSchema: Schema<S3Destination> = s.object<S3Destination>(
  {
    uri: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
