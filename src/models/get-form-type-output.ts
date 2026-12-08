import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { importSchema, type Import } from "./import.js";
import { modelSchema, type Model } from "./model.js";
import {
  statusAmazonDataZoneFormTypesApiSchema,
  type StatusAmazonDataZoneFormTypesApi,
} from "./status-amazon-data-zone-form-types-api.js";

export type GetFormTypeOutput = {
  /** The ID of the Amazon DataZone domain in which this metadata form type exists. */
  domainId: string;
  /** The name of the metadata form type. */
  name: string;
  /** The revision of the metadata form type. */
  revision: string;
  /** Exactly one member is set. */
  model: Model;
  /** The ID of the project that owns this metadata form type. */
  owningProjectId?: string;
  /**
   * The ID of the Amazon DataZone domain in which the metadata form type was originally created.
   */
  originDomainId?: string;
  /** The ID of the project in which this metadata form type was originally created. */
  originProjectId?: string;
  /** The status of the metadata form type. */
  status?: StatusAmazonDataZoneFormTypesApi;
  /** The timestamp of when this metadata form type was created. */
  createdAt?: Date;
  /** The Amazon DataZone user who created this metadata form type. */
  createdBy?: string;
  /** The description of the metadata form type. */
  description?: string;
  /** The imports of the metadata form type. */
  imports?: Import[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getFormTypeOutputSchema: Schema<GetFormTypeOutput> = s.object<GetFormTypeOutput>(
  {
    domainId: s.string(),
    name: s.string(),
    revision: s.string(),
    model: modelSchema,
    owningProjectId: s.optional(s.string()),
    originDomainId: s.optional(s.string()),
    originProjectId: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusAmazonDataZoneFormTypesApiSchema)),
    createdAt: s.optional(s.dateTime()),
    createdBy: s.optional(s.string()),
    description: s.optional(s.string()),
    imports: s.optional(s.array(s.lazy(() => importSchema))),
  },
  { additionalProperties: s.json() },
);
