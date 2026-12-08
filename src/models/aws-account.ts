import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Exactly one member is set. */
export type AwsAccount = {
  /** The account ID of a project. */
  awsAccountId?: string;
  /** The account ID path of a project. */
  awsAccountIdPath?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const awsAccountSchema: Schema<AwsAccount> = s.object<AwsAccount>(
  {
    awsAccountId: s.optional(s.string()),
    awsAccountIdPath: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
