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
  createSubscriptionRequestOutputSchema,
  type CreateSubscriptionRequestOutput,
} from "../models/create-subscription-request-output.js";
import {
  getSubscriptionRequestDetailsOutputSchema,
  type GetSubscriptionRequestDetailsOutput,
} from "../models/get-subscription-request-details-output.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listSubscriptionRequestsOutputSchema,
  type ListSubscriptionRequestsOutput,
} from "../models/list-subscription-requests-output.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import {
  sortByAmazonDataZoneNotebooksApiSchema,
  type SortByAmazonDataZoneNotebooksApi,
} from "../models/sort-by-amazon-data-zone-notebooks-api.js";
import { sortOrderSchema, type SortOrder } from "../models/sort-order.js";
import {
  statusListSubscriptionRequestsSchema,
  type StatusListSubscriptionRequests,
} from "../models/status-list-subscription-requests.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { unauthorizedExceptionSchema, type UnauthorizedException } from "../models/unauthorized-exception.js";
import {
  updateSubscriptionRequestOutputSchema,
  type UpdateSubscriptionRequestOutput,
} from "../models/update-subscription-request-output.js";
import {
  v2DomainsSubscriptionRequestsRequestUpdateSubscriptionRequestSchema,
  type V2DomainsSubscriptionRequestsRequestUpdateSubscriptionRequest,
} from "../models/v2-domains-subscription-requests-request-update-subscription-request.js";
import {
  v2DomainsSubscriptionRequestsRequestSchema,
  type V2DomainsSubscriptionRequestsRequest,
} from "../models/v2-domains-subscription-requests-request.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class SubscriptionRequests {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Subscription Request
   *
   * @remarks
   * Creates a subscription request in Amazon DataZone.
   *
   * @returns Success
   *
   * @throws {@link SubscriptionRequests.CreateSubscriptionRequestError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createSubscriptionRequest(
    request: SubscriptionRequests.CreateSubscriptionRequestRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateSubscriptionRequestOutput, SubscriptionRequests.CreateSubscriptionRequestError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v2/domains/{domainIdentifier}/subscription-requests"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v2DomainsSubscriptionRequestsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createSubscriptionRequestOutputSchema },
        errorFactory: SubscriptionRequests.CreateSubscriptionRequestError,
      },
      options,
    );
  }

  /**
   * Delete Subscription Request
   *
   * @remarks
   * Deletes a subscription request in Amazon DataZone.
   *
   * @returns Success
   *
   * @throws {@link SubscriptionRequests.DeleteSubscriptionRequestError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteSubscriptionRequest(
    request: SubscriptionRequests.DeleteSubscriptionRequestRequest,
    options?: RequestOptions,
  ): ApiPromise<string, SubscriptionRequests.DeleteSubscriptionRequestError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default(
          "/v2/domains/{domainIdentifier}/subscription-requests/{identifier}",
        ),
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
        success: { kind: "json", schema: s.string() },
        errorFactory: SubscriptionRequests.DeleteSubscriptionRequestError,
      },
      options,
    );
  }

  /**
   * Get Subscription Request Details
   *
   * @remarks
   * Gets the details of the specified subscription request.
   *
   * @returns Success
   *
   * @throws {@link SubscriptionRequests.GetSubscriptionRequestDetailsError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getSubscriptionRequestDetails(
    request: SubscriptionRequests.GetSubscriptionRequestDetailsRequest,
    options?: RequestOptions,
  ): ApiPromise<
    GetSubscriptionRequestDetailsOutput,
    SubscriptionRequests.GetSubscriptionRequestDetailsError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/v2/domains/{domainIdentifier}/subscription-requests/{identifier}",
        ),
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
        success: { kind: "json", schema: getSubscriptionRequestDetailsOutputSchema },
        errorFactory: SubscriptionRequests.GetSubscriptionRequestDetailsError,
      },
      options,
    );
  }

  /**
   * List Subscription Requests
   *
   * @remarks
   * Lists Amazon DataZone subscription requests.
   *
   * @returns Success
   *
   * @throws {@link SubscriptionRequests.ListSubscriptionRequestsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listSubscriptionRequests(
    request: SubscriptionRequests.ListSubscriptionRequestsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListSubscriptionRequestsOutput, SubscriptionRequests.ListSubscriptionRequestsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/domains/{domainIdentifier}/subscription-requests"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() }],
        query: [
          {
            name: "status",
            value: request.status,
            schema: s.optional(s.lazy(() => statusListSubscriptionRequestsSchema)),
          },
          { name: "subscribedListingId", value: request.subscribedListingId, schema: s.optional(s.string()) },
          { name: "owningProjectId", value: request.owningProjectId, schema: s.optional(s.string()) },
          {
            name: "owningIamPrincipalArn",
            value: request.owningIamPrincipalArn,
            schema: s.optional(s.string()),
          },
          { name: "approverProjectId", value: request.approverProjectId, schema: s.optional(s.string()) },
          { name: "owningUserId", value: request.owningUserId, schema: s.optional(s.string()) },
          { name: "owningGroupId", value: request.owningGroupId, schema: s.optional(s.string()) },
          {
            name: "sortBy",
            value: request.sortBy,
            schema: s.optional(s.lazy(() => sortByAmazonDataZoneNotebooksApiSchema)),
          },
          { name: "sortOrder", value: request.sortOrder, schema: s.optional(s.lazy(() => sortOrderSchema)) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listSubscriptionRequestsOutputSchema },
        errorFactory: SubscriptionRequests.ListSubscriptionRequestsError,
      },
      options,
    );
  }

  /**
   * Update Subscription Request
   *
   * @remarks
   * Updates a specified subscription request in Amazon DataZone.
   *
   * @returns Success
   *
   * @throws {@link SubscriptionRequests.UpdateSubscriptionRequestError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateSubscriptionRequest(
    request: SubscriptionRequests.UpdateSubscriptionRequestRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateSubscriptionRequestOutput, SubscriptionRequests.UpdateSubscriptionRequestError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default(
          "/v2/domains/{domainIdentifier}/subscription-requests/{identifier}",
        ),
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
          schema: s.optional(
            s.lazy(() => v2DomainsSubscriptionRequestsRequestUpdateSubscriptionRequestSchema),
          ),
        },
      },
      {
        success: { kind: "json", schema: updateSubscriptionRequestOutputSchema },
        errorFactory: SubscriptionRequests.UpdateSubscriptionRequestError,
      },
      options,
    );
  }
}

export namespace SubscriptionRequests {
  export type CreateSubscriptionRequestRequest = {
    /** The ID of the Amazon DataZone domain in which the subscription request is created. */
    domainIdentifier: string;
    body?: V2DomainsSubscriptionRequestsRequest;
  };

  export class CreateSubscriptionRequestError extends ApiError {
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

    static readonly errors: ErrorDecoders<CreateSubscriptionRequestError> = [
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

  export type DeleteSubscriptionRequestRequest = {
    /** The ID of the Amazon DataZone domain in which the subscription request is deleted. */
    domainIdentifier: string;
    /** The ID of the subscription request that is deleted. */
    identifier: string;
  };

  export class DeleteSubscriptionRequestError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteSubscriptionRequestError> = [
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

  export type GetSubscriptionRequestDetailsRequest = {
    /**
     * The identifier of the Amazon DataZone domain in which to get the subscription request
     * details.
     */
    domainIdentifier: string;
    /** The identifier of the subscription request the details of which to get. */
    identifier: string;
  };

  export class GetSubscriptionRequestDetailsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetSubscriptionRequestDetailsError> = [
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

  export type ListSubscriptionRequestsRequest = {
    /** The identifier of the Amazon DataZone domain. */
    domainIdentifier: string;
    /**
     * Specifies the status of the subscription requests. This is not a required parameter, but if
     * not specified, by default, Amazon DataZone returns only PENDING subscription requests.
     */
    status?: StatusListSubscriptionRequests;
    /** The identifier of the subscribed listing. */
    subscribedListingId?: string;
    /** The identifier of the project for the subscription requests. */
    owningProjectId?: string;
    /** The ARN of the owning IAM principal. */
    owningIamPrincipalArn?: string;
    /** The identifier of the subscription request approver's project. */
    approverProjectId?: string;
    /** The ID of the owning user. */
    owningUserId?: string;
    /** The ID of the owning group. */
    owningGroupId?: string;
    /** Specifies the way to sort the results of this action. */
    sortBy?: SortByAmazonDataZoneNotebooksApi;
    /** Specifies the sort order for the results of this action. */
    sortOrder?: SortOrder;
    /**
     * The maximum number of subscription requests to return in a single call to
     * ListSubscriptionRequests. When the number of subscription requests to be listed is greater
     * than the value of MaxResults, the response contains a NextToken value that you can use in a
     * subsequent call to ListSubscriptionRequests to list the next set of subscription requests.
     */
    maxResults?: number;
    /**
     * When the number of subscription requests is greater than the default value for the MaxResults
     * parameter, or if you explicitly specify a value for MaxResults that is less than the number
     * of subscription requests, the response includes a pagination token named NextToken. You can
     * specify this NextToken value in a subsequent call to ListSubscriptionRequests to list the
     * next set of subscription requests.
     */
    nextToken?: string;
  };

  export class ListSubscriptionRequestsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListSubscriptionRequestsError> = [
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

  export type UpdateSubscriptionRequestRequest = {
    /**
     * The identifier of the Amazon DataZone domain in which a subscription request is to be
     * updated.
     */
    domainIdentifier: string;
    /** The identifier of the subscription request that is to be updated. */
    identifier: string;
    body?: V2DomainsSubscriptionRequestsRequestUpdateSubscriptionRequest;
  };

  export class UpdateSubscriptionRequestError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateSubscriptionRequestError> = [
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
}
