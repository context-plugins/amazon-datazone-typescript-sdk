import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DomainUnitGroupProperties = {
  /** The ID of the domain unit group. */
  groupId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const domainUnitGroupPropertiesSchema: Schema<DomainUnitGroupProperties> =
  s.object<DomainUnitGroupProperties>(
    {
      groupId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
