import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the listing. */
export const StatusGetListingOutput = {
  Creating: "CREATING",
  Active: "ACTIVE",
  Inactive: "INACTIVE",
} as const;
export type StatusGetListingOutput =
  | (typeof StatusGetListingOutput)[keyof typeof StatusGetListingOutput]
  | (string & {});

export const statusGetListingOutputSchema: EnumSchema<StatusGetListingOutput> =
  s.enumOf<StatusGetListingOutput>(StatusGetListingOutput);
