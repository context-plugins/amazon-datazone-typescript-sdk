import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  awsConsoleLinkParametersSchema,
  type AwsConsoleLinkParameters,
} from "./aws-console-link-parameters.js";

/** Exactly one member is set. */
export type ActionParameters = {
  awsConsoleLink?: AwsConsoleLinkParameters;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionParametersSchema: Schema<ActionParameters> = s.object<ActionParameters>(
  {
    awsConsoleLink: s.optional(s.lazy(() => awsConsoleLinkParametersSchema)),
  },
  { additionalProperties: s.json() },
);
