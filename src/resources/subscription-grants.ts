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
  createSubscriptionGrantOutputSchema,
  type CreateSubscriptionGrantOutput,
} from "../models/create-subscription-grant-output.js";
import {
  deleteSubscriptionGrantOutputSchema,
  type DeleteSubscriptionGrantOutput,
} from "../models/delete-subscription-grant-output.js";
import {
  getSubscriptionGrantOutputSchema,
  type GetSubscriptionGrantOutput,
} from "../models/get-subscription-grant-output.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listSubscriptionGrantsOutputSchema,
  type ListSubscriptionGrantsOutput,
} from "../models/list-subscription-grants-output.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  sortByAmazonDataZoneNotebooksApiSchema,
  type SortByAmazonDataZoneNotebooksApi,
} from "../models/sort-by-amazon-data-zone-notebooks-api.js";
import { sortOrderSchema, type SortOrder } from "../models/sort-order.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { unauthorizedExceptionSchema, type UnauthorizedException } from "../models/unauthorized-exception.js";
import {
  v2DomainsSubscriptionGrantsRequestSchema,
  type V2DomainsSubscriptionGrantsRequest,
} from "../models/v2-domains-subscription-grants-request.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class SubscriptionGrants {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Subscription Grant
   *
   * @remarks
   * Creates a subsscription grant in Amazon DataZone.
   *
   * @returns Success
   *
   * @throws {@link SubscriptionGrants.CreateSubscriptionGrantError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createSubscriptionGrant(
    request: SubscriptionGrants.CreateSubscriptionGrantRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateSubscriptionGrantOutput, SubscriptionGrants.CreateSubscriptionGrantError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v2/domains/{domainIdentifier}/subscription-grants"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v2DomainsSubscriptionGrantsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createSubscriptionGrantOutputSchema },
        errorFactory: SubscriptionGrants.CreateSubscriptionGrantError,
      },
      options,
    );
  }

  /**
   * Delete Subscription Grant
   *
   * @remarks
   * Deletes and subscription grant in Amazon DataZone.
   *
   * @returns Success
   *
   * @throws {@link SubscriptionGrants.DeleteSubscriptionGrantError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteSubscriptionGrant(
    request: SubscriptionGrants.DeleteSubscriptionGrantRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteSubscriptionGrantOutput, SubscriptionGrants.DeleteSubscriptionGrantError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/v2/domains/{domainIdentifier}/subscription-grants/{identifier}"),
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
        success: { kind: "json", schema: deleteSubscriptionGrantOutputSchema },
        errorFactory: SubscriptionGrants.DeleteSubscriptionGrantError,
      },
      options,
    );
  }

  /**
   * Get Subscription Grant
   *
   * @remarks
   * Gets the subscription grant in Amazon DataZone.
   *
   * @returns Success
   *
   * @throws {@link SubscriptionGrants.GetSubscriptionGrantError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getSubscriptionGrant(
    request: SubscriptionGrants.GetSubscriptionGrantRequest,
    options?: RequestOptions,
  ): ApiPromise<GetSubscriptionGrantOutput, SubscriptionGrants.GetSubscriptionGrantError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/domains/{domainIdentifier}/subscription-grants/{identifier}"),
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
        success: { kind: "json", schema: getSubscriptionGrantOutputSchema },
        errorFactory: SubscriptionGrants.GetSubscriptionGrantError,
      },
      options,
    );
  }

  /**
   * List Subscription Grants
   *
   * @remarks
   * Lists subscription grants.
   *
   * @returns Success
   *
   * @throws {@link SubscriptionGrants.ListSubscriptionGrantsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listSubscriptionGrants(
    request: SubscriptionGrants.ListSubscriptionGrantsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListSubscriptionGrantsOutput, SubscriptionGrants.ListSubscriptionGrantsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/domains/{domainIdentifier}/subscription-grants"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() }],
        query: [
          { name: "environmentId", value: request.environmentId, schema: s.optional(s.string()) },
          {
            name: "subscriptionTargetId",
            value: request.subscriptionTargetId,
            schema: s.optional(s.string()),
          },
          { name: "subscribedListingId", value: request.subscribedListingId, schema: s.optional(s.string()) },
          { name: "subscriptionId", value: request.subscriptionId, schema: s.optional(s.string()) },
          { name: "owningProjectId", value: request.owningProjectId, schema: s.optional(s.string()) },
          {
            name: "owningIamPrincipalArn",
            value: request.owningIamPrincipalArn,
            schema: s.optional(s.string()),
          },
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
        success: { kind: "json", schema: listSubscriptionGrantsOutputSchema },
        errorFactory: SubscriptionGrants.ListSubscriptionGrantsError,
      },
      options,
    );
  }
}

export namespace SubscriptionGrants {
  export type CreateSubscriptionGrantRequest = {
    /** The ID of the Amazon DataZone domain in which the subscription grant is created. */
    domainIdentifier: string;
    body?: V2DomainsSubscriptionGrantsRequest;
  };

  export class CreateSubscriptionGrantError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateSubscriptionGrantError> = [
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

  export type DeleteSubscriptionGrantRequest = {
    /** The ID of the Amazon DataZone domain where the subscription grant is deleted. */
    domainIdentifier: string;
    /** The ID of the subscription grant that is deleted. */
    identifier: string;
  };

  export class DeleteSubscriptionGrantError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteSubscriptionGrantError> = [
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

  export type GetSubscriptionGrantRequest = {
    /** The ID of the Amazon DataZone domain in which the subscription grant exists. */
    domainIdentifier: string;
    /** The ID of the subscription grant. */
    identifier: string;
  };

  export class GetSubscriptionGrantError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetSubscriptionGrantError> = [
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

  export type ListSubscriptionGrantsRequest = {
    /** The identifier of the Amazon DataZone domain. */
    domainIdentifier: string;
    /** The identifier of the Amazon DataZone environment. */
    environmentId?: string;
    /** The identifier of the subscription target. */
    subscriptionTargetId?: string;
    /** The identifier of the subscribed listing. */
    subscribedListingId?: string;
    /** The identifier of the subscription. */
    subscriptionId?: string;
    /** The ID of the owning project of the subscription grants. */
    owningProjectId?: string;
    /** The ARN of the owning IAM principal. */
    owningIamPrincipalArn?: string;
    /** The ID of the owning user. */
    owningUserId?: string;
    /** The ID of the owning group. */
    owningGroupId?: string;
    /** Specifies the way of sorting the results of this action. */
    sortBy?: SortByAmazonDataZoneNotebooksApi;
    /** Specifies the sort order of this action. */
    sortOrder?: SortOrder;
    /**
     * The maximum number of subscription grants to return in a single call to
     * ListSubscriptionGrants. When the number of subscription grants to be listed is greater than
     * the value of MaxResults, the response contains a NextToken value that you can use in a
     * subsequent call to ListSubscriptionGrants to list the next set of subscription grants.
     */
    maxResults?: number;
    /**
     * When the number of subscription grants is greater than the default value for the MaxResults
     * parameter, or if you explicitly specify a value for MaxResults that is less than the number
     * of subscription grants, the response includes a pagination token named NextToken. You can
     * specify this NextToken value in a subsequent call to ListSubscriptionGrants to list the next
     * set of subscription grants.
     */
    nextToken?: string;
  };

  export class ListSubscriptionGrantsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListSubscriptionGrantsError> = [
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
