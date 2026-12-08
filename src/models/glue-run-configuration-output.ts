import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  relationalFilterConfigurationSchema,
  type RelationalFilterConfiguration,
} from "./relational-filter-configuration.js";

export type GlueRunConfigurationOutput = {
  /**
   * The Amazon Web Services account ID included in the configuration details of the Amazon Web
   * Services Glue data source.
   */
  accountId?: string;
  /**
   * The Amazon Web Services region included in the configuration details of the Amazon Web Services
   * Glue data source.
   */
  region?: string;
  /**
   * The data access role included in the configuration details of the Amazon Web Services Glue data
   * source.
   */
  dataAccessRole?: string;
  /**
   * The relational filter configurations included in the configuration details of the Amazon Web
   * Services Glue data source.
   */
  relationalFilterConfigurations: RelationalFilterConfiguration[];
  /**
   * Specifies whether to automatically import data quality metrics as part of the data source run.
   */
  autoImportDataQualityResult?: boolean;
  /** The catalog name in the Amazon Web Services Glue run configuration. */
  catalogName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const glueRunConfigurationOutputSchema: Schema<GlueRunConfigurationOutput> =
  s.object<GlueRunConfigurationOutput>(
    {
      accountId: s.optional(s.string()),
      region: s.optional(s.string()),
      dataAccessRole: s.optional(s.string()),
      relationalFilterConfigurations: s.array(s.lazy(() => relationalFilterConfigurationSchema)),
      autoImportDataQualityResult: s.optional(s.boolean()),
      catalogName: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
