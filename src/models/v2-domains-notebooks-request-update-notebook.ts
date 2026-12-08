import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { environmentConfigSchema, type EnvironmentConfig } from "./environment-config.js";
import {
  statusV2DomainsNotebooksRequestSchema,
  type StatusV2DomainsNotebooksRequest,
} from "./status-v2-domains-notebooks-request.js";
import {
  typeV2DomainsNotebooksRequestSchema,
  type TypeV2DomainsNotebooksRequest,
} from "./type-v2-domains-notebooks-request.js";

export type V2DomainsNotebooksRequestUpdateNotebook = {
  /** The updated description of the notebook. */
  description?: string;
  /** The updated status of the notebook. */
  status?: StatusV2DomainsNotebooksRequest;
  /** The updated name of the notebook. */
  name?: string;
  /** The updated ordered list of cells in the notebook. */
  cellOrder?: Record<string, unknown>[];
  /** The updated type of the notebook. */
  type?: TypeV2DomainsNotebooksRequest;
  /** The updated metadata for the notebook, specified as key-value pairs. */
  metadata?: Record<string, string>;
  /** The updated sensitive parameters for the notebook, specified as key-value pairs. */
  parameters?: Record<string, string>;
  environmentConfiguration?: EnvironmentConfig;
  /**
   * A unique, case-sensitive identifier to ensure idempotency of the request. This field is
   * automatically populated if not provided.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2DomainsNotebooksRequestUpdateNotebookSchema: Schema<V2DomainsNotebooksRequestUpdateNotebook> =
  s.object<V2DomainsNotebooksRequestUpdateNotebook>(
    {
      description: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusV2DomainsNotebooksRequestSchema)),
      name: s.optional(s.string()),
      cellOrder: s.optional(s.array(s.record(s.string(), s.unknown()))),
      type: s.optional(s.lazy(() => typeV2DomainsNotebooksRequestSchema)),
      metadata: s.optional(s.record(s.string(), s.string())),
      parameters: s.optional(s.record(s.string(), s.string())),
      environmentConfiguration: s.optional(s.lazy(() => environmentConfigSchema)),
      clientToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
