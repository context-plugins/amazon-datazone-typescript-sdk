import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const TypeListNotifications = {
  Task: "TASK",
  Event: "EVENT",
} as const;
export type TypeListNotifications =
  | (typeof TypeListNotifications)[keyof typeof TypeListNotifications]
  | (string & {});

export const typeListNotificationsSchema: EnumSchema<TypeListNotifications> =
  s.enumOf<TypeListNotifications>(TypeListNotifications);
