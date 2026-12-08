import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UserDetails = {
  /** The identifier of the Amazon DataZone user. */
  userId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const userDetailsSchema: Schema<UserDetails> = s.object<UserDetails>(
  {
    userId: s.string(),
  },
  { additionalProperties: s.json() },
);
