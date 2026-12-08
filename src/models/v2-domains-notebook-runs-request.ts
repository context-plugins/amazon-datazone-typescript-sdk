import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { computeConfigSchema, type ComputeConfig } from "./compute-config.js";
import { networkConfigSchema, type NetworkConfig } from "./network-config.js";
import { notificationConfigSchema, type NotificationConfig } from "./notification-config.js";
import { timeoutConfigSchema, type TimeoutConfig } from "./timeout-config.js";
import { triggerSourceSchema, type TriggerSource } from "./trigger-source.js";

export type V2DomainsNotebookRunsRequest = {
  /** The identifier of the project that owns the notebook run. */
  owningProjectIdentifier: string;
  /** The identifier of the notebook to run. */
  notebookIdentifier: string;
  /** The identifier of the schedule associated with the notebook run. */
  scheduleIdentifier?: string;
  computeConfiguration?: ComputeConfig;
  networkConfiguration?: NetworkConfig;
  timeoutConfiguration?: TimeoutConfig;
  notificationConfiguration?: NotificationConfig;
  triggerSource?: TriggerSource;
  /**
   * The metadata for the notebook run, specified as key-value pairs. You can specify up to 50
   * entries, with keys up to 128 characters and values up to 1024 characters.
   */
  metadata?: Record<string, string>;
  /**
   * The sensitive parameters for the notebook run, specified as key-value pairs. You can specify up
   * to 50 entries, with keys up to 128 characters and values up to 1024 characters.
   */
  parameters?: Record<string, string>;
  /**
   * A unique, case-sensitive identifier to ensure idempotency of the request. This field is
   * automatically populated if not provided.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2DomainsNotebookRunsRequestSchema: Schema<V2DomainsNotebookRunsRequest> =
  s.object<V2DomainsNotebookRunsRequest>(
    {
      owningProjectIdentifier: s.string(),
      notebookIdentifier: s.string(),
      scheduleIdentifier: s.optional(s.string()),
      computeConfiguration: s.optional(s.lazy(() => computeConfigSchema)),
      networkConfiguration: s.optional(s.lazy(() => networkConfigSchema)),
      timeoutConfiguration: s.optional(s.lazy(() => timeoutConfigSchema)),
      notificationConfiguration: s.optional(s.lazy(() => notificationConfigSchema)),
      triggerSource: s.optional(s.lazy(() => triggerSourceSchema)),
      metadata: s.optional(s.record(s.string(), s.string())),
      parameters: s.optional(s.record(s.string(), s.string())),
      clientToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
