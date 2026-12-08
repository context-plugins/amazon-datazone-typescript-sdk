import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusS3PropertiesOutputSchema,
  type StatusS3PropertiesOutput,
} from "./status-s3-properties-output.js";

export type S3PropertiesOutput = {
  /** The Amazon S3 URI that's part of the Amazon S3 properties of a connection. */
  s3Uri: string;
  /**
   * The Amazon S3 Access Grant location ID that's part of the Amazon S3 properties of a connection.
   */
  s3AccessGrantLocationId?: string;
  /** Specifies whether to register the Amazon S3 Access Grant location. */
  registerS3AccessGrantLocation?: boolean;
  /** The status of the Amazon S3 connection. */
  status?: StatusS3PropertiesOutput;
  /** The error message that gets displayed. */
  errorMessage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const s3PropertiesOutputSchema: Schema<S3PropertiesOutput> = s.object<S3PropertiesOutput>(
  {
    s3Uri: s.string(),
    s3AccessGrantLocationId: s.optional(s.string()),
    registerS3AccessGrantLocation: s.optional(s.boolean()),
    status: s.optional(s.lazy(() => statusS3PropertiesOutputSchema)),
    errorMessage: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
