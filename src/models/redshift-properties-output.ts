import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { redshiftCredentialsSchema, type RedshiftCredentials } from "./redshift-credentials.js";
import {
  redshiftLineageSyncConfigurationOutputSchema,
  type RedshiftLineageSyncConfigurationOutput,
} from "./redshift-lineage-sync-configuration-output.js";
import {
  redshiftStoragePropertiesSchema,
  type RedshiftStorageProperties,
} from "./redshift-storage-properties.js";
import {
  statusRedshiftPropertiesOutputSchema,
  type StatusRedshiftPropertiesOutput,
} from "./status-redshift-properties-output.js";

export type RedshiftPropertiesOutput = {
  /** Exactly one member is set. */
  storage?: RedshiftStorageProperties;
  /** Exactly one member is set. */
  credentials?: RedshiftCredentials;
  /** Specifies whether Amaon Redshift properties has a provisioned secret. */
  isProvisionedSecret?: boolean;
  /** The jdbcIam URL of the Amazon Redshift properties. */
  jdbcIamUrl?: string;
  /** The jdbcURL of the Amazon Redshift properties. */
  jdbcUrl?: string;
  /** The redshiftTempDir of the Amazon Redshift properties. */
  redshiftTempDir?: string;
  lineageSync?: RedshiftLineageSyncConfigurationOutput;
  /** The status in the Amazon Redshift properties. */
  status?: StatusRedshiftPropertiesOutput;
  /** The Amazon Redshift database name. */
  databaseName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const redshiftPropertiesOutputSchema: Schema<RedshiftPropertiesOutput> =
  s.object<RedshiftPropertiesOutput>(
    {
      storage: s.optional(s.lazy(() => redshiftStoragePropertiesSchema)),
      credentials: s.optional(s.lazy(() => redshiftCredentialsSchema)),
      isProvisionedSecret: s.optional(s.boolean()),
      jdbcIamUrl: s.optional(s.string()),
      jdbcUrl: s.optional(s.string()),
      redshiftTempDir: s.optional(s.string()),
      lineageSync: s.optional(s.lazy(() => redshiftLineageSyncConfigurationOutputSchema)),
      status: s.optional(s.lazy(() => statusRedshiftPropertiesOutputSchema)),
      databaseName: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
