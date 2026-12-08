import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EnvironmentProfileSummary = {
  /** The identifier of the environment profile. */
  id: string;
  /** The identifier of the Amazon DataZone domain in which the environment profile exists. */
  domainId: string;
  /** The identifier of an Amazon Web Services account in which an environment profile exists. */
  awsAccountId?: string;
  /** The Amazon Web Services Region in which an environment profile exists. */
  awsAccountRegion?: string;
  /** The Amazon DataZone user who created the environment profile. */
  createdBy: string;
  /** The timestamp of when an environment profile was created. */
  createdAt?: string;
  /** The timestamp of when the environment profile was updated. */
  updatedAt?: string;
  /** The name of the environment profile. */
  name: string;
  /** The description of the environment profile. */
  description?: string;
  /** The identifier of a blueprint with which an environment profile is created. */
  environmentBlueprintId: string;
  /** The identifier of a project in which an environment profile exists. */
  projectId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const environmentProfileSummarySchema: Schema<EnvironmentProfileSummary> =
  s.object<EnvironmentProfileSummary>(
    {
      id: s.string(),
      domainId: s.string(),
      awsAccountId: s.optional(s.string()),
      awsAccountRegion: s.optional(s.string()),
      createdBy: s.string(),
      createdAt: s.optional(s.string()),
      updatedAt: s.optional(s.string()),
      name: s.string(),
      description: s.optional(s.string()),
      environmentBlueprintId: s.string(),
      projectId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
