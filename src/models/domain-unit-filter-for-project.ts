import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DomainUnitFilterForProject = {
  /** The domain unit ID to use in the filter. */
  domainUnit: string;
  /** Specifies whether to include child domain units. */
  includeChildDomainUnits?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const domainUnitFilterForProjectSchema: Schema<DomainUnitFilterForProject> =
  s.object<DomainUnitFilterForProject>(
    {
      domainUnit: s.string(),
      includeChildDomainUnits: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
