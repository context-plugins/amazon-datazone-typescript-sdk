import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AccountInfo = {
  /** The account ID. */
  awsAccountId: string;
  /** The regions supported for an account within an account pool. */
  supportedRegions: string[];
  /** The account name. */
  awsAccountName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accountInfoSchema: Schema<AccountInfo> = s.object<AccountInfo>(
  {
    awsAccountId: s.string(),
    supportedRegions: s.array(s.string()),
    awsAccountName: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
