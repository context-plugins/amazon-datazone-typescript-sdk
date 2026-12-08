import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies the scope of the search for types. */
export const SearchScopeV2DomainsTypesSearchRequest = {
  AssetType: "ASSET_TYPE",
  FormType: "FORM_TYPE",
  LineageNodeType: "LINEAGE_NODE_TYPE",
} as const;
export type SearchScopeV2DomainsTypesSearchRequest =
  | (typeof SearchScopeV2DomainsTypesSearchRequest)[keyof typeof SearchScopeV2DomainsTypesSearchRequest]
  | (string & {});

export const searchScopeV2DomainsTypesSearchRequestSchema: EnumSchema<SearchScopeV2DomainsTypesSearchRequest> =
  s.enumOf<SearchScopeV2DomainsTypesSearchRequest>(SearchScopeV2DomainsTypesSearchRequest);
