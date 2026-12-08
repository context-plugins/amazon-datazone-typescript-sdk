import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of the notebook to import. If not specified, defaults to DATA. */
export const TypeV2DomainsNotebookImportsRequest = {
  Data: "DATA",
  Sql: "SQL",
} as const;
export type TypeV2DomainsNotebookImportsRequest =
  | (typeof TypeV2DomainsNotebookImportsRequest)[keyof typeof TypeV2DomainsNotebookImportsRequest]
  | (string & {});

export const typeV2DomainsNotebookImportsRequestSchema: EnumSchema<TypeV2DomainsNotebookImportsRequest> =
  s.enumOf<TypeV2DomainsNotebookImportsRequest>(TypeV2DomainsNotebookImportsRequest);
