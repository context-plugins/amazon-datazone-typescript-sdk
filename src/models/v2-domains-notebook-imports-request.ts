import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sourceLocationSchema, type SourceLocation } from "./source-location.js";
import {
  typeV2DomainsNotebookImportsRequestSchema,
  type TypeV2DomainsNotebookImportsRequest,
} from "./type-v2-domains-notebook-imports-request.js";

export type V2DomainsNotebookImportsRequest = {
  /** The identifier of the project that will own the imported notebook. */
  owningProjectIdentifier: string;
  /** Exactly one member is set. */
  sourceLocation: SourceLocation;
  /** The name of the imported notebook. The name must be between 1 and 256 characters. */
  name: string;
  /** The description of the imported notebook. */
  description?: string;
  /** The type of the notebook to import. If not specified, defaults to DATA. */
  type?: TypeV2DomainsNotebookImportsRequest;
  /**
   * A unique, case-sensitive identifier to ensure idempotency of the request. This field is
   * automatically populated if not provided.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2DomainsNotebookImportsRequestSchema: Schema<V2DomainsNotebookImportsRequest> =
  s.object<V2DomainsNotebookImportsRequest>(
    {
      owningProjectIdentifier: s.string(),
      sourceLocation: sourceLocationSchema,
      name: s.string(),
      description: s.optional(s.string()),
      type: s.optional(s.lazy(() => typeV2DomainsNotebookImportsRequestSchema)),
      clientToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
