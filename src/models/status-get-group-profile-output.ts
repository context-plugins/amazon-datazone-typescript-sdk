import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The identifier of the group profile. */
export const StatusGetGroupProfileOutput = {
  Assigned: "ASSIGNED",
  NotAssigned: "NOT_ASSIGNED",
} as const;
export type StatusGetGroupProfileOutput =
  | (typeof StatusGetGroupProfileOutput)[keyof typeof StatusGetGroupProfileOutput]
  | (string & {});

export const statusGetGroupProfileOutputSchema: EnumSchema<StatusGetGroupProfileOutput> =
  s.enumOf<StatusGetGroupProfileOutput>(StatusGetGroupProfileOutput);
