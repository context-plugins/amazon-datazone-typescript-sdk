import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AmazonQPropertiesInput = {
  /** Specifies whether Amazon Q is enabled for the connection. */
  isEnabled: boolean;
  /** The profile ARN of the connection's Amazon Q properties. */
  profileArn?: string;
  /** The authentication mode of the connection's Amazon Q properties. */
  authMode?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const amazonQPropertiesInputSchema: Schema<AmazonQPropertiesInput> = s.object<AmazonQPropertiesInput>(
  {
    isEnabled: s.boolean(),
    profileArn: s.optional(s.string()),
    authMode: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
