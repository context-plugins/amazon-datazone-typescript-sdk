import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const NotifyOn = {
  Succeeded: "SUCCEEDED",
  Failed: "FAILED",
  Stopped: "STOPPED",
  Queued: "QUEUED",
  Starting: "STARTING",
  Running: "RUNNING",
  Stopping: "STOPPING",
} as const;
export type NotifyOn = (typeof NotifyOn)[keyof typeof NotifyOn] | (string & {});

export const notifyOnSchema: EnumSchema<NotifyOn> = s.enumOf<NotifyOn>(NotifyOn);
