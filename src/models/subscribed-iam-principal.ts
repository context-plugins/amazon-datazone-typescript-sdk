import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SubscribedIamPrincipal = {
  /** The ARN of the subscribed IAM principal. */
  principalArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const subscribedIamPrincipalSchema: Schema<SubscribedIamPrincipal> = s.object<SubscribedIamPrincipal>(
  {
    principalArn: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
