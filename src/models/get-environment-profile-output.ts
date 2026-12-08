import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { customParameterSchema, type CustomParameter } from "./custom-parameter.js";

export type GetEnvironmentProfileOutput = {
  /** The ID of the environment profile. */
  id: string;
  /** The ID of the Amazon DataZone domain in which this environment profile exists. */
  domainId: string;
  /** The ID of the Amazon Web Services account where this environment profile exists. */
  awsAccountId?: string;
  /** The Amazon Web Services region where this environment profile exists. */
  awsAccountRegion?: string;
  /** The Amazon DataZone user who created this environment profile. */
  createdBy: string;
  /** The timestamp of when this environment profile was created. */
  createdAt?: string;
  /** The timestamp of when this environment profile was upated. */
  updatedAt?: string;
  /** The name of the environment profile. */
  name: string;
  /** The description of the environment profile. */
  description?: string;
  /** The ID of the blueprint with which this environment profile is created. */
  environmentBlueprintId: string;
  /** The ID of the Amazon DataZone project in which this environment profile is created. */
  projectId?: string;
  /** The user parameters of the environment profile. */
  userParameters?: CustomParameter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getEnvironmentProfileOutputSchema: Schema<GetEnvironmentProfileOutput> =
  s.object<GetEnvironmentProfileOutput>(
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
      userParameters: s.optional(s.array(s.lazy(() => customParameterSchema))),
    },
    { additionalProperties: s.json() },
  );
