import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Exactly one member is set. */
export type Member = {
  /** The user ID of a project member. */
  userIdentifier?: string;
  /** The ID of the group of a project member. */
  groupIdentifier?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const memberSchema: Schema<Member> = s.object<Member>(
  {
    userIdentifier: s.optional(s.string()),
    groupIdentifier: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
