import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAmazonDataZoneFiltersApiSchema,
  type StatusAmazonDataZoneFiltersApi,
} from "./status-amazon-data-zone-filters-api.js";

export type AssetFilterSummary = {
  /** The ID of the asset filter. */
  id: string;
  /** The ID of the domain where the asset filter lives. */
  domainId: string;
  /** The ID of the data asset. */
  assetId: string;
  /** The name of the asset filter. */
  name: string;
  /** The description of the asset filter. */
  description?: string;
  /** The status of the asset filter. */
  status?: StatusAmazonDataZoneFiltersApi;
  /** The effective column names of the asset filter. */
  effectiveColumnNames?: string[];
  /** The effective row filter of the asset filter. */
  effectiveRowFilter?: string;
  /** The timestamp at which the asset filter was created. */
  createdAt?: Date;
  /** The error message that is displayed if the action does not succeed. */
  errorMessage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assetFilterSummarySchema: Schema<AssetFilterSummary> = s.object<AssetFilterSummary>(
  {
    id: s.string(),
    domainId: s.string(),
    assetId: s.string(),
    name: s.string(),
    description: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusAmazonDataZoneFiltersApiSchema)),
    effectiveColumnNames: s.optional(s.array(s.string())),
    effectiveRowFilter: s.optional(s.string()),
    createdAt: s.optional(s.dateTime()),
    errorMessage: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
