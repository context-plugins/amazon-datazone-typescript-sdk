import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SubscribedIamPrincipalInput = {
  /** The ARN of the subscribed IAM principal. */
  identifier?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const subscribedIamPrincipalInputSchema: Schema<SubscribedIamPrincipalInput> =
  s.object<SubscribedIamPrincipalInput>(
    {
      identifier: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
