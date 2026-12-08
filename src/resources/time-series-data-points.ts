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
  entityTypeVariantEbmuhkSchema,
  type EntityTypeVariantEbmuhk,
} from "../models/entity-type-variant-ebmuhk.js";
import {
  getTimeSeriesDataPointOutputSchema,
  type GetTimeSeriesDataPointOutput,
} from "../models/get-time-series-data-point-output.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listTimeSeriesDataPointsOutputSchema,
  type ListTimeSeriesDataPointsOutput,
} from "../models/list-time-series-data-points-output.js";
import {
  postTimeSeriesDataPointsOutputSchema,
  type PostTimeSeriesDataPointsOutput,
} from "../models/post-time-series-data-points-output.js";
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
  v2DomainsEntitiesEntityIdentifierTimeSeriesDataPointsRequestSchema,
  type V2DomainsEntitiesEntityIdentifierTimeSeriesDataPointsRequest,
} from "../models/v2-domains-entities-entity-identifier-time-series-data-points-request.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class TimeSeriesDataPoints {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete Time Series Data Points
   *
   * @remarks
   * Deletes the specified time series form for the specified asset.
   *
   * @returns Success
   *
   * @throws {@link TimeSeriesDataPoints.DeleteTimeSeriesDataPointsError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteTimeSeriesDataPoints(
    request: TimeSeriesDataPoints.DeleteTimeSeriesDataPointsRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, TimeSeriesDataPoints.DeleteTimeSeriesDataPointsError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default(
          "/v2/domains/{domainIdentifier}/entities/{entityType}/{entityIdentifier}/time-series-data-points",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() },
          { name: "entityIdentifier", value: request.entityIdentifier, schema: s.string() },
          { name: "entityType", value: request.entityType, schema: entityTypeVariantEbmuhkSchema },
        ],
        query: [
          { name: "formName", value: request.formName, schema: s.string() },
          { name: "clientToken", value: request.clientToken, schema: s.optional(s.string()) },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: TimeSeriesDataPoints.DeleteTimeSeriesDataPointsError,
      },
      options,
    );
  }

  /**
   * Get Time Series Data Point
   *
   * @remarks
   * Gets the existing data point for the asset.
   *
   * @returns Success
   *
   * @throws {@link TimeSeriesDataPoints.GetTimeSeriesDataPointError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getTimeSeriesDataPoint(
    request: TimeSeriesDataPoints.GetTimeSeriesDataPointRequest,
    options?: RequestOptions,
  ): ApiPromise<GetTimeSeriesDataPointOutput, TimeSeriesDataPoints.GetTimeSeriesDataPointError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/v2/domains/{domainIdentifier}/entities/{entityType}/{entityIdentifier}/time-series-data-points/{identifier}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() },
          { name: "entityIdentifier", value: request.entityIdentifier, schema: s.string() },
          { name: "entityType", value: request.entityType, schema: entityTypeVariantEbmuhkSchema },
          { name: "identifier", value: request.identifier, schema: s.string() },
        ],
        query: [{ name: "formName", value: request.formName, schema: s.string() }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getTimeSeriesDataPointOutputSchema },
        errorFactory: TimeSeriesDataPoints.GetTimeSeriesDataPointError,
      },
      options,
    );
  }

  /**
   * List Time Series Data Points
   *
   * @remarks
   * Lists time series data points.
   *
   * @returns Success
   *
   * @throws {@link TimeSeriesDataPoints.ListTimeSeriesDataPointsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listTimeSeriesDataPoints(
    request: TimeSeriesDataPoints.ListTimeSeriesDataPointsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListTimeSeriesDataPointsOutput, TimeSeriesDataPoints.ListTimeSeriesDataPointsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/v2/domains/{domainIdentifier}/entities/{entityType}/{entityIdentifier}/time-series-data-points",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() },
          { name: "entityIdentifier", value: request.entityIdentifier, schema: s.string() },
          { name: "entityType", value: request.entityType, schema: entityTypeVariantEbmuhkSchema },
        ],
        query: [
          { name: "formName", value: request.formName, schema: s.string() },
          { name: "startedAt", value: request.startedAt, schema: s.optional(s.string()) },
          { name: "endedAt", value: request.endedAt, schema: s.optional(s.string()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listTimeSeriesDataPointsOutputSchema },
        errorFactory: TimeSeriesDataPoints.ListTimeSeriesDataPointsError,
      },
      options,
    );
  }

  /**
   * Post Time Series Data Points
   *
   * @remarks
   * Posts time series data points to Amazon DataZone for the specified asset.
   *
   * @returns Success
   *
   * @throws {@link TimeSeriesDataPoints.PostTimeSeriesDataPointsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  postTimeSeriesDataPoints(
    request: TimeSeriesDataPoints.PostTimeSeriesDataPointsRequest,
    options?: RequestOptions,
  ): ApiPromise<PostTimeSeriesDataPointsOutput, TimeSeriesDataPoints.PostTimeSeriesDataPointsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/v2/domains/{domainIdentifier}/entities/{entityType}/{entityIdentifier}/time-series-data-points",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() },
          { name: "entityIdentifier", value: request.entityIdentifier, schema: s.string() },
          { name: "entityType", value: request.entityType, schema: entityTypeVariantEbmuhkSchema },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(
            s.lazy(() => v2DomainsEntitiesEntityIdentifierTimeSeriesDataPointsRequestSchema),
          ),
        },
      },
      {
        success: { kind: "json", schema: postTimeSeriesDataPointsOutputSchema },
        errorFactory: TimeSeriesDataPoints.PostTimeSeriesDataPointsError,
      },
      options,
    );
  }
}

export namespace TimeSeriesDataPoints {
  export type DeleteTimeSeriesDataPointsRequest = {
    /**
     * The ID of the Amazon DataZone domain that houses the asset for which you want to delete a
     * time series form.
     */
    domainIdentifier: string;
    /** The ID of the asset for which you want to delete a time series form. */
    entityIdentifier: string;
    /** The type of the asset for which you want to delete a time series form. */
    entityType: EntityTypeVariantEbmuhk;
    /** The name of the time series form that you want to delete. */
    formName: string;
    /**
     * A unique, case-sensitive identifier to ensure idempotency of the request. This field is
     * automatically populated if not provided.
     */
    clientToken?: string;
  };

  export class DeleteTimeSeriesDataPointsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteTimeSeriesDataPointsError> = [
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

  export type GetTimeSeriesDataPointRequest = {
    /**
     * The ID of the Amazon DataZone domain that houses the asset for which you want to get the data
     * point.
     */
    domainIdentifier: string;
    /** The ID of the asset for which you want to get the data point. */
    entityIdentifier: string;
    /** The type of the asset for which you want to get the data point. */
    entityType: EntityTypeVariantEbmuhk;
    /** The ID of the data point that you want to get. */
    identifier: string;
    /** The name of the time series form that houses the data point that you want to get. */
    formName: string;
  };

  export class GetTimeSeriesDataPointError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetTimeSeriesDataPointError> = [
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

  export type ListTimeSeriesDataPointsRequest = {
    /**
     * The ID of the Amazon DataZone domain that houses the assets for which you want to list time
     * series data points.
     */
    domainIdentifier: string;
    /** The ID of the asset for which you want to list data points. */
    entityIdentifier: string;
    /** The type of the asset for which you want to list data points. */
    entityType: EntityTypeVariantEbmuhk;
    /** The name of the time series data points form. */
    formName: string;
    /** The timestamp at which the data points that you want to list started. */
    startedAt?: string;
    /** The timestamp at which the data points that you wanted to list ended. */
    endedAt?: string;
    /**
     * When the number of data points is greater than the default value for the MaxResults
     * parameter, or if you explicitly specify a value for MaxResults that is less than the number
     * of data points, the response includes a pagination token named NextToken. You can specify
     * this NextToken value in a subsequent call to ListTimeSeriesDataPoints to list the next set of
     * data points.
     */
    nextToken?: string;
    /**
     * The maximum number of data points to return in a single call to ListTimeSeriesDataPoints.
     * When the number of data points to be listed is greater than the value of MaxResults, the
     * response contains a NextToken value that you can use in a subsequent call to
     * ListTimeSeriesDataPoints to list the next set of data points.
     */
    maxResults?: number;
  };

  export class ListTimeSeriesDataPointsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListTimeSeriesDataPointsError> = [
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

  export type PostTimeSeriesDataPointsRequest = {
    /** The ID of the Amazon DataZone domain in which you want to post time series data points. */
    domainIdentifier: string;
    /** The ID of the asset for which you want to post time series data points. */
    entityIdentifier: string;
    /** The type of the asset for which you want to post data points. */
    entityType: EntityTypeVariantEbmuhk;
    body?: V2DomainsEntitiesEntityIdentifierTimeSeriesDataPointsRequest;
  };

  export class PostTimeSeriesDataPointsError extends ApiError {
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

    static readonly errors: ErrorDecoders<PostTimeSeriesDataPointsError> = [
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
