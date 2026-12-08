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
  createAccountPoolOutputSchema,
  type CreateAccountPoolOutput,
} from "../models/create-account-pool-output.js";
import { getAccountPoolOutputSchema, type GetAccountPoolOutput } from "../models/get-account-pool-output.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listAccountPoolsOutputSchema,
  type ListAccountPoolsOutput,
} from "../models/list-account-pools-output.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import { sortBySchema, type SortBy } from "../models/sort-by.js";
import { sortOrderSchema, type SortOrder } from "../models/sort-order.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { unauthorizedExceptionSchema, type UnauthorizedException } from "../models/unauthorized-exception.js";
import {
  updateAccountPoolOutputSchema,
  type UpdateAccountPoolOutput,
} from "../models/update-account-pool-output.js";
import {
  v2DomainsAccountPoolsRequestUpdateAccountPoolSchema,
  type V2DomainsAccountPoolsRequestUpdateAccountPool,
} from "../models/v2-domains-account-pools-request-update-account-pool.js";
import {
  v2DomainsAccountPoolsRequestSchema,
  type V2DomainsAccountPoolsRequest,
} from "../models/v2-domains-account-pools-request.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class AccountPools {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Account Pool
   *
   * @remarks
   * Creates an account pool.
   *
   * @returns Success
   *
   * @throws {@link AccountPools.CreateAccountPoolError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createAccountPool(
    request: AccountPools.CreateAccountPoolRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateAccountPoolOutput, AccountPools.CreateAccountPoolError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v2/domains/{domainIdentifier}/account-pools"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v2DomainsAccountPoolsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createAccountPoolOutputSchema },
        errorFactory: AccountPools.CreateAccountPoolError,
      },
      options,
    );
  }

  /**
   * Delete Account Pool
   *
   * @remarks
   * Deletes an account pool.
   *
   * @returns Success
   *
   * @throws {@link AccountPools.DeleteAccountPoolError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteAccountPool(
    request: AccountPools.DeleteAccountPoolRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, AccountPools.DeleteAccountPoolError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/v2/domains/{domainIdentifier}/account-pools/{identifier}"),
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
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: AccountPools.DeleteAccountPoolError,
      },
      options,
    );
  }

  /**
   * Get Account Pool
   *
   * @remarks
   * Gets the details of the account pool.
   *
   * @returns Success
   *
   * @throws {@link AccountPools.GetAccountPoolError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getAccountPool(
    request: AccountPools.GetAccountPoolRequest,
    options?: RequestOptions,
  ): ApiPromise<GetAccountPoolOutput, AccountPools.GetAccountPoolError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/domains/{domainIdentifier}/account-pools/{identifier}"),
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
        success: { kind: "json", schema: getAccountPoolOutputSchema },
        errorFactory: AccountPools.GetAccountPoolError,
      },
      options,
    );
  }

  /**
   * List Account Pools
   *
   * @remarks
   * Lists existing account pools.
   *
   * @returns Success
   *
   * @throws {@link AccountPools.ListAccountPoolsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listAccountPools(
    request: AccountPools.ListAccountPoolsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListAccountPoolsOutput, AccountPools.ListAccountPoolsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/domains/{domainIdentifier}/account-pools"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() }],
        query: [
          { name: "name", value: request.name, schema: s.optional(s.string()) },
          { name: "sortBy", value: request.sortBy, schema: s.optional(s.lazy(() => sortBySchema)) },
          { name: "sortOrder", value: request.sortOrder, schema: s.optional(s.lazy(() => sortOrderSchema)) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listAccountPoolsOutputSchema },
        errorFactory: AccountPools.ListAccountPoolsError,
      },
      options,
    );
  }

  /**
   * Update Account Pool
   *
   * @remarks
   * Updates the account pool.
   *
   * @returns Success
   *
   * @throws {@link AccountPools.UpdateAccountPoolError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateAccountPool(
    request: AccountPools.UpdateAccountPoolRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateAccountPoolOutput, AccountPools.UpdateAccountPoolError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/v2/domains/{domainIdentifier}/account-pools/{identifier}"),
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
          schema: s.optional(s.lazy(() => v2DomainsAccountPoolsRequestUpdateAccountPoolSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateAccountPoolOutputSchema },
        errorFactory: AccountPools.UpdateAccountPoolError,
      },
      options,
    );
  }
}

export namespace AccountPools {
  export type CreateAccountPoolRequest = {
    /** The ID of the domain where the account pool is created. */
    domainIdentifier: string;
    body?: V2DomainsAccountPoolsRequest;
  };

  export class CreateAccountPoolError extends ApiError {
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

    static readonly errors: ErrorDecoders<CreateAccountPoolError> = [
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

  export type DeleteAccountPoolRequest = {
    /** The ID of the domain where the account pool is deleted. */
    domainIdentifier: string;
    /** The ID of the account pool to be deleted. */
    identifier: string;
  };

  export class DeleteAccountPoolError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteAccountPoolError> = [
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

  export type GetAccountPoolRequest = {
    /** The ID of the domain in which the account pool lives whose details are to be displayed. */
    domainIdentifier: string;
    /** The ID of the account pool whose details are to be displayed. */
    identifier: string;
  };

  export class GetAccountPoolError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetAccountPoolError> = [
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

  export type ListAccountPoolsRequest = {
    /** The ID of the domain where exsting account pools are to be listed. */
    domainIdentifier: string;
    /** The name of the account pool to be listed. */
    name?: string;
    /** The sort by mechanism in which the existing account pools are to be listed. */
    sortBy?: SortBy;
    /** The sort order in which the existing account pools are to be listed. */
    sortOrder?: SortOrder;
    /**
     * When the number of account pools is greater than the default value for the MaxResults
     * parameter, or if you explicitly specify a value for MaxResults that is less than the number
     * of account pools, the response includes a pagination token named NextToken. You can specify
     * this NextToken value in a subsequent call to ListAccountPools to list the next set of account
     * pools.
     */
    nextToken?: string;
    /**
     * The maximum number of account pools to return in a single call to ListAccountPools. When the
     * number of account pools to be listed is greater than the value of MaxResults, the response
     * contains a NextToken value that you can use in a subsequent call to ListAccountPools to list
     * the next set of account pools.
     */
    maxResults?: number;
  };

  export class ListAccountPoolsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListAccountPoolsError> = [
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

  export type UpdateAccountPoolRequest = {
    /** The domain ID where the account pool that is to be updated lives. */
    domainIdentifier: string;
    /** The ID of the account pool that is to be updated. */
    identifier: string;
    body?: V2DomainsAccountPoolsRequestUpdateAccountPool;
  };

  export class UpdateAccountPoolError extends ApiError {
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

    static readonly errors: ErrorDecoders<UpdateAccountPoolError> = [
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
