import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dataSourceConfigurationInputSchema,
  type DataSourceConfigurationInput,
} from "./data-source-configuration-input.js";
import {
  enableSettingVariantIszwqbSchema,
  type EnableSettingVariantIszwqb,
} from "./enable-setting-variant-iszwqb.js";
import { formInputSchema, type FormInput } from "./form-input.js";
import {
  recommendationConfigurationSchema,
  type RecommendationConfiguration,
} from "./recommendation-configuration.js";
import { scheduleConfigurationSchema, type ScheduleConfiguration } from "./schedule-configuration.js";

export type V2DomainsDataSourcesRequestUpdateDataSource = {
  /** The name to be updated as part of the UpdateDataSource action. */
  name?: string;
  /** The description to be updated as part of the UpdateDataSource action. */
  description?: string;
  /** The enable setting to be updated as part of the UpdateDataSource action. */
  enableSetting?: EnableSettingVariantIszwqb;
  /** The publish on import setting to be updated as part of the UpdateDataSource action. */
  publishOnImport?: boolean;
  /** The asset forms to be updated as part of the UpdateDataSource action. */
  assetFormsInput?: FormInput[];
  schedule?: ScheduleConfiguration;
  /** Exactly one member is set. */
  configuration?: DataSourceConfigurationInput;
  recommendation?: RecommendationConfiguration;
  /**
   * Specifies that the granted permissions are retained in case of a self-subscribe functionality
   * failure for a data source.
   */
  retainPermissionsOnRevokeFailure?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2DomainsDataSourcesRequestUpdateDataSourceSchema: Schema<V2DomainsDataSourcesRequestUpdateDataSource> =
  s.object<V2DomainsDataSourcesRequestUpdateDataSource>(
    {
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      enableSetting: s.optional(s.lazy(() => enableSettingVariantIszwqbSchema)),
      publishOnImport: s.optional(s.boolean()),
      assetFormsInput: s.optional(s.array(s.lazy(() => formInputSchema))),
      schedule: s.optional(s.lazy(() => scheduleConfigurationSchema)),
      configuration: s.optional(s.lazy(() => dataSourceConfigurationInputSchema)),
      recommendation: s.optional(s.lazy(() => recommendationConfigurationSchema)),
      retainPermissionsOnRevokeFailure: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
