import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type S3PropertiesPatch = {
  /** The Amazon S3 URI that's part of the Amazon S3 properties patch of a connection. */
  s3Uri: string;
  /**
   * The Amazon S3 Access Grant location ID that's part of the Amazon S3 properties patch of a
   * connection.
   */
  s3AccessGrantLocationId?: string;
  /** Specifies whether to register the Amazon S3 Access Grant location. */
  registerS3AccessGrantLocation?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const s3PropertiesPatchSchema: Schema<S3PropertiesPatch> = s.object<S3PropertiesPatch>(
  {
    s3Uri: s.string(),
    s3AccessGrantLocationId: s.optional(s.string()),
    registerS3AccessGrantLocation: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
