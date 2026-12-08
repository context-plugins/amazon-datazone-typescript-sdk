import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { notificationResourceSchema, type NotificationResource } from "./notification-resource.js";
import { roleSchema, type Role } from "./role.js";

export type Topic = {
  /** The subject of the resource mentioned in a notification. */
  subject: string;
  resource: NotificationResource;
  /** The role of the resource mentioned in a notification. */
  role: Role;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const topicSchema: Schema<Topic> = s.object<Topic>(
  {
    subject: s.string(),
    resource: notificationResourceSchema,
    role: roleSchema,
  },
  { additionalProperties: s.json() },
);
