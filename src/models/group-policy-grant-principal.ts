import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Exactly one member is set. */
export type GroupPolicyGrantPrincipal = {
  /** The ID Of the group of the group principal. */
  groupIdentifier?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const groupPolicyGrantPrincipalSchema: Schema<GroupPolicyGrantPrincipal> =
  s.object<GroupPolicyGrantPrincipal>(
    {
      groupIdentifier: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
