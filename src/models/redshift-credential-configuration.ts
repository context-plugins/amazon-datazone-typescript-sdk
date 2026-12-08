import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RedshiftCredentialConfiguration = {
  /** The ARN of a secret manager for an Amazon Redshift cluster. */
  secretManagerArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const redshiftCredentialConfigurationSchema: Schema<RedshiftCredentialConfiguration> =
  s.object<RedshiftCredentialConfiguration>(
    {
      secretManagerArn: s.string(),
    },
    { additionalProperties: s.json() },
  );
