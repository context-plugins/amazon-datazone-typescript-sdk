import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  assetFilterConfigurationSchema,
  type AssetFilterConfiguration,
} from "./asset-filter-configuration.js";
import {
  statusAmazonDataZoneFiltersApiSchema,
  type StatusAmazonDataZoneFiltersApi,
} from "./status-amazon-data-zone-filters-api.js";

export type UpdateAssetFilterOutput = {
  /** The ID of the asset filter. */
  id: string;
  /** The ID of the domain where the asset filter was created. */
  domainId: string;
  /** The ID of the data asset. */
  assetId: string;
  /** The name of the asset filter. */
  name: string;
  /** The description of the asset filter. */
  description?: string;
  /** The status of the asset filter. */
  status?: StatusAmazonDataZoneFiltersApi;
  /** Exactly one member is set. */
  configuration: AssetFilterConfiguration;
  /** The timestamp at which the asset filter was created. */
  createdAt?: Date;
  /** The error message that is displayed if the action is not completed successfully. */
  errorMessage?: string;
  /** The column names of the asset filter. */
  effectiveColumnNames?: string[];
  /** The row filter of the asset filter. */
  effectiveRowFilter?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateAssetFilterOutputSchema: Schema<UpdateAssetFilterOutput> =
  s.object<UpdateAssetFilterOutput>(
    {
      id: s.string(),
      domainId: s.string(),
      assetId: s.string(),
      name: s.string(),
      description: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusAmazonDataZoneFiltersApiSchema)),
      configuration: assetFilterConfigurationSchema,
      createdAt: s.optional(s.dateTime()),
      errorMessage: s.optional(s.string()),
      effectiveColumnNames: s.optional(s.array(s.string())),
      effectiveRowFilter: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
