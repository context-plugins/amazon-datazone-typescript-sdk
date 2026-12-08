import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { accountSourceSchema, type AccountSource } from "./account-source.js";
import { resolutionStrategySchema, type ResolutionStrategy } from "./resolution-strategy.js";

export type UpdateAccountPoolOutput = {
  /** The domain ID where the account pool that is to be updated lives. */
  domainId?: string;
  /** The name of the account pool that is to be updated. */
  name?: string;
  /** The ID of the account pool that is to be updated. */
  id?: string;
  /** The description of the account pool that is to be udpated. */
  description?: string;
  /** The mechanism used to resolve the account selection from the account pool. */
  resolutionStrategy?: ResolutionStrategy;
  /** Exactly one member is set. */
  accountSource: AccountSource;
  /** The user who created the account pool. */
  createdBy: string;
  /** The timestamp at which the account pool was created. */
  createdAt?: string;
  /** The timestamp at which the account pool was last updated. */
  lastUpdatedAt?: string;
  /** The user who last updated the account pool. */
  updatedBy?: string;
  /** The domain ID in which the account pool that is to be updated lives. */
  domainUnitId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateAccountPoolOutputSchema: Schema<UpdateAccountPoolOutput> =
  s.object<UpdateAccountPoolOutput>(
    {
      domainId: s.optional(s.string()),
      name: s.optional(s.string()),
      id: s.optional(s.string()),
      description: s.optional(s.string()),
      resolutionStrategy: s.optional(s.lazy(() => resolutionStrategySchema)),
      accountSource: accountSourceSchema,
      createdBy: s.string(),
      createdAt: s.optional(s.string()),
      lastUpdatedAt: s.optional(s.string()),
      updatedBy: s.optional(s.string()),
      domainUnitId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
