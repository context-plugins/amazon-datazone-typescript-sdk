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
  createConnectionOutputSchema,
  type CreateConnectionOutput,
} from "../models/create-connection-output.js";
import {
  deleteConnectionOutputSchema,
  type DeleteConnectionOutput,
} from "../models/delete-connection-output.js";
import { getConnectionOutputSchema, type GetConnectionOutput } from "../models/get-connection-output.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listConnectionsOutputSchema,
  type ListConnectionsOutput,
} from "../models/list-connections-output.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import { scopeListConnectionsSchema, type ScopeListConnections } from "../models/scope-list-connections.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import { sortBySchema, type SortBy } from "../models/sort-by.js";
import { sortOrderSchema, type SortOrder } from "../models/sort-order.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { typeListConnectionsSchema, type TypeListConnections } from "../models/type-list-connections.js";
import { unauthorizedExceptionSchema, type UnauthorizedException } from "../models/unauthorized-exception.js";
import {
  updateConnectionOutputSchema,
  type UpdateConnectionOutput,
} from "../models/update-connection-output.js";
import {
  v2DomainsConnectionsRequestUpdateConnectionSchema,
  type V2DomainsConnectionsRequestUpdateConnection,
} from "../models/v2-domains-connections-request-update-connection.js";
import {
  v2DomainsConnectionsRequestSchema,
  type V2DomainsConnectionsRequest,
} from "../models/v2-domains-connections-request.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Connections {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Connection
   *
   * @remarks
   * Creates a new connection. In Amazon DataZone, a connection enables you to connect your
   * resources (domains, projects, and environments) to external resources and services.
   *
   * @returns Success
   *
   * @throws {@link Connections.CreateConnectionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createConnection(
    request: Connections.CreateConnectionRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateConnectionOutput, Connections.CreateConnectionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v2/domains/{domainIdentifier}/connections"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v2DomainsConnectionsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createConnectionOutputSchema },
        errorFactory: Connections.CreateConnectionError,
      },
      options,
    );
  }

  /**
   * Delete Connection
   *
   * @remarks
   * Deletes and connection. In Amazon DataZone, a connection enables you to connect your resources
   * (domains, projects, and environments) to external resources and services.
   *
   * @returns Success
   *
   * @throws {@link Connections.DeleteConnectionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteConnection(
    request: Connections.DeleteConnectionRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteConnectionOutput, Connections.DeleteConnectionError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/v2/domains/{domainIdentifier}/connections/{identifier}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() },
          { name: "identifier", value: request.identifier, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteConnectionOutputSchema },
        errorFactory: Connections.DeleteConnectionError,
      },
      options,
    );
  }

  /**
   * Get Connection
   *
   * @remarks
   * Gets a connection. In Amazon DataZone, a connection enables you to connect your resources
   * (domains, projects, and environments) to external resources and services.
   *
   * @returns Success
   *
   * @throws {@link Connections.GetConnectionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getConnection(
    request: Connections.GetConnectionRequest,
    options?: RequestOptions,
  ): ApiPromise<GetConnectionOutput, Connections.GetConnectionError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/domains/{domainIdentifier}/connections/{identifier}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() },
          { name: "identifier", value: request.identifier, schema: s.string() },
        ],
        query: [{ name: "withSecret", value: request.withSecret, schema: s.optional(s.boolean()) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getConnectionOutputSchema },
        errorFactory: Connections.GetConnectionError,
      },
      options,
    );
  }

  /**
   * List Connections
   *
   * @remarks
   * Lists connections. In Amazon DataZone, a connection enables you to connect your resources
   * (domains, projects, and environments) to external resources and services.
   *
   * @returns Success
   *
   * @throws {@link Connections.ListConnectionsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listConnections(
    request: Connections.ListConnectionsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListConnectionsOutput, Connections.ListConnectionsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/domains/{domainIdentifier}/connections"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() }],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "sortBy", value: request.sortBy, schema: s.optional(s.lazy(() => sortBySchema)) },
          { name: "sortOrder", value: request.sortOrder, schema: s.optional(s.lazy(() => sortOrderSchema)) },
          { name: "name", value: request.name, schema: s.optional(s.string()) },
          {
            name: "environmentIdentifier",
            value: request.environmentIdentifier,
            schema: s.optional(s.string()),
          },
          { name: "projectIdentifier", value: request.projectIdentifier, schema: s.optional(s.string()) },
          { name: "type", value: request.type, schema: s.optional(s.lazy(() => typeListConnectionsSchema)) },
          {
            name: "scope",
            value: request.scope,
            schema: s.optional(s.lazy(() => scopeListConnectionsSchema)),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listConnectionsOutputSchema },
        errorFactory: Connections.ListConnectionsError,
      },
      options,
    );
  }

  /**
   * Update Connection
   *
   * @remarks
   * Updates a connection. In Amazon DataZone, a connection enables you to connect your resources
   * (domains, projects, and environments) to external resources and services.
   *
   * @returns Success
   *
   * @throws {@link Connections.UpdateConnectionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateConnection(
    request: Connections.UpdateConnectionRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateConnectionOutput, Connections.UpdateConnectionError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/v2/domains/{domainIdentifier}/connections/{identifier}"),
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
          schema: s.optional(s.lazy(() => v2DomainsConnectionsRequestUpdateConnectionSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateConnectionOutputSchema },
        errorFactory: Connections.UpdateConnectionError,
      },
      options,
    );
  }
}

export namespace Connections {
  export type CreateConnectionRequest = {
    /** The ID of the domain where the connection is created. */
    domainIdentifier: string;
    body?: V2DomainsConnectionsRequest;
  };

  export class CreateConnectionError extends ApiError {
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

    static readonly errors: ErrorDecoders<CreateConnectionError> = [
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

  export type DeleteConnectionRequest = {
    /** The ID of the domain where the connection is deleted. */
    domainIdentifier: string;
    /** The ID of the connection that is deleted. */
    identifier: string;
  };

  export class DeleteConnectionError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteConnectionError> = [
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

  export type GetConnectionRequest = {
    /** The ID of the domain where we get the connection. */
    domainIdentifier: string;
    /** The connection ID. */
    identifier: string;
    /** Specifies whether a connection has a secret. */
    withSecret?: boolean;
  };

  export class GetConnectionError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetConnectionError> = [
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

  export type ListConnectionsRequest = {
    /** The ID of the domain where you want to list connections. */
    domainIdentifier: string;
    /**
     * The maximum number of connections to return in a single call to ListConnections. When the
     * number of connections to be listed is greater than the value of MaxResults, the response
     * contains a NextToken value that you can use in a subsequent call to ListConnections to list
     * the next set of connections.
     */
    maxResults?: number;
    /**
     * When the number of connections is greater than the default value for the MaxResults
     * parameter, or if you explicitly specify a value for MaxResults that is less than the number
     * of connections, the response includes a pagination token named NextToken. You can specify
     * this NextToken value in a subsequent call to ListConnections to list the next set of
     * connections.
     */
    nextToken?: string;
    /** Specifies how you want to sort the listed connections. */
    sortBy?: SortBy;
    /** Specifies the sort order for the listed connections. */
    sortOrder?: SortOrder;
    /** The name of the connection. */
    name?: string;
    /** The ID of the environment where you want to list connections. */
    environmentIdentifier?: string;
    /** The ID of the project where you want to list connections. */
    projectIdentifier?: string;
    /** The type of connection. */
    type?: TypeListConnections;
    /** The scope of the connection. */
    scope?: ScopeListConnections;
  };

  export class ListConnectionsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListConnectionsError> = [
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
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
    ];
  }

  export type UpdateConnectionRequest = {
    /** The ID of the domain where a connection is to be updated. */
    domainIdentifier: string;
    /** The ID of the connection to be updated. */
    identifier: string;
    body?: V2DomainsConnectionsRequestUpdateConnection;
  };

  export class UpdateConnectionError extends ApiError {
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

    static readonly errors: ErrorDecoders<UpdateConnectionError> = [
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
