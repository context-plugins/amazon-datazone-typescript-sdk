import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SubscriptionTargetForm = {
  /** The form name included in the subscription target configuration. */
  formName: string;
  /** The content of the subscription target configuration. */
  content: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const subscriptionTargetFormSchema: Schema<SubscriptionTargetForm> = s.object<SubscriptionTargetForm>(
  {
    formName: s.string(),
    content: s.string(),
  },
  { additionalProperties: s.json() },
);
