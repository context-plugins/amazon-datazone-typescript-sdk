import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { environmentConfigSchema, type EnvironmentConfig } from "./environment-config.js";
import { gitMetadataSchema, type GitMetadata } from "./git-metadata.js";
import { notebookErrorSchema, type NotebookError } from "./notebook-error.js";
import {
  statusAmazonDataZoneNotebooksApiSchema,
  type StatusAmazonDataZoneNotebooksApi,
} from "./status-amazon-data-zone-notebooks-api.js";
import {
  typeAmazonDataZoneNotebooksApiSchema,
  type TypeAmazonDataZoneNotebooksApi,
} from "./type-amazon-data-zone-notebooks-api.js";

export type CreateNotebookOutput = {
  /** The identifier of the notebook. */
  id: string;
  /** The name of the notebook. */
  name: string;
  /** The identifier of the project that owns the notebook. */
  owningProjectId: string;
  /** The identifier of the Amazon SageMaker Unified Studio domain. */
  domainId: string;
  /** The ordered list of cells in the notebook. */
  cellOrder: Record<string, unknown>[];
  /** The status of the notebook. */
  status: StatusAmazonDataZoneNotebooksApi;
  /** The type of the notebook. */
  type?: TypeAmazonDataZoneNotebooksApi;
  /** The description of the notebook. */
  description?: string;
  /** The timestamp of when the notebook was created. */
  createdAt?: Date;
  /** The identifier of the user who created the notebook. */
  createdBy?: string;
  /** The timestamp of when the notebook was last updated. */
  updatedAt?: Date;
  /** The identifier of the user who last updated the notebook. */
  updatedBy?: string;
  /** The identifier of the user who locked the notebook. */
  lockedBy?: string;
  /** The timestamp of when the notebook was locked. */
  lockedAt?: string;
  /** The timestamp of when the notebook lock expires. */
  lockExpiresAt?: string;
  /** The identifier of the compute associated with the notebook. */
  computeId?: string;
  /** The metadata of the notebook. */
  metadata?: Record<string, string>;
  /** The sensitive parameters of the notebook. */
  parameters?: Record<string, string>;
  environmentConfiguration?: EnvironmentConfig;
  error?: NotebookError;
  gitMetadata?: GitMetadata;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createNotebookOutputSchema: Schema<CreateNotebookOutput> = s.object<CreateNotebookOutput>(
  {
    id: s.string(),
    name: s.string(),
    owningProjectId: s.string(),
    domainId: s.string(),
    cellOrder: s.array(s.record(s.string(), s.unknown())),
    status: statusAmazonDataZoneNotebooksApiSchema,
    type: s.optional(s.lazy(() => typeAmazonDataZoneNotebooksApiSchema)),
    description: s.optional(s.string()),
    createdAt: s.optional(s.dateTime()),
    createdBy: s.optional(s.string()),
    updatedAt: s.optional(s.dateTime()),
    updatedBy: s.optional(s.string()),
    lockedBy: s.optional(s.string()),
    lockedAt: s.optional(s.string()),
    lockExpiresAt: s.optional(s.string()),
    computeId: s.optional(s.string()),
    metadata: s.optional(s.record(s.string(), s.string())),
    parameters: s.optional(s.record(s.string(), s.string())),
    environmentConfiguration: s.optional(s.lazy(() => environmentConfigSchema)),
    error: s.optional(s.lazy(() => notebookErrorSchema)),
    gitMetadata: s.optional(s.lazy(() => gitMetadataSchema)),
  },
  { additionalProperties: s.json() },
);
