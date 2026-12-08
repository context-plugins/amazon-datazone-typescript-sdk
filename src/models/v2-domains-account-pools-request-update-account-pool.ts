import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { accountSourceSchema, type AccountSource } from "./account-source.js";
import { resolutionStrategySchema, type ResolutionStrategy } from "./resolution-strategy.js";

export type V2DomainsAccountPoolsRequestUpdateAccountPool = {
  /** The name of the account pool that is to be updated. */
  name?: string;
  /** The description of the account pool that is to be udpated. */
  description?: string;
  /** The mechanism used to resolve the account selection from the account pool. */
  resolutionStrategy?: ResolutionStrategy;
  /** Exactly one member is set. */
  accountSource?: AccountSource;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2DomainsAccountPoolsRequestUpdateAccountPoolSchema: Schema<V2DomainsAccountPoolsRequestUpdateAccountPool> =
  s.object<V2DomainsAccountPoolsRequestUpdateAccountPool>(
    {
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      resolutionStrategy: s.optional(s.lazy(() => resolutionStrategySchema)),
      accountSource: s.optional(s.lazy(() => accountSourceSchema)),
    },
    { additionalProperties: s.json() },
  );
