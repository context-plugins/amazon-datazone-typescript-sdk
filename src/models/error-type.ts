import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of the error message that is returned if the operation cannot be successfully completed.
 */
export const ErrorType = {
  AccessDeniedException: "ACCESS_DENIED_EXCEPTION",
  ConflictException: "CONFLICT_EXCEPTION",
  InternalServerException: "INTERNAL_SERVER_EXCEPTION",
  ResourceNotFoundException: "RESOURCE_NOT_FOUND_EXCEPTION",
  ServiceQuotaExceededException: "SERVICE_QUOTA_EXCEEDED_EXCEPTION",
  ThrottlingException: "THROTTLING_EXCEPTION",
  ValidationException: "VALIDATION_EXCEPTION",
} as const;
export type ErrorType = (typeof ErrorType)[keyof typeof ErrorType] | (string & {});

export const errorTypeSchema: EnumSchema<ErrorType> = s.enumOf<ErrorType>(ErrorType);
