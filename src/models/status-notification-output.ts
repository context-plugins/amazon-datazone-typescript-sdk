import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status included in the notification. */
export const StatusNotificationOutput = {
  Active: "ACTIVE",
  Inactive: "INACTIVE",
} as const;
export type StatusNotificationOutput =
  | (typeof StatusNotificationOutput)[keyof typeof StatusNotificationOutput]
  | (string & {});

export const statusNotificationOutputSchema: EnumSchema<StatusNotificationOutput> =
  s.enumOf<StatusNotificationOutput>(StatusNotificationOutput);
