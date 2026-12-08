import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  redshiftCredentialConfigurationSchema,
  type RedshiftCredentialConfiguration,
} from "./redshift-credential-configuration.js";
import { redshiftStorageSchema, type RedshiftStorage } from "./redshift-storage.js";
import {
  relationalFilterConfigurationSchema,
  type RelationalFilterConfiguration,
} from "./relational-filter-configuration.js";

export type RedshiftRunConfigurationInput = {
  /**
   * The data access role included in the configuration details of the Amazon Redshift data source.
   */
  dataAccessRole?: string;
  /**
   * The relational filger configurations included in the configuration details of the Amazon
   * Redshift data source.
   */
  relationalFilterConfigurations: RelationalFilterConfiguration[];
  redshiftCredentialConfiguration?: RedshiftCredentialConfiguration;
  /** Exactly one member is set. */
  redshiftStorage?: RedshiftStorage;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const redshiftRunConfigurationInputSchema: Schema<RedshiftRunConfigurationInput> =
  s.object<RedshiftRunConfigurationInput>(
    {
      dataAccessRole: s.optional(s.string()),
      relationalFilterConfigurations: s.array(s.lazy(() => relationalFilterConfigurationSchema)),
      redshiftCredentialConfiguration: s.optional(s.lazy(() => redshiftCredentialConfigurationSchema)),
      redshiftStorage: s.optional(s.lazy(() => redshiftStorageSchema)),
    },
    { additionalProperties: s.json() },
  );
