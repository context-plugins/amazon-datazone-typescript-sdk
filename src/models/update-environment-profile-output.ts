import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { customParameterSchema, type CustomParameter } from "./custom-parameter.js";

export type UpdateEnvironmentProfileOutput = {
  /** The identifier of the environment profile that is to be udpated. */
  id: string;
  /**
   * The identifier of the Amazon DataZone domain in which the environment profile is to be updated.
   */
  domainId: string;
  /** The Amazon Web Services account in which a specified environment profile is to be udpated. */
  awsAccountId?: string;
  /** The Amazon Web Services Region in which a specified environment profile is to be updated. */
  awsAccountRegion?: string;
  /** The Amazon DataZone user who created the environment profile. */
  createdBy: string;
  /** The timestamp of when the environment profile was created. */
  createdAt?: string;
  /** The timestamp of when the environment profile was updated. */
  updatedAt?: string;
  /** The name to be updated as part of the UpdateEnvironmentProfile action. */
  name: string;
  /** The description to be updated as part of the UpdateEnvironmentProfile action. */
  description?: string;
  /** The identifier of the blueprint of the environment profile that is to be updated. */
  environmentBlueprintId: string;
  /** The identifier of the project of the environment profile that is to be updated. */
  projectId?: string;
  /** The user parameters to be updated as part of the UpdateEnvironmentProfile action. */
  userParameters?: CustomParameter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateEnvironmentProfileOutputSchema: Schema<UpdateEnvironmentProfileOutput> =
  s.object<UpdateEnvironmentProfileOutput>(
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
