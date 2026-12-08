import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DomainUnitTarget = {
  /** The ID of the domain unit. */
  domainUnitId: string;
  /** Specifies whether to apply a rule to the child domain units. */
  includeChildDomainUnits?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const domainUnitTargetSchema: Schema<DomainUnitTarget> = s.object<DomainUnitTarget>(
  {
    domainUnitId: s.string(),
    includeChildDomainUnits: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
