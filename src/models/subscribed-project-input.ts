import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SubscribedProjectInput = {
  /** The identifier of the project that is to be given a subscription grant. */
  identifier?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const subscribedProjectInputSchema: Schema<SubscribedProjectInput> = s.object<SubscribedProjectInput>(
  {
    identifier: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
