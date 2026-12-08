import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { domainUnitTargetSchema, type DomainUnitTarget } from "./domain-unit-target.js";

/** Exactly one member is set. */
export type RuleTarget = {
  domainUnitTarget?: DomainUnitTarget;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ruleTargetSchema: Schema<RuleTarget> = s.object<RuleTarget>(
  {
    domainUnitTarget: s.optional(s.lazy(() => domainUnitTargetSchema)),
  },
  { additionalProperties: s.json() },
);
