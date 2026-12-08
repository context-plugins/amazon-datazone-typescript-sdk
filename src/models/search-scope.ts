import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The scope of the search. */
export const SearchScope = {
  Asset: "ASSET",
  Glossary: "GLOSSARY",
  GlossaryTerm: "GLOSSARY_TERM",
  DataProduct: "DATA_PRODUCT",
} as const;
export type SearchScope = (typeof SearchScope)[keyof typeof SearchScope] | (string & {});

export const searchScopeSchema: EnumSchema<SearchScope> = s.enumOf<SearchScope>(SearchScope);
