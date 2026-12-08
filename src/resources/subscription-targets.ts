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
  createSubscriptionTargetOutputSchema,
  type CreateSubscriptionTargetOutput,
} from "../models/create-subscription-target-output.js";
import {
  getSubscriptionTargetOutputSchema,
  type GetSubscriptionTargetOutput,
} from "../models/get-subscription-target-output.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listSubscriptionTargetsOutputSchema,
  type ListSubscriptionTargetsOutput,
} from "../models/list-subscription-targets-output.js";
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
  updateSubscriptionTargetOutputSchema,
  type UpdateSubscriptionTargetOutput,
} from "../models/update-subscription-target-output.js";
import {
  v2DomainsEnvironmentsSubscriptionTargetsIdentifierRequestSchema,
  type V2DomainsEnvironmentsSubscriptionTargetsIdentifierRequest,
} from "../models/v2-domains-environments-subscription-targets-identifier-request.js";
import {
  v2DomainsEnvironmentsSubscriptionTargetsRequestSchema,
  type V2DomainsEnvironmentsSubscriptionTargetsRequest,
} from "../models/v2-domains-environments-subscription-targets-request.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class SubscriptionTargets {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Subscription Target
   *
   * @remarks
   * Creates a subscription target in Amazon DataZone.
   *
   * @returns Success
   *
   * @throws {@link SubscriptionTargets.CreateSubscriptionTargetError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createSubscriptionTarget(
    request: SubscriptionTargets.CreateSubscriptionTargetRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateSubscriptionTargetOutput, SubscriptionTargets.CreateSubscriptionTargetError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/v2/domains/{domainIdentifier}/environments/{environmentIdentifier}/subscription-targets",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() },
          { name: "environmentIdentifier", value: request.environmentIdentifier, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v2DomainsEnvironmentsSubscriptionTargetsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createSubscriptionTargetOutputSchema },
        errorFactory: SubscriptionTargets.CreateSubscriptionTargetError,
      },
      options,
    );
  }

  /**
   * Delete Subscription Target
   *
   * @remarks
   * Deletes a subscription target in Amazon DataZone.
   *
   * @returns Success
   *
   * @throws {@link SubscriptionTargets.DeleteSubscriptionTargetError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteSubscriptionTarget(
    request: SubscriptionTargets.DeleteSubscriptionTargetRequest,
    options?: RequestOptions,
  ): ApiPromise<string, SubscriptionTargets.DeleteSubscriptionTargetError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default(
          "/v2/domains/{domainIdentifier}/environments/{environmentIdentifier}/subscription-targets/{identifier}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() },
          { name: "environmentIdentifier", value: request.environmentIdentifier, schema: s.string() },
          { name: "identifier", value: request.identifier, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: SubscriptionTargets.DeleteSubscriptionTargetError,
      },
      options,
    );
  }

  /**
   * Get Subscription Target
   *
   * @remarks
   * Gets the subscription target in Amazon DataZone.
   *
   * @returns Success
   *
   * @throws {@link SubscriptionTargets.GetSubscriptionTargetError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getSubscriptionTarget(
    request: SubscriptionTargets.GetSubscriptionTargetRequest,
    options?: RequestOptions,
  ): ApiPromise<GetSubscriptionTargetOutput, SubscriptionTargets.GetSubscriptionTargetError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/v2/domains/{domainIdentifier}/environments/{environmentIdentifier}/subscription-targets/{identifier}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() },
          { name: "environmentIdentifier", value: request.environmentIdentifier, schema: s.string() },
          { name: "identifier", value: request.identifier, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getSubscriptionTargetOutputSchema },
        errorFactory: SubscriptionTargets.GetSubscriptionTargetError,
      },
      options,
    );
  }

  /**
   * List Subscription Targets
   *
   * @remarks
   * Lists subscription targets in Amazon DataZone.
   *
   * @returns Success
   *
   * @throws {@link SubscriptionTargets.ListSubscriptionTargetsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listSubscriptionTargets(
    request: SubscriptionTargets.ListSubscriptionTargetsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListSubscriptionTargetsOutput, SubscriptionTargets.ListSubscriptionTargetsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/v2/domains/{domainIdentifier}/environments/{environmentIdentifier}/subscription-targets",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() },
          { name: "environmentIdentifier", value: request.environmentIdentifier, schema: s.string() },
        ],
        query: [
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
        success: { kind: "json", schema: listSubscriptionTargetsOutputSchema },
        errorFactory: SubscriptionTargets.ListSubscriptionTargetsError,
      },
      options,
    );
  }

  /**
   * Update Subscription Target
   *
   * @remarks
   * Updates the specified subscription target in Amazon DataZone.
   *
   * @returns Success
   *
   * @throws {@link SubscriptionTargets.UpdateSubscriptionTargetError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateSubscriptionTarget(
    request: SubscriptionTargets.UpdateSubscriptionTargetRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateSubscriptionTargetOutput, SubscriptionTargets.UpdateSubscriptionTargetError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default(
          "/v2/domains/{domainIdentifier}/environments/{environmentIdentifier}/subscription-targets/{identifier}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() },
          { name: "environmentIdentifier", value: request.environmentIdentifier, schema: s.string() },
          { name: "identifier", value: request.identifier, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v2DomainsEnvironmentsSubscriptionTargetsIdentifierRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateSubscriptionTargetOutputSchema },
        errorFactory: SubscriptionTargets.UpdateSubscriptionTargetError,
      },
      options,
    );
  }
}

export namespace SubscriptionTargets {
  export type CreateSubscriptionTargetRequest = {
    /** The ID of the Amazon DataZone domain in which subscription target is created. */
    domainIdentifier: string;
    /** The ID of the environment in which subscription target is created. */
    environmentIdentifier: string;
    body?: V2DomainsEnvironmentsSubscriptionTargetsRequest;
  };

  export class CreateSubscriptionTargetError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateSubscriptionTargetError> = [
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

  export type DeleteSubscriptionTargetRequest = {
    /** The ID of the Amazon DataZone domain in which the subscription target is deleted. */
    domainIdentifier: string;
    /** The ID of the Amazon DataZone environment in which the subscription target is deleted. */
    environmentIdentifier: string;
    /** The ID of the subscription target that is deleted. */
    identifier: string;
  };

  export class DeleteSubscriptionTargetError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteSubscriptionTargetError> = [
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

  export type GetSubscriptionTargetRequest = {
    /** The ID of the Amazon DataZone domain in which the subscription target exists. */
    domainIdentifier: string;
    /** The ID of the environment associated with the subscription target. */
    environmentIdentifier: string;
    /** The ID of the subscription target. */
    identifier: string;
  };

  export class GetSubscriptionTargetError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetSubscriptionTargetError> = [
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

  export type ListSubscriptionTargetsRequest = {
    /** The identifier of the Amazon DataZone domain where you want to list subscription targets. */
    domainIdentifier: string;
    /** The identifier of the environment where you want to list subscription targets. */
    environmentIdentifier: string;
    /** Specifies the way in which the results of this action are to be sorted. */
    sortBy?: SortByAmazonDataZoneNotebooksApi;
    /** Specifies the sort order for the results of this action. */
    sortOrder?: SortOrder;
    /**
     * The maximum number of subscription targets to return in a single call to
     * ListSubscriptionTargets. When the number of subscription targets to be listed is greater than
     * the value of MaxResults, the response contains a NextToken value that you can use in a
     * subsequent call to ListSubscriptionTargets to list the next set of subscription targets.
     */
    maxResults?: number;
    /**
     * When the number of subscription targets is greater than the default value for the MaxResults
     * parameter, or if you explicitly specify a value for MaxResults that is less than the number
     * of subscription targets, the response includes a pagination token named NextToken. You can
     * specify this NextToken value in a subsequent call to ListSubscriptionTargets to list the next
     * set of subscription targets.
     */
    nextToken?: string;
  };

  export class ListSubscriptionTargetsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListSubscriptionTargetsError> = [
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

  export type UpdateSubscriptionTargetRequest = {
    /**
     * The identifier of the Amazon DataZone domain in which a subscription target is to be updated.
     */
    domainIdentifier: string;
    /** The identifier of the environment in which a subscription target is to be updated. */
    environmentIdentifier: string;
    /** Identifier of the subscription target that is to be updated. */
    identifier: string;
    body?: V2DomainsEnvironmentsSubscriptionTargetsIdentifierRequest;
  };

  export class UpdateSubscriptionTargetError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateSubscriptionTargetError> = [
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
