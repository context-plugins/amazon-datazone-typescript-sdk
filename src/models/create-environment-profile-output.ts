import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { customParameterSchema, type CustomParameter } from "./custom-parameter.js";

export type CreateEnvironmentProfileOutput = {
  /** The ID of this Amazon DataZone environment profile. */
  id: string;
  /** The ID of the Amazon DataZone domain in which this environment profile is created. */
  domainId: string;
  /**
   * The Amazon Web Services account ID in which this Amazon DataZone environment profile is
   * created.
   */
  awsAccountId?: string;
  /**
   * The Amazon Web Services region in which this Amazon DataZone environment profile is created.
   */
  awsAccountRegion?: string;
  /** The Amazon DataZone user who created this environment profile. */
  createdBy: string;
  /** The timestamp of when this environment profile was created. */
  createdAt?: string;
  /** The timestamp of when this environment profile was updated. */
  updatedAt?: string;
  /** The name of this Amazon DataZone environment profile. */
  name: string;
  /** The description of this Amazon DataZone environment profile. */
  description?: string;
  /** The ID of the blueprint with which this environment profile is created. */
  environmentBlueprintId: string;
  /** The ID of the Amazon DataZone project in which this environment profile is created. */
  projectId?: string;
  /** The user parameters of this Amazon DataZone environment profile. */
  userParameters?: CustomParameter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createEnvironmentProfileOutputSchema: Schema<CreateEnvironmentProfileOutput> =
  s.object<CreateEnvironmentProfileOutput>(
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
