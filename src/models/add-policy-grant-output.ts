import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AddPolicyGrantOutput = {
  /** The ID of the policy grant that was added to a specified entity. */
  grantId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const addPolicyGrantOutputSchema: Schema<AddPolicyGrantOutput> = s.object<AddPolicyGrantOutput>(
  {
    grantId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
