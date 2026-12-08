import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The updated type of the notebook. */
export const TypeV2DomainsNotebooksRequest = {
  Data: "DATA",
  Sql: "SQL",
} as const;
export type TypeV2DomainsNotebooksRequest =
  | (typeof TypeV2DomainsNotebooksRequest)[keyof typeof TypeV2DomainsNotebooksRequest]
  | (string & {});

export const typeV2DomainsNotebooksRequestSchema: EnumSchema<TypeV2DomainsNotebooksRequest> =
  s.enumOf<TypeV2DomainsNotebooksRequest>(TypeV2DomainsNotebooksRequest);
