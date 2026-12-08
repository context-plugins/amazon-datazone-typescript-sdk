import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusEnvironmentSummarySchema,
  type StatusEnvironmentSummary,
} from "./status-environment-summary.js";

export type EnvironmentSummary = {
  /** The identifier of the project in which the environment exists. */
  projectId: string;
  /** The identifier of the environment. */
  id?: string;
  /** The identifier of the Amazon DataZone domain in which the environment exists. */
  domainId: string;
  /** The Amazon DataZone user who created the environment. */
  createdBy: string;
  /** The timestamp of when the environment was created. */
  createdAt?: string;
  /** The timestamp of when the environment was updated. */
  updatedAt?: string;
  /** The name of the environment. */
  name: string;
  /** The description of the environment. */
  description?: string;
  /** The identifier of the environment profile with which the environment was created. */
  environmentProfileId?: string;
  /** The identifier of the Amazon Web Services account in which an environment exists. */
  awsAccountId?: string;
  /** The Amazon Web Services Region in which an environment exists. */
  awsAccountRegion?: string;
  /** The provider of the environment. */
  provider: string;
  /** The status of the environment. */
  status?: StatusEnvironmentSummary;
  /** The configuration ID with which the environment is created. */
  environmentConfigurationId?: string;
  /** The configuration name with which the environment is created. */
  environmentConfigurationName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const environmentSummarySchema: Schema<EnvironmentSummary> = s.object<EnvironmentSummary>(
  {
    projectId: s.string(),
    id: s.optional(s.string()),
    domainId: s.string(),
    createdBy: s.string(),
    createdAt: s.optional(s.string()),
    updatedAt: s.optional(s.string()),
    name: s.string(),
    description: s.optional(s.string()),
    environmentProfileId: s.optional(s.string()),
    awsAccountId: s.optional(s.string()),
    awsAccountRegion: s.optional(s.string()),
    provider: s.string(),
    status: s.optional(s.lazy(() => statusEnvironmentSummarySchema)),
    environmentConfigurationId: s.optional(s.string()),
    environmentConfigurationName: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
