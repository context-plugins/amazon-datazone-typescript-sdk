import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DomainUnitUserProperties = {
  /** The ID of teh domain unit user. */
  userId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const domainUnitUserPropertiesSchema: Schema<DomainUnitUserProperties> =
  s.object<DomainUnitUserProperties>(
    {
      userId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
