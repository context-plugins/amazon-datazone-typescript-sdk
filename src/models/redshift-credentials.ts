import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { usernamePasswordSchema, type UsernamePassword } from "./username-password.js";

/** Exactly one member is set. */
export type RedshiftCredentials = {
  /** The secret ARN of the Amazon Redshift credentials of a connection. */
  secretArn?: string;
  usernamePassword?: UsernamePassword;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const redshiftCredentialsSchema: Schema<RedshiftCredentials> = s.object<RedshiftCredentials>(
  {
    secretArn: s.optional(s.string()),
    usernamePassword: s.optional(s.lazy(() => usernamePasswordSchema)),
  },
  { additionalProperties: s.json() },
);
