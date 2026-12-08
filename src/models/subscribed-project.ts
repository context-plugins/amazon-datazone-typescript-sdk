import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SubscribedProject = {
  /** The identifier of the project that has the subscription grant. */
  id?: string;
  /** The name of the project that has the subscription grant. */
  name?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const subscribedProjectSchema: Schema<SubscribedProject> = s.object<SubscribedProject>(
  {
    id: s.optional(s.string()),
    name: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
