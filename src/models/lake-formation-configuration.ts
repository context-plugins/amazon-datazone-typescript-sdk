import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LakeFormationConfiguration = {
  /**
   * The role that is used to manage read/write access to the chosen Amazon S3 bucket(s) for Data
   * Lake using Amazon Web Services Lake Formation hybrid access mode.
   */
  locationRegistrationRole?: string;
  /**
   * Specifies certain Amazon S3 locations if you do not want Amazon DataZone to automatically
   * register them in hybrid mode.
   */
  locationRegistrationExcludeS3Locations?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lakeFormationConfigurationSchema: Schema<LakeFormationConfiguration> =
  s.object<LakeFormationConfiguration>(
    {
      locationRegistrationRole: s.optional(s.string()),
      locationRegistrationExcludeS3Locations: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
