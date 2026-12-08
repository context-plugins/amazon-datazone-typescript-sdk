import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { notificationOutputSchema, type NotificationOutput } from "./notification-output.js";

export type ListNotificationsOutput = {
  /** The results of the ListNotifications action. */
  notifications?: NotificationOutput[];
  /**
   * When the number of notifications is greater than the default value for the MaxResults
   * parameter, or if you explicitly specify a value for MaxResults that is less than the number of
   * notifications, the response includes a pagination token named NextToken. You can specify this
   * NextToken value in a subsequent call to ListNotifications to list the next set of
   * notifications.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listNotificationsOutputSchema: Schema<ListNotificationsOutput> =
  s.object<ListNotificationsOutput>(
    {
      notifications: s.optional(s.array(s.lazy(() => notificationOutputSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
