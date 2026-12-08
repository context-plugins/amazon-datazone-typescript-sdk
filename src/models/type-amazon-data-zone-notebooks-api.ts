import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of the notebook. */
export const TypeAmazonDataZoneNotebooksApi = {
  Data: "DATA",
  Sql: "SQL",
} as const;
export type TypeAmazonDataZoneNotebooksApi =
  | (typeof TypeAmazonDataZoneNotebooksApi)[keyof typeof TypeAmazonDataZoneNotebooksApi]
  | (string & {});

export const typeAmazonDataZoneNotebooksApiSchema: EnumSchema<TypeAmazonDataZoneNotebooksApi> =
  s.enumOf<TypeAmazonDataZoneNotebooksApi>(TypeAmazonDataZoneNotebooksApi);
