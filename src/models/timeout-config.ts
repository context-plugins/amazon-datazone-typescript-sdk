import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TimeoutConfig = {
  /**
   * The timeout for the notebook run, in minutes. The minimum value is 60 minutes (1 hour), the
   * maximum value is 1440 minutes (24 hours), and the default value is 720 minutes (12 hours).
   */
  runTimeoutInMinutes?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const timeoutConfigSchema: Schema<TimeoutConfig> = s.object<TimeoutConfig>(
  {
    runTimeoutInMinutes: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
