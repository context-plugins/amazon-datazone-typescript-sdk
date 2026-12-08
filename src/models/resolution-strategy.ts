import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The mechanism used to resolve the account selection from the account pool. */
export const ResolutionStrategy = {
  Manual: "MANUAL",
} as const;
export type ResolutionStrategy = (typeof ResolutionStrategy)[keyof typeof ResolutionStrategy] | (string & {});

export const resolutionStrategySchema: EnumSchema<ResolutionStrategy> =
  s.enumOf<ResolutionStrategy>(ResolutionStrategy);
