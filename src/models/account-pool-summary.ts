import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resolutionStrategySchema, type ResolutionStrategy } from "./resolution-strategy.js";

export type AccountPoolSummary = {
  /** The ID of the domain. */
  domainId?: string;
  /** The ID of the account pool. */
  id?: string;
  /** The name of the account pool. */
  name?: string;
  /** The mechanism used to resolve the account selection from the account pool. */
  resolutionStrategy?: ResolutionStrategy;
  /** The ID of the domain unit. */
  domainUnitId?: string;
  /** The user who created the account pool. */
  createdBy?: string;
  /** The user who updated the account pool. */
  updatedBy?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accountPoolSummarySchema: Schema<AccountPoolSummary> = s.object<AccountPoolSummary>(
  {
    domainId: s.optional(s.string()),
    id: s.optional(s.string()),
    name: s.optional(s.string()),
    resolutionStrategy: s.optional(s.lazy(() => resolutionStrategySchema)),
    domainUnitId: s.optional(s.string()),
    createdBy: s.optional(s.string()),
    updatedBy: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
