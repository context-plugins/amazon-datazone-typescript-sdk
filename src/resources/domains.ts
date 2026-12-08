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
import { createDomainOutputSchema, type CreateDomainOutput } from "../models/create-domain-output.js";
import { deleteDomainOutputSchema, type DeleteDomainOutput } from "../models/delete-domain-output.js";
import { getDomainOutputSchema, type GetDomainOutput } from "../models/get-domain-output.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import { listDomainsOutputSchema, type ListDomainsOutput } from "../models/list-domains-output.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import { statusListDomainsSchema, type StatusListDomains } from "../models/status-list-domains.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { unauthorizedExceptionSchema, type UnauthorizedException } from "../models/unauthorized-exception.js";
import { updateDomainOutputSchema, type UpdateDomainOutput } from "../models/update-domain-output.js";
import {
  v2DomainsRequestUpdateDomainSchema,
  type V2DomainsRequestUpdateDomain,
} from "../models/v2-domains-request-update-domain.js";
import { v2DomainsRequestSchema, type V2DomainsRequest } from "../models/v2-domains-request.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Domains {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Domain
   *
   * @remarks
   * Creates an Amazon DataZone domain.
   *
   * @returns Success
   *
   * @throws {@link Domains.CreateDomainError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createDomain(
    request: Domains.CreateDomainRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateDomainOutput, Domains.CreateDomainError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v2/domains"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => v2DomainsRequestSchema)) },
      },
      {
        success: { kind: "json", schema: createDomainOutputSchema },
        errorFactory: Domains.CreateDomainError,
      },
      options,
    );
  }

  /**
   * Delete Domain
   *
   * @remarks
   * Deletes a Amazon DataZone domain.
   *
   * @returns Success
   *
   * @throws {@link Domains.DeleteDomainError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteDomain(
    request: Domains.DeleteDomainRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteDomainOutput, Domains.DeleteDomainError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/v2/domains/{identifier}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "identifier", value: request.identifier, schema: s.string() }],
        query: [
          { name: "clientToken", value: request.clientToken, schema: s.optional(s.string()) },
          { name: "skipDeletionCheck", value: request.skipDeletionCheck, schema: s.optional(s.boolean()) },
          { name: "cascadeDelete", value: request.cascadeDelete, schema: s.optional(s.boolean()) },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteDomainOutputSchema },
        errorFactory: Domains.DeleteDomainError,
      },
      options,
    );
  }

  /**
   * Get Domain
   *
   * @remarks
   * Gets an Amazon DataZone domain.
   *
   * @returns Success
   *
   * @throws {@link Domains.GetDomainError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getDomain(
    request: Domains.GetDomainRequest,
    options?: RequestOptions,
  ): ApiPromise<GetDomainOutput, Domains.GetDomainError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/domains/{identifier}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "identifier", value: request.identifier, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getDomainOutputSchema },
        errorFactory: Domains.GetDomainError,
      },
      options,
    );
  }

  /**
   * List Domains
   *
   * @remarks
   * Lists Amazon DataZone domains.
   *
   * @returns Success
   *
   * @throws {@link Domains.ListDomainsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listDomains(
    request: Domains.ListDomainsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListDomainsOutput, Domains.ListDomainsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/domains"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          {
            name: "status",
            value: request.status,
            schema: s.optional(s.lazy(() => statusListDomainsSchema)),
          },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listDomainsOutputSchema },
        errorFactory: Domains.ListDomainsError,
      },
      options,
    );
  }

  /**
   * Update Domain
   *
   * @remarks
   * Updates a Amazon DataZone domain.
   *
   * @returns Success
   *
   * @throws {@link Domains.UpdateDomainError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateDomain(
    request: Domains.UpdateDomainRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateDomainOutput, Domains.UpdateDomainError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/v2/domains/{identifier}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "identifier", value: request.identifier, schema: s.string() }],
        query: [{ name: "clientToken", value: request.clientToken, schema: s.optional(s.string()) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v2DomainsRequestUpdateDomainSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateDomainOutputSchema },
        errorFactory: Domains.UpdateDomainError,
      },
      options,
    );
  }
}

export namespace Domains {
  export type CreateDomainRequest = {
    body?: V2DomainsRequest;
  };

  export class CreateDomainError extends ApiError {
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

    static readonly errors: ErrorDecoders<CreateDomainError> = [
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

  export type DeleteDomainRequest = {
    /** The identifier of the Amazon Web Services domain that is to be deleted. */
    identifier: string;
    /**
     * A unique, case-sensitive identifier that is provided to ensure the idempotency of the
     * request.
     */
    clientToken?: string;
    /**
     * Specifies whether to skip the check that prevents deletion of a domain that still contains
     * resources. When you use this parameter, Amazon DataZone deletes the domain but might not
     * remove its associated resources, which can leave orphaned resources behind. To delete a
     * domain and fully clean up its associated resources, use cascadeDelete instead. You can't use
     * this parameter together with cascadeDelete.
     */
    skipDeletionCheck?: boolean;
    /**
     * Specifies whether to delete the domain along with all of its associated resources. When you
     * use this parameter, Amazon DataZone deletes the domain and cleanly removes its associated
     * resources without leaving orphaned resources behind. Amazon DataZone reports deletion
     * progress in the deleteProgress field. Amazon DataZone reports any resources that it can't
     * delete in the failureReasons field of the GetDomain response. You can't use this parameter
     * together with skipDeletionCheck. If you don't specify a value, the default is false.
     */
    cascadeDelete?: boolean;
  };

  export class DeleteDomainError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteDomainError> = [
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

  export type GetDomainRequest = {
    /** The identifier of the specified Amazon DataZone domain. */
    identifier: string;
  };

  export class GetDomainError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetDomainError> = [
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

  export type ListDomainsRequest = {
    /** The status of the data source. */
    status?: StatusListDomains;
    /**
     * The maximum number of domains to return in a single call to ListDomains. When the number of
     * domains to be listed is greater than the value of MaxResults, the response contains a
     * NextToken value that you can use in a subsequent call to ListDomains to list the next set of
     * domains.
     */
    maxResults?: number;
    /**
     * When the number of domains is greater than the default value for the MaxResults parameter, or
     * if you explicitly specify a value for MaxResults that is less than the number of domains, the
     * response includes a pagination token named NextToken. You can specify this NextToken value in
     * a subsequent call to ListDomains to list the next set of domains.
     */
    nextToken?: string;
  };

  export class ListDomainsError extends ApiError {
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

    static readonly errors: ErrorDecoders<ListDomainsError> = [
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

  export type UpdateDomainRequest = {
    /** The ID of the Amazon Web Services domain that is to be updated. */
    identifier: string;
    /**
     * A unique, case-sensitive identifier that is provided to ensure the idempotency of the
     * request.
     */
    clientToken?: string;
    body?: V2DomainsRequestUpdateDomain;
  };

  export class UpdateDomainError extends ApiError {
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

    static readonly errors: ErrorDecoders<UpdateDomainError> = [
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
