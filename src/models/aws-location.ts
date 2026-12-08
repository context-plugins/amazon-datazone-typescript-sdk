import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AwsLocation = {
  /** The access role of a connection. */
  accessRole?: string;
  /** The account ID of a connection. */
  awsAccountId?: string;
  /** The Region of a connection. */
  awsRegion?: string;
  /** The IAM connection ID of a connection. */
  iamConnectionId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const awsLocationSchema: Schema<AwsLocation> = s.object<AwsLocation>(
  {
    accessRole: s.optional(s.string()),
    awsAccountId: s.optional(s.string()),
    awsRegion: s.optional(s.string()),
    iamConnectionId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
