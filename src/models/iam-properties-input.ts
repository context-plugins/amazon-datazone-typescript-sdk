import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IamPropertiesInput = {
  /** Specifies whether Amazon Web Services Glue lineage sync is enabled for a connection. */
  glueLineageSyncEnabled?: boolean;
  /**
   * The ARN of the IAM role to associate with the connection as the project user role. To use this
   * operation, you must have iam:PassRole permission for this role.
   */
  roleArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const iamPropertiesInputSchema: Schema<IamPropertiesInput> = s.object<IamPropertiesInput>(
  {
    glueLineageSyncEnabled: s.optional(s.boolean()),
    roleArn: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
