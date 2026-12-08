import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SubscribedGroupInput = {
  /** The ID of the subscribed group. */
  identifier?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const subscribedGroupInputSchema: Schema<SubscribedGroupInput> = s.object<SubscribedGroupInput>(
  {
    identifier: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
