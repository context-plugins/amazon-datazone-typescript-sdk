import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type NotificationResource = {
  /** The type of the resource mentioned in a notification. @default "PROJECT" */
  type?: "PROJECT";
  /** The ID of the resource mentioned in a notification. */
  id: string;
  /** The name of the resource mentioned in a notification. */
  name?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const notificationResourceSchema: Schema<NotificationResource> = s.object<NotificationResource>(
  {
    type: s.defaulted(s.literal("PROJECT"), "PROJECT"),
    id: s.string(),
    name: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
