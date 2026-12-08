import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type V2DomainsDomainUnitsRequestUpdateDomainUnit = {
  /** The description of the domain unit that you want to update. */
  description?: string;
  /** The name of the domain unit that you want to update. */
  name?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2DomainsDomainUnitsRequestUpdateDomainUnitSchema: Schema<V2DomainsDomainUnitsRequestUpdateDomainUnit> =
  s.object<V2DomainsDomainUnitsRequestUpdateDomainUnit>(
    {
      description: s.optional(s.string()),
      name: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
