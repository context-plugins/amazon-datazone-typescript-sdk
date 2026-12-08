import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { environmentParameterSchema, type EnvironmentParameter } from "./environment-parameter.js";

export type V2DomainsEnvironmentProfilesRequestUpdateEnvironmentProfile = {
  /** The name to be updated as part of the UpdateEnvironmentProfile action. */
  name?: string;
  /** The description to be updated as part of the UpdateEnvironmentProfile action. */
  description?: string;
  /** The user parameters to be updated as part of the UpdateEnvironmentProfile action. */
  userParameters?: EnvironmentParameter[];
  /** The Amazon Web Services account in which a specified environment profile is to be udpated. */
  awsAccountId?: string;
  /** The Amazon Web Services Region in which a specified environment profile is to be updated. */
  awsAccountRegion?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2DomainsEnvironmentProfilesRequestUpdateEnvironmentProfileSchema: Schema<V2DomainsEnvironmentProfilesRequestUpdateEnvironmentProfile> =
  s.object<V2DomainsEnvironmentProfilesRequestUpdateEnvironmentProfile>(
    {
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      userParameters: s.optional(s.array(s.lazy(() => environmentParameterSchema))),
      awsAccountId: s.optional(s.string()),
      awsAccountRegion: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
