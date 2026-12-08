import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { notifyOnSchema, type NotifyOn } from "./notify-on.js";

export type NotificationConfig = {
  /**
   * The notebook run states that trigger notifications. You can specify up to 7 states, and the
   * ordering of the states is not significant.
   */
  notifyOn: NotifyOn[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const notificationConfigSchema: Schema<NotificationConfig> = s.object<NotificationConfig>(
  {
    notifyOn: s.array(s.lazy(() => notifyOnSchema)),
  },
  { additionalProperties: s.json() },
);
