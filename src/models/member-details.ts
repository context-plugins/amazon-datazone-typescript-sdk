import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { groupDetailsSchema, type GroupDetails } from "./group-details.js";
import { userDetailsSchema, type UserDetails } from "./user-details.js";

/** Exactly one member is set. */
export type MemberDetails = {
  user?: UserDetails;
  group?: GroupDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const memberDetailsSchema: Schema<MemberDetails> = s.object<MemberDetails>(
  {
    user: s.optional(s.lazy(() => userDetailsSchema)),
    group: s.optional(s.lazy(() => groupDetailsSchema)),
  },
  { additionalProperties: s.json() },
);
