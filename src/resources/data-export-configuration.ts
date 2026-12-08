import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  accessDeniedExceptionSchema,
  type AccessDeniedException,
} from "../models/access-denied-exception.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  getDataExportConfigurationOutputSchema,
  type GetDataExportConfigurationOutput,
} from "../models/get-data-export-configuration-output.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { unauthorizedExceptionSchema, type UnauthorizedException } from "../models/unauthorized-exception.js";
import {
  v2DomainsDataExportConfigurationRequestSchema,
  type V2DomainsDataExportConfigurationRequest,
} from "../models/v2-domains-data-export-configuration-request.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class DataExportConfiguration {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete Data Export Configuration
   *
   * @remarks
   * Deletes data export configuration for a domain. This operation does not delete the S3 table
   * created by the PutDataExportConfiguration operation. To temporarily disable export without
   * deleting the configuration, use the PutDataExportConfiguration operation with the
   * --no-enable-export flag instead. This allows you to re-enable export for the same domain using
   * the --enable-export flag without deleting S3 table.
   *
   * @returns Success
   *
   * @throws {@link DataExportConfiguration.DeleteDataExportConfigurationError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteDataExportConfiguration(
    request: DataExportConfiguration.DeleteDataExportConfigurationRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, DataExportConfiguration.DeleteDataExportConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/v2/domains/{domainIdentifier}/data-export-configuration"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: DataExportConfiguration.DeleteDataExportConfigurationError,
      },
      options,
    );
  }

  /**
   * Get Data Export Configuration
   *
   * @remarks
   * Gets data export configuration details.
   *
   * @returns Success
   *
   * @throws {@link DataExportConfiguration.GetDataExportConfigurationError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getDataExportConfiguration(
    request: DataExportConfiguration.GetDataExportConfigurationRequest,
    options?: RequestOptions,
  ): ApiPromise<GetDataExportConfigurationOutput, DataExportConfiguration.GetDataExportConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/domains/{domainIdentifier}/data-export-configuration"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getDataExportConfigurationOutputSchema },
        errorFactory: DataExportConfiguration.GetDataExportConfigurationError,
      },
      options,
    );
  }

  /**
   * Put Data Export Configuration
   *
   * @remarks
   * Creates data export configuration details. If you want to temporarily disable export and later
   * re-enable it for the same domain, use the --no-enable-export flag to disable and the
   * --enable-export flag to re-enable. This preserves the configuration and allows you to re-enable
   * export without deleting S3 table. You can enable asset metadata export for only one domain per
   * account per Region. To enable export for a different domain, complete the following steps:
   * Delete the export configuration for the currently enabled domain using the
   * DeleteDataExportConfiguration operation. Delete the asset S3 table under the
   * aws-sagemaker-catalog S3 table bucket. We recommend backing up the S3 table before deletion.
   * Call the PutDataExportConfiguration API to enable export for the new domain.
   *
   * @returns Success
   *
   * @throws {@link DataExportConfiguration.PutDataExportConfigurationError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  putDataExportConfiguration(
    request: DataExportConfiguration.PutDataExportConfigurationRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, DataExportConfiguration.PutDataExportConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/v2/domains/{domainIdentifier}/data-export-configuration"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v2DomainsDataExportConfigurationRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: DataExportConfiguration.PutDataExportConfigurationError,
      },
      options,
    );
  }
}

export namespace DataExportConfiguration {
  export type DeleteDataExportConfigurationRequest = {
    /** The domain ID for which you want to delete the data export configuration. */
    domainIdentifier: string;
  };

  export class DeleteDataExportConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteDataExportConfigurationError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
    ];
  }

  export type GetDataExportConfigurationRequest = {
    /** The ID of the domain where you want to get the data export configuration details. */
    domainIdentifier: string;
  };

  export class GetDataExportConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetDataExportConfigurationError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
    ];
  }

  export type PutDataExportConfigurationRequest = {
    /** The domain ID for which you want to create data export configuration details. */
    domainIdentifier: string;
    body?: V2DomainsDataExportConfigurationRequest;
  };

  export class PutDataExportConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutDataExportConfigurationError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
    ];
  }
}
