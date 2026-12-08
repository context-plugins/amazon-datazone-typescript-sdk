import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of the notification. */
export const TypeNotificationOutput = {
  Task: "TASK",
  Event: "EVENT",
} as const;
export type TypeNotificationOutput =
  | (typeof TypeNotificationOutput)[keyof typeof TypeNotificationOutput]
  | (string & {});

export const typeNotificationOutputSchema: EnumSchema<TypeNotificationOutput> =
  s.enumOf<TypeNotificationOutput>(TypeNotificationOutput);
