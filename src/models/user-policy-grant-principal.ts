import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Exactly one member is set. */
export type UserPolicyGrantPrincipal = {
  /** The user ID of the user policy grant principal. */
  userIdentifier?: string;
  allUsersGrantFilter?: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const userPolicyGrantPrincipalSchema: Schema<UserPolicyGrantPrincipal> =
  s.object<UserPolicyGrantPrincipal>(
    {
      userIdentifier: s.optional(s.string()),
      allUsersGrantFilter: s.optional(s.record(s.string(), s.unknown())),
    },
    { additionalProperties: s.json() },
  );
