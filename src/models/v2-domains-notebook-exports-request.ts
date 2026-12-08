import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  fileFormatV2DomainsNotebookExportsRequestSchema,
  type FileFormatV2DomainsNotebookExportsRequest,
} from "./file-format-v2-domains-notebook-exports-request.js";

export type V2DomainsNotebookExportsRequest = {
  /** The identifier of the notebook to export. */
  notebookIdentifier: string;
  /** The identifier of the project that owns the notebook. */
  owningProjectIdentifier: string;
  /** The file format for the notebook export. Valid values are PDF and IPYNB. */
  fileFormat: FileFormatV2DomainsNotebookExportsRequest;
  /**
   * A unique, case-sensitive identifier to ensure idempotency of the request. This field is
   * automatically populated if not provided.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2DomainsNotebookExportsRequestSchema: Schema<V2DomainsNotebookExportsRequest> =
  s.object<V2DomainsNotebookExportsRequest>(
    {
      notebookIdentifier: s.string(),
      owningProjectIdentifier: s.string(),
      fileFormat: fileFormatV2DomainsNotebookExportsRequestSchema,
      clientToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
