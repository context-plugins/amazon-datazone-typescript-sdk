import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAmazonDataZoneNotebooksApiSchema,
  type StatusAmazonDataZoneNotebooksApi,
} from "./status-amazon-data-zone-notebooks-api.js";
import {
  typeAmazonDataZoneNotebooksApiSchema,
  type TypeAmazonDataZoneNotebooksApi,
} from "./type-amazon-data-zone-notebooks-api.js";

export type NotebookSummary = {
  /** The identifier of the notebook. */
  id: string;
  /** The name of the notebook. */
  name: string;
  /** The identifier of the project that owns the notebook. */
  owningProjectId: string;
  /** The identifier of the Amazon SageMaker Unified Studio domain. */
  domainId: string;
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
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const notebookSummarySchema: Schema<NotebookSummary> = s.object<NotebookSummary>(
  {
    id: s.string(),
    name: s.string(),
    owningProjectId: s.string(),
    domainId: s.string(),
    status: statusAmazonDataZoneNotebooksApiSchema,
    type: s.optional(s.lazy(() => typeAmazonDataZoneNotebooksApiSchema)),
    description: s.optional(s.string()),
    createdAt: s.optional(s.dateTime()),
    createdBy: s.optional(s.string()),
    updatedAt: s.optional(s.dateTime()),
    updatedBy: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
