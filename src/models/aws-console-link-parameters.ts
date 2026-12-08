import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AwsConsoleLinkParameters = {
  /** The URI of the console link specified as part of the environment action. */
  uri?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const awsConsoleLinkParametersSchema: Schema<AwsConsoleLinkParameters> =
  s.object<AwsConsoleLinkParameters>(
    {
      uri: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
