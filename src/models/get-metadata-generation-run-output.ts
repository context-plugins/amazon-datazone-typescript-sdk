import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  metadataGenerationRunTargetSchema,
  type MetadataGenerationRunTarget,
} from "./metadata-generation-run-target.js";
import {
  metadataGenerationRunTypeStatSchema,
  type MetadataGenerationRunTypeStat,
} from "./metadata-generation-run-type-stat.js";
import {
  statusAmazonDataZoneMetadataGenerationRunsApiSchema,
  type StatusAmazonDataZoneMetadataGenerationRunsApi,
} from "./status-amazon-data-zone-metadata-generation-runs-api.js";
import {
  typeAmazonDataZoneMetadataGenerationRunsApiSchema,
  type TypeAmazonDataZoneMetadataGenerationRunsApi,
} from "./type-amazon-data-zone-metadata-generation-runs-api.js";
import { typeVariantVipskwSchema, type TypeVariantVipskw } from "./type-variant-vipskw.js";

export type GetMetadataGenerationRunOutput = {
  /** The ID of the Amazon DataZone domain the metadata generation run of which you want to get. */
  domainId: string;
  /** The ID of the metadata generation run. */
  id: string;
  target?: MetadataGenerationRunTarget;
  /** The status of the metadata generation run. */
  status?: StatusAmazonDataZoneMetadataGenerationRunsApi;
  /** The type of metadata generation run. */
  type?: TypeAmazonDataZoneMetadataGenerationRunsApi;
  /** The types of the metadata generation run. */
  types?: TypeVariantVipskw[];
  /** The timestamp of when the metadata generation run was start. */
  createdAt?: Date;
  /** The Amazon DataZone user who started the metadata generation run. */
  createdBy?: string;
  /** The ID of the project that owns the assets for which you're running metadata generation. */
  owningProjectId: string;
  /** The type stats included in the metadata generation run output details. */
  typeStats?: MetadataGenerationRunTypeStat[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getMetadataGenerationRunOutputSchema: Schema<GetMetadataGenerationRunOutput> =
  s.object<GetMetadataGenerationRunOutput>(
    {
      domainId: s.string(),
      id: s.string(),
      target: s.optional(s.lazy(() => metadataGenerationRunTargetSchema)),
      status: s.optional(s.lazy(() => statusAmazonDataZoneMetadataGenerationRunsApiSchema)),
      type: s.optional(s.lazy(() => typeAmazonDataZoneMetadataGenerationRunsApiSchema)),
      types: s.optional(s.array(s.lazy(() => typeVariantVipskwSchema))),
      createdAt: s.optional(s.dateTime()),
      createdBy: s.optional(s.string()),
      owningProjectId: s.string(),
      typeStats: s.optional(s.array(s.lazy(() => metadataGenerationRunTypeStatSchema))),
    },
    { additionalProperties: s.json() },
  );
