import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { environmentParameterSchema, type EnvironmentParameter } from "./environment-parameter.js";

export type V2DomainsEnvironmentProfilesRequest = {
  /** The name of this Amazon DataZone environment profile. */
  name: string;
  /** The description of this Amazon DataZone environment profile. */
  description?: string;
  /** The ID of the blueprint with which this environment profile is created. */
  environmentBlueprintIdentifier: string;
  /** The identifier of the project in which to create the environment profile. */
  projectIdentifier: string;
  /** The user parameters of this Amazon DataZone environment profile. */
  userParameters?: EnvironmentParameter[];
  /** The Amazon Web Services account in which the Amazon DataZone environment is created. */
  awsAccountId?: string;
  /** The Amazon Web Services region in which this environment profile is created. */
  awsAccountRegion?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2DomainsEnvironmentProfilesRequestSchema: Schema<V2DomainsEnvironmentProfilesRequest> =
  s.object<V2DomainsEnvironmentProfilesRequest>(
    {
      name: s.string(),
      description: s.optional(s.string()),
      environmentBlueprintIdentifier: s.string(),
      projectIdentifier: s.string(),
      userParameters: s.optional(s.array(s.lazy(() => environmentParameterSchema))),
      awsAccountId: s.optional(s.string()),
      awsAccountRegion: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
