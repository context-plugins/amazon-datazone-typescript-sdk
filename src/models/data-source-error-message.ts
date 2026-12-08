import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { errorTypeSchema, type ErrorType } from "./error-type.js";

export type DataSourceErrorMessage = {
  /**
   * The type of the error message that is returned if the operation cannot be successfully
   * completed.
   */
  errorType: ErrorType;
  /**
   * The details of the error message that is returned if the operation cannot be successfully
   * completed.
   */
  errorDetail?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataSourceErrorMessageSchema: Schema<DataSourceErrorMessage> = s.object<DataSourceErrorMessage>(
  {
    errorType: errorTypeSchema,
    errorDetail: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
