import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { redshiftCredentialsSchema, type RedshiftCredentials } from "./redshift-credentials.js";
import {
  redshiftLineageSyncConfigurationInputSchema,
  type RedshiftLineageSyncConfigurationInput,
} from "./redshift-lineage-sync-configuration-input.js";
import {
  redshiftStoragePropertiesSchema,
  type RedshiftStorageProperties,
} from "./redshift-storage-properties.js";

export type RedshiftPropertiesPatch = {
  /** Exactly one member is set. */
  storage?: RedshiftStorageProperties;
  /** The name in the Amazon Redshift properties patch. */
  databaseName?: string;
  /** The host in the Amazon Redshift properties patch. */
  host?: string;
  /** The port in the Amazon Redshift properties patch. */
  port?: number;
  /** Exactly one member is set. */
  credentials?: RedshiftCredentials;
  lineageSync?: RedshiftLineageSyncConfigurationInput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const redshiftPropertiesPatchSchema: Schema<RedshiftPropertiesPatch> =
  s.object<RedshiftPropertiesPatch>(
    {
      storage: s.optional(s.lazy(() => redshiftStoragePropertiesSchema)),
      databaseName: s.optional(s.string()),
      host: s.optional(s.string()),
      port: s.optional(s.int()),
      credentials: s.optional(s.lazy(() => redshiftCredentialsSchema)),
      lineageSync: s.optional(s.lazy(() => redshiftLineageSyncConfigurationInputSchema)),
    },
    { additionalProperties: s.json() },
  );
