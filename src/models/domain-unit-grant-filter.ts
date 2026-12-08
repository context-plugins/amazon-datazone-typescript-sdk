import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Exactly one member is set. */
export type DomainUnitGrantFilter = {
  allDomainUnitsGrantFilter?: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const domainUnitGrantFilterSchema: Schema<DomainUnitGrantFilter> = s.object<DomainUnitGrantFilter>(
  {
    allDomainUnitsGrantFilter: s.optional(s.record(s.string(), s.unknown())),
  },
  { additionalProperties: s.json() },
);
