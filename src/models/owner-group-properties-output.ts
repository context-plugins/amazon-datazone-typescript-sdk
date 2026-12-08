import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type OwnerGroupPropertiesOutput = {
  /** The ID of the domain unit owners group. */
  groupId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ownerGroupPropertiesOutputSchema: Schema<OwnerGroupPropertiesOutput> =
  s.object<OwnerGroupPropertiesOutput>(
    {
      groupId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
