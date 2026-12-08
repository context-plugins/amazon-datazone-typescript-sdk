import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusNotificationOutputSchema,
  type StatusNotificationOutput,
} from "./status-notification-output.js";
import { topicSchema, type Topic } from "./topic.js";
import { typeNotificationOutputSchema, type TypeNotificationOutput } from "./type-notification-output.js";

export type NotificationOutput = {
  /** The identifier of the notification. */
  identifier: string;
  /** The identifier of a Amazon DataZone domain in which the notification exists. */
  domainIdentifier: string;
  /** The type of the notification. */
  type: TypeNotificationOutput;
  topic: Topic;
  /** The title of the notification. */
  title: string;
  /** The message included in the notification. */
  message: string;
  /** The status included in the notification. */
  status?: StatusNotificationOutput;
  /** The action link included in the notification. */
  actionLink: string;
  /** The timestamp of when a notification was created. */
  creationTimestamp: string;
  /** The timestamp of when the notification was last updated. */
  lastUpdatedTimestamp: string;
  /** The metadata included in the notification. */
  metadata?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const notificationOutputSchema: Schema<NotificationOutput> = s.object<NotificationOutput>(
  {
    identifier: s.string(),
    domainIdentifier: s.string(),
    type: typeNotificationOutputSchema,
    topic: topicSchema,
    title: s.string(),
    message: s.string(),
    status: s.optional(s.lazy(() => statusNotificationOutputSchema)),
    actionLink: s.string(),
    creationTimestamp: s.string(),
    lastUpdatedTimestamp: s.string(),
    metadata: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);
