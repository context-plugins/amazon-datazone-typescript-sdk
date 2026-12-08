import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type OwnerUserPropertiesOutput = {
  /** The ID of the owner user. */
  userId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ownerUserPropertiesOutputSchema: Schema<OwnerUserPropertiesOutput> =
  s.object<OwnerUserPropertiesOutput>(
    {
      userId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
