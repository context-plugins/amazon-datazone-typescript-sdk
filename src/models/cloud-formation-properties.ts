import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CloudFormationProperties = {
  /**
   * The template URL of the cloud formation provisioning properties of the environment blueprint.
   */
  templateUrl: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cloudFormationPropertiesSchema: Schema<CloudFormationProperties> =
  s.object<CloudFormationProperties>(
    {
      templateUrl: s.string(),
    },
    { additionalProperties: s.json() },
  );
