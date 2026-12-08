import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dataSourceConfigurationInputSchema,
  type DataSourceConfigurationInput,
} from "./data-source-configuration-input.js";
import { enableSettingSchema, type EnableSetting } from "./enable-setting.js";
import { formInputSchema, type FormInput } from "./form-input.js";
import {
  recommendationConfigurationSchema,
  type RecommendationConfiguration,
} from "./recommendation-configuration.js";
import { scheduleConfigurationSchema, type ScheduleConfiguration } from "./schedule-configuration.js";

export type V2DomainsDataSourcesRequest = {
  /** The name of the data source. */
  name: string;
  /** The description of the data source. */
  description?: string;
  /** The identifier of the Amazon DataZone project in which you want to add this data source. */
  projectIdentifier: string;
  /**
   * The unique identifier of the Amazon DataZone environment to which the data source publishes
   * assets.
   */
  environmentIdentifier?: string;
  /** The ID of the connection. */
  connectionIdentifier?: string;
  /**
   * The type of the data source. In Amazon DataZone, you can use data sources to import technical
   * metadata of assets (data) from the source databases or data warehouses into Amazon DataZone. In
   * the current release of Amazon DataZone, you can create and run data sources for Amazon Web
   * Services Glue and Amazon Redshift.
   */
  type: string;
  /** Exactly one member is set. */
  configuration?: DataSourceConfigurationInput;
  recommendation?: RecommendationConfiguration;
  /** Specifies whether the data source is enabled. */
  enableSetting?: EnableSetting;
  schedule?: ScheduleConfiguration;
  /**
   * Specifies whether the assets that this data source creates in the inventory are to be also
   * automatically published to the catalog.
   */
  publishOnImport?: boolean;
  /** The metadata forms that are to be attached to the assets that this data source works with. */
  assetFormsInput?: FormInput[];
  /**
   * A unique, case-sensitive identifier that is provided to ensure the idempotency of the request.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2DomainsDataSourcesRequestSchema: Schema<V2DomainsDataSourcesRequest> =
  s.object<V2DomainsDataSourcesRequest>(
    {
      name: s.string(),
      description: s.optional(s.string()),
      projectIdentifier: s.string(),
      environmentIdentifier: s.optional(s.string()),
      connectionIdentifier: s.optional(s.string()),
      type: s.string(),
      configuration: s.optional(s.lazy(() => dataSourceConfigurationInputSchema)),
      recommendation: s.optional(s.lazy(() => recommendationConfigurationSchema)),
      enableSetting: s.optional(s.lazy(() => enableSettingSchema)),
      schedule: s.optional(s.lazy(() => scheduleConfigurationSchema)),
      publishOnImport: s.optional(s.boolean()),
      assetFormsInput: s.optional(s.array(s.lazy(() => formInputSchema))),
      clientToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
