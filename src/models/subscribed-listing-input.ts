import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SubscribedListingInput = {
  /** The identifier of the published asset for which the subscription grant is to be created. */
  identifier: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const subscribedListingInputSchema: Schema<SubscribedListingInput> = s.object<SubscribedListingInput>(
  {
    identifier: s.string(),
  },
  { additionalProperties: s.json() },
);
