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
  getSubscriptionOutputSchema,
  type GetSubscriptionOutput,
} from "../models/get-subscription-output.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listSubscriptionRequestsOutputSchema,
  type ListSubscriptionRequestsOutput,
} from "../models/list-subscription-requests-output.js";
import {
  listSubscriptionsOutputSchema,
  type ListSubscriptionsOutput,
} from "../models/list-subscriptions-output.js";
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
import {
  statusListSubscriptionsSchema,
  type StatusListSubscriptions,
} from "../models/status-list-subscriptions.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { unauthorizedExceptionSchema, type UnauthorizedException } from "../models/unauthorized-exception.js";
import {
  v2DomainsSubscriptionRequestsRequestSchema,
  type V2DomainsSubscriptionRequestsRequest,
} from "../models/v2-domains-subscription-requests-request.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Subscriptions {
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
   * @throws {@link Subscriptions.CreateSubscriptionRequest2Error} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createSubscriptionRequest2(
    request: Subscriptions.CreateSubscriptionRequest2Request,
    options?: RequestOptions,
  ): ApiPromise<CreateSubscriptionRequestOutput, Subscriptions.CreateSubscriptionRequest2Error> {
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
        errorFactory: Subscriptions.CreateSubscriptionRequest2Error,
      },
      options,
    );
  }

  /**
   * Get Subscription
   *
   * @remarks
   * Gets a subscription in Amazon DataZone.
   *
   * @returns Success
   *
   * @throws {@link Subscriptions.GetSubscriptionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getSubscription(
    request: Subscriptions.GetSubscriptionRequest,
    options?: RequestOptions,
  ): ApiPromise<GetSubscriptionOutput, Subscriptions.GetSubscriptionError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/domains/{domainIdentifier}/subscriptions/{identifier}"),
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
        success: { kind: "json", schema: getSubscriptionOutputSchema },
        errorFactory: Subscriptions.GetSubscriptionError,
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
   * @throws {@link Subscriptions.ListSubscriptionRequests2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listSubscriptionRequests2(
    request: Subscriptions.ListSubscriptionRequests2Request,
    options?: RequestOptions,
  ): ApiPromise<ListSubscriptionRequestsOutput, Subscriptions.ListSubscriptionRequests2Error> {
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
        errorFactory: Subscriptions.ListSubscriptionRequests2Error,
      },
      options,
    );
  }

  /**
   * List Subscriptions
   *
   * @remarks
   * Lists subscriptions in Amazon DataZone.
   *
   * @returns Success
   *
   * @throws {@link Subscriptions.ListSubscriptionsError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listSubscriptions(
    request: Subscriptions.ListSubscriptionsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListSubscriptionsOutput, Subscriptions.ListSubscriptionsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/domains/{domainIdentifier}/subscriptions"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() }],
        query: [
          {
            name: "subscriptionRequestIdentifier",
            value: request.subscriptionRequestIdentifier,
            schema: s.optional(s.string()),
          },
          {
            name: "status",
            value: request.status,
            schema: s.optional(s.lazy(() => statusListSubscriptionsSchema)),
          },
          { name: "subscribedListingId", value: request.subscribedListingId, schema: s.optional(s.string()) },
          { name: "owningProjectId", value: request.owningProjectId, schema: s.optional(s.string()) },
          {
            name: "owningIamPrincipalArn",
            value: request.owningIamPrincipalArn,
            schema: s.optional(s.string()),
          },
          { name: "owningUserId", value: request.owningUserId, schema: s.optional(s.string()) },
          { name: "owningGroupId", value: request.owningGroupId, schema: s.optional(s.string()) },
          { name: "approverProjectId", value: request.approverProjectId, schema: s.optional(s.string()) },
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
        success: { kind: "json", schema: listSubscriptionsOutputSchema },
        errorFactory: Subscriptions.ListSubscriptionsError,
      },
      options,
    );
  }
}

export namespace Subscriptions {
  export type CreateSubscriptionRequest2Request = {
    /** The ID of the Amazon DataZone domain in which the subscription request is created. */
    domainIdentifier: string;
    body?: V2DomainsSubscriptionRequestsRequest;
  };

  export class CreateSubscriptionRequest2Error extends ApiError {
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

    static readonly errors: ErrorDecoders<CreateSubscriptionRequest2Error> = [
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

  export type GetSubscriptionRequest = {
    /** The ID of the Amazon DataZone domain in which the subscription exists. */
    domainIdentifier: string;
    /** The ID of the subscription. */
    identifier: string;
  };

  export class GetSubscriptionError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetSubscriptionError> = [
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

  export type ListSubscriptionRequests2Request = {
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

  export class ListSubscriptionRequests2Error extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListSubscriptionRequests2Error> = [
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

  export type ListSubscriptionsRequest = {
    /** The identifier of the Amazon DataZone domain. */
    domainIdentifier: string;
    /** The identifier of the subscription request for the subscriptions that you want to list. */
    subscriptionRequestIdentifier?: string;
    /**
     * The status of the subscriptions that you want to list. This is not a required parameter, but
     * if not provided, by default, Amazon DataZone returns only APPROVED subscriptions.
     */
    status?: StatusListSubscriptions;
    /** The identifier of the subscribed listing for the subscriptions that you want to list. */
    subscribedListingId?: string;
    /** The identifier of the owning project. */
    owningProjectId?: string;
    /** The ARN of the owning IAM principal. */
    owningIamPrincipalArn?: string;
    /** The ID of the owning user. */
    owningUserId?: string;
    /** The ID of the owning group. */
    owningGroupId?: string;
    /** The identifier of the project for the subscription's approver. */
    approverProjectId?: string;
    /** Specifies the way in which the results of this action are to be sorted. */
    sortBy?: SortByAmazonDataZoneNotebooksApi;
    /** Specifies the sort order for the results of this action. */
    sortOrder?: SortOrder;
    /**
     * The maximum number of subscriptions to return in a single call to ListSubscriptions. When the
     * number of subscriptions to be listed is greater than the value of MaxResults, the response
     * contains a NextToken value that you can use in a subsequent call to ListSubscriptions to list
     * the next set of Subscriptions.
     */
    maxResults?: number;
    /**
     * When the number of subscriptions is greater than the default value for the MaxResults
     * parameter, or if you explicitly specify a value for MaxResults that is less than the number
     * of subscriptions, the response includes a pagination token named NextToken. You can specify
     * this NextToken value in a subsequent call to ListSubscriptions to list the next set of
     * subscriptions.
     */
    nextToken?: string;
  };

  export class ListSubscriptionsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListSubscriptionsError> = [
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
}
