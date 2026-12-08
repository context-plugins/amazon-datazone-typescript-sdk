import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CustomAccountPoolHandler = {
  /**
   * The ARN of the Amazon Web Services Lambda function for the custom Amazon Web Services Lambda
   * handler.
   */
  lambdaFunctionArn: string;
  /**
   * The ARN of the IAM role that enables Amazon SageMaker Unified Studio to invoke the Amazon Web
   * Services Lambda funtion if the account source is the custom account pool handler.
   */
  lambdaExecutionRoleArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const customAccountPoolHandlerSchema: Schema<CustomAccountPoolHandler> =
  s.object<CustomAccountPoolHandler>(
    {
      lambdaFunctionArn: s.string(),
      lambdaExecutionRoleArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
