import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DomainUnitSummary = {
  /** The name of the domain unit summary. */
  name: string;
  /** The ID of the domain unit summary. */
  id: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const domainUnitSummarySchema: Schema<DomainUnitSummary> = s.object<DomainUnitSummary>(
  {
    name: s.string(),
    id: s.string(),
  },
  { additionalProperties: s.json() },
);
