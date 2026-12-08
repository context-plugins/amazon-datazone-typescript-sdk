import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EnvironmentResolvedAccount = {
  /** The ID of the resolved account. */
  awsAccountId: string;
  /** The name of the resolved Region. */
  regionName: string;
  /** The ID of the account pool. */
  sourceAccountPoolId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const environmentResolvedAccountSchema: Schema<EnvironmentResolvedAccount> =
  s.object<EnvironmentResolvedAccount>(
    {
      awsAccountId: s.string(),
      regionName: s.string(),
      sourceAccountPoolId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
