import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const SortByAmazonDataZoneNotebooksApi = {
  CreatedAt: "CREATED_AT",
  UpdatedAt: "UPDATED_AT",
} as const;
export type SortByAmazonDataZoneNotebooksApi =
  | (typeof SortByAmazonDataZoneNotebooksApi)[keyof typeof SortByAmazonDataZoneNotebooksApi]
  | (string & {});

export const sortByAmazonDataZoneNotebooksApiSchema: EnumSchema<SortByAmazonDataZoneNotebooksApi> =
  s.enumOf<SortByAmazonDataZoneNotebooksApi>(SortByAmazonDataZoneNotebooksApi);
