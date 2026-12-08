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
  createDataSourceOutputSchema,
  type CreateDataSourceOutput,
} from "../models/create-data-source-output.js";
import {
  deleteDataSourceOutputSchema,
  type DeleteDataSourceOutput,
} from "../models/delete-data-source-output.js";
import { getDataSourceOutputSchema, type GetDataSourceOutput } from "../models/get-data-source-output.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listDataSourcesOutputSchema,
  type ListDataSourcesOutput,
} from "../models/list-data-sources-output.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import {
  statusListDataSourcesSchema,
  type StatusListDataSources,
} from "../models/status-list-data-sources.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { unauthorizedExceptionSchema, type UnauthorizedException } from "../models/unauthorized-exception.js";
import {
  updateDataSourceOutputSchema,
  type UpdateDataSourceOutput,
} from "../models/update-data-source-output.js";
import {
  v2DomainsDataSourcesRequestUpdateDataSourceSchema,
  type V2DomainsDataSourcesRequestUpdateDataSource,
} from "../models/v2-domains-data-sources-request-update-data-source.js";
import {
  v2DomainsDataSourcesRequestSchema,
  type V2DomainsDataSourcesRequest,
} from "../models/v2-domains-data-sources-request.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class DataSources {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Data Source
   *
   * @remarks
   * Creates an Amazon DataZone data source.
   *
   * @returns Success
   *
   * @throws {@link DataSources.CreateDataSourceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createDataSource(
    request: DataSources.CreateDataSourceRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateDataSourceOutput, DataSources.CreateDataSourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v2/domains/{domainIdentifier}/data-sources"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v2DomainsDataSourcesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createDataSourceOutputSchema },
        errorFactory: DataSources.CreateDataSourceError,
      },
      options,
    );
  }

  /**
   * Delete Data Source
   *
   * @remarks
   * Deletes a data source in Amazon DataZone.
   *
   * @returns Success
   *
   * @throws {@link DataSources.DeleteDataSourceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteDataSource(
    request: DataSources.DeleteDataSourceRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteDataSourceOutput, DataSources.DeleteDataSourceError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/v2/domains/{domainIdentifier}/data-sources/{identifier}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() },
          { name: "identifier", value: request.identifier, schema: s.string() },
        ],
        query: [
          { name: "clientToken", value: request.clientToken, schema: s.optional(s.string()) },
          {
            name: "retainPermissionsOnRevokeFailure",
            value: request.retainPermissionsOnRevokeFailure,
            schema: s.optional(s.boolean()),
          },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteDataSourceOutputSchema },
        errorFactory: DataSources.DeleteDataSourceError,
      },
      options,
    );
  }

  /**
   * Get Data Source
   *
   * @remarks
   * Gets an Amazon DataZone data source.
   *
   * @returns Success
   *
   * @throws {@link DataSources.GetDataSourceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getDataSource(
    request: DataSources.GetDataSourceRequest,
    options?: RequestOptions,
  ): ApiPromise<GetDataSourceOutput, DataSources.GetDataSourceError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/domains/{domainIdentifier}/data-sources/{identifier}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() },
          { name: "identifier", value: request.identifier, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getDataSourceOutputSchema },
        errorFactory: DataSources.GetDataSourceError,
      },
      options,
    );
  }

  /**
   * List Data Sources
   *
   * @remarks
   * Lists data sources in Amazon DataZone.
   *
   * @returns Success
   *
   * @throws {@link DataSources.ListDataSourcesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listDataSources(
    request: DataSources.ListDataSourcesRequest,
    options?: RequestOptions,
  ): ApiPromise<ListDataSourcesOutput, DataSources.ListDataSourcesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/domains/{domainIdentifier}/data-sources"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() }],
        query: [
          { name: "projectIdentifier", value: request.projectIdentifier, schema: s.string() },
          {
            name: "environmentIdentifier",
            value: request.environmentIdentifier,
            schema: s.optional(s.string()),
          },
          {
            name: "connectionIdentifier",
            value: request.connectionIdentifier,
            schema: s.optional(s.string()),
          },
          { name: "type", value: request.type, schema: s.optional(s.string()) },
          {
            name: "status",
            value: request.status,
            schema: s.optional(s.lazy(() => statusListDataSourcesSchema)),
          },
          { name: "name", value: request.name, schema: s.optional(s.string()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listDataSourcesOutputSchema },
        errorFactory: DataSources.ListDataSourcesError,
      },
      options,
    );
  }

  /**
   * Update Data Source
   *
   * @remarks
   * Updates the specified data source in Amazon DataZone.
   *
   * @returns Success
   *
   * @throws {@link DataSources.UpdateDataSourceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateDataSource(
    request: DataSources.UpdateDataSourceRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateDataSourceOutput, DataSources.UpdateDataSourceError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/v2/domains/{domainIdentifier}/data-sources/{identifier}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() },
          { name: "identifier", value: request.identifier, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v2DomainsDataSourcesRequestUpdateDataSourceSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateDataSourceOutputSchema },
        errorFactory: DataSources.UpdateDataSourceError,
      },
      options,
    );
  }
}

export namespace DataSources {
  export type CreateDataSourceRequest = {
    /** The ID of the Amazon DataZone domain where the data source is created. */
    domainIdentifier: string;
    body?: V2DomainsDataSourcesRequest;
  };

  export class CreateDataSourceError extends ApiError {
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

    static readonly errors: ErrorDecoders<CreateDataSourceError> = [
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

  export type DeleteDataSourceRequest = {
    /** The ID of the Amazon DataZone domain in which the data source is deleted. */
    domainIdentifier: string;
    /** The identifier of the data source that is deleted. */
    identifier: string;
    /**
     * A unique, case-sensitive identifier that is provided to ensure the idempotency of the
     * request.
     */
    clientToken?: string;
    /**
     * Specifies that the granted permissions are retained in case of a self-subscribe functionality
     * failure for a data source.
     */
    retainPermissionsOnRevokeFailure?: boolean;
  };

  export class DeleteDataSourceError extends ApiError {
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

    static readonly errors: ErrorDecoders<DeleteDataSourceError> = [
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

  export type GetDataSourceRequest = {
    /** The ID of the Amazon DataZone domain in which the data source exists. */
    domainIdentifier: string;
    /** The ID of the Amazon DataZone data source. */
    identifier: string;
  };

  export class GetDataSourceError extends ApiError {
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

    static readonly errors: ErrorDecoders<GetDataSourceError> = [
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

  export type ListDataSourcesRequest = {
    /** The identifier of the Amazon DataZone domain in which to list the data sources. */
    domainIdentifier: string;
    /** The identifier of the project in which to list data sources. */
    projectIdentifier: string;
    /** The identifier of the environment in which to list the data sources. */
    environmentIdentifier?: string;
    /** The ID of the connection. */
    connectionIdentifier?: string;
    /** The type of the data source. */
    type?: string;
    /** The status of the data source. */
    status?: StatusListDataSources;
    /** The name of the data source. */
    name?: string;
    /**
     * When the number of data sources is greater than the default value for the MaxResults
     * parameter, or if you explicitly specify a value for MaxResults that is less than the number
     * of data sources, the response includes a pagination token named NextToken. You can specify
     * this NextToken value in a subsequent call to ListDataSources to list the next set of data
     * sources.
     */
    nextToken?: string;
    /**
     * The maximum number of data sources to return in a single call to ListDataSources. When the
     * number of data sources to be listed is greater than the value of MaxResults, the response
     * contains a NextToken value that you can use in a subsequent call to ListDataSources to list
     * the next set of data sources.
     */
    maxResults?: number;
  };

  export class ListDataSourcesError extends ApiError {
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

    static readonly errors: ErrorDecoders<ListDataSourcesError> = [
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

  export type UpdateDataSourceRequest = {
    /** The identifier of the domain in which to update a data source. */
    domainIdentifier: string;
    /** The identifier of the data source to be updated. */
    identifier: string;
    body?: V2DomainsDataSourcesRequestUpdateDataSource;
  };

  export class UpdateDataSourceError extends ApiError {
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

    static readonly errors: ErrorDecoders<UpdateDataSourceError> = [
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
