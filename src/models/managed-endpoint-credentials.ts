import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ManagedEndpointCredentials = {
  /** The identifier of the managed endpoint credentials. */
  id?: string;
  /** The ARN of the managed endpoint credentials. */
  token?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const managedEndpointCredentialsSchema: Schema<ManagedEndpointCredentials> =
  s.object<ManagedEndpointCredentials>(
    {
      id: s.optional(s.string()),
      token: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
