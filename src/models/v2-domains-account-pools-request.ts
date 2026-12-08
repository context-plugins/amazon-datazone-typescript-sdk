import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { accountSourceSchema, type AccountSource } from "./account-source.js";

export type V2DomainsAccountPoolsRequest = {
  /** The name of the account pool. */
  name: string;
  /** The description of the account pool. */
  description?: string;
  /**
   * The mechanism used to resolve the account selection from the account pool.
   *
   * @default "MANUAL"
   */
  resolutionStrategy?: "MANUAL";
  /** Exactly one member is set. */
  accountSource: AccountSource;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2DomainsAccountPoolsRequestSchema: Schema<V2DomainsAccountPoolsRequest> =
  s.object<V2DomainsAccountPoolsRequest>(
    {
      name: s.string(),
      description: s.optional(s.string()),
      resolutionStrategy: s.defaulted(s.literal("MANUAL"), "MANUAL"),
      accountSource: accountSourceSchema,
    },
    { additionalProperties: s.json() },
  );
