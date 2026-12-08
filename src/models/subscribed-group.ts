import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SubscribedGroup = {
  /** The ID of the subscribed group. */
  id?: string;
  /** The name of the subscribed group. */
  name?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const subscribedGroupSchema: Schema<SubscribedGroup> = s.object<SubscribedGroup>(
  {
    id: s.optional(s.string()),
    name: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
