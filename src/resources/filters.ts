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
  createAssetFilterOutputSchema,
  type CreateAssetFilterOutput,
} from "../models/create-asset-filter-output.js";
import { getAssetFilterOutputSchema, type GetAssetFilterOutput } from "../models/get-asset-filter-output.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listAssetFiltersOutputSchema,
  type ListAssetFiltersOutput,
} from "../models/list-asset-filters-output.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import {
  statusListAssetFiltersSchema,
  type StatusListAssetFilters,
} from "../models/status-list-asset-filters.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { unauthorizedExceptionSchema, type UnauthorizedException } from "../models/unauthorized-exception.js";
import {
  updateAssetFilterOutputSchema,
  type UpdateAssetFilterOutput,
} from "../models/update-asset-filter-output.js";
import {
  v2DomainsAssetsFiltersIdentifierRequestSchema,
  type V2DomainsAssetsFiltersIdentifierRequest,
} from "../models/v2-domains-assets-filters-identifier-request.js";
import {
  v2DomainsAssetsFiltersRequestSchema,
  type V2DomainsAssetsFiltersRequest,
} from "../models/v2-domains-assets-filters-request.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Filters {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Asset Filter
   *
   * @remarks
   * Creates a data asset filter. Asset filters provide a sophisticated way to create controlled
   * views of data assets by selecting specific columns or applying row-level filters. This
   * capability is crucial for organizations that need to share data while maintaining security and
   * privacy controls. For example, your database might be filtered to show only non-PII fields to
   * certain users, or sales data might be filtered by region for different regional teams. Asset
   * filters enable fine-grained access control while maintaining a single source of truth.
   * Prerequisites: A valid domain (--domain-identifier) must exist. A data asset
   * (--asset-identifier) must already be created under that domain. The asset must have the
   * referenced columns available in its schema for column-based filtering. You cannot specify both
   * (columnConfiguration, rowConfiguration)at the same time.
   *
   * @returns Success
   *
   * @throws {@link Filters.CreateAssetFilterError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createAssetFilter(
    request: Filters.CreateAssetFilterRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateAssetFilterOutput, Filters.CreateAssetFilterError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v2/domains/{domainIdentifier}/assets/{assetIdentifier}/filters"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() },
          { name: "assetIdentifier", value: request.assetIdentifier, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v2DomainsAssetsFiltersRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createAssetFilterOutputSchema },
        errorFactory: Filters.CreateAssetFilterError,
      },
      options,
    );
  }

  /**
   * Delete Asset Filter
   *
   * @remarks
   * Deletes an asset filter. Prerequisites: The asset filter must exist. The domain and asset must
   * not have been deleted. Ensure the --identifier refers to a valid filter ID.
   *
   * @returns Success
   *
   * @throws {@link Filters.DeleteAssetFilterError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteAssetFilter(
    request: Filters.DeleteAssetFilterRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Filters.DeleteAssetFilterError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default(
          "/v2/domains/{domainIdentifier}/assets/{assetIdentifier}/filters/{identifier}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() },
          { name: "assetIdentifier", value: request.assetIdentifier, schema: s.string() },
          { name: "identifier", value: request.identifier, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Filters.DeleteAssetFilterError,
      },
      options,
    );
  }

  /**
   * Get Asset Filter
   *
   * @remarks
   * Gets an asset filter. Prerequisites: Domain (--domain-identifier), asset (--asset-identifier),
   * and filter (--identifier) must all exist. The asset filter should not have been deleted. The
   * asset must still exist (since the filter is linked to it).
   *
   * @returns Success
   *
   * @throws {@link Filters.GetAssetFilterError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getAssetFilter(
    request: Filters.GetAssetFilterRequest,
    options?: RequestOptions,
  ): ApiPromise<GetAssetFilterOutput, Filters.GetAssetFilterError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/v2/domains/{domainIdentifier}/assets/{assetIdentifier}/filters/{identifier}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() },
          { name: "assetIdentifier", value: request.assetIdentifier, schema: s.string() },
          { name: "identifier", value: request.identifier, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getAssetFilterOutputSchema },
        errorFactory: Filters.GetAssetFilterError,
      },
      options,
    );
  }

  /**
   * List Asset Filters
   *
   * @remarks
   * Lists asset filters. Prerequisites: A valid domain and asset must exist. The asset must have at
   * least one filter created to return results.
   *
   * @returns Success
   *
   * @throws {@link Filters.ListAssetFiltersError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listAssetFilters(
    request: Filters.ListAssetFiltersRequest,
    options?: RequestOptions,
  ): ApiPromise<ListAssetFiltersOutput, Filters.ListAssetFiltersError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/domains/{domainIdentifier}/assets/{assetIdentifier}/filters"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() },
          { name: "assetIdentifier", value: request.assetIdentifier, schema: s.string() },
        ],
        query: [
          {
            name: "status",
            value: request.status,
            schema: s.optional(s.lazy(() => statusListAssetFiltersSchema)),
          },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listAssetFiltersOutputSchema },
        errorFactory: Filters.ListAssetFiltersError,
      },
      options,
    );
  }

  /**
   * Update Asset Filter
   *
   * @remarks
   * Updates an asset filter. Prerequisites: The domain, asset, and asset filter identifier must all
   * exist. The asset must contain the columns being referenced in the update. If applying a row
   * filter, ensure the column referenced in the expression exists in the asset schema.
   *
   * @returns Success
   *
   * @throws {@link Filters.UpdateAssetFilterError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateAssetFilter(
    request: Filters.UpdateAssetFilterRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateAssetFilterOutput, Filters.UpdateAssetFilterError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default(
          "/v2/domains/{domainIdentifier}/assets/{assetIdentifier}/filters/{identifier}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() },
          { name: "assetIdentifier", value: request.assetIdentifier, schema: s.string() },
          { name: "identifier", value: request.identifier, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v2DomainsAssetsFiltersIdentifierRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateAssetFilterOutputSchema },
        errorFactory: Filters.UpdateAssetFilterError,
      },
      options,
    );
  }
}

export namespace Filters {
  export type CreateAssetFilterRequest = {
    /** The ID of the domain in which you want to create an asset filter. */
    domainIdentifier: string;
    /** The ID of the data asset. */
    assetIdentifier: string;
    body?: V2DomainsAssetsFiltersRequest;
  };

  export class CreateAssetFilterError extends ApiError {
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

    static readonly errors: ErrorDecoders<CreateAssetFilterError> = [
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

  export type DeleteAssetFilterRequest = {
    /** The ID of the domain where you want to delete an asset filter. */
    domainIdentifier: string;
    /** The ID of the data asset. */
    assetIdentifier: string;
    /** The ID of the asset filter that you want to delete. */
    identifier: string;
  };

  export class DeleteAssetFilterError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteAssetFilterError> = [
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

  export type GetAssetFilterRequest = {
    /** The ID of the domain where you want to get an asset filter. */
    domainIdentifier: string;
    /** The ID of the data asset. */
    assetIdentifier: string;
    /** The ID of the asset filter. */
    identifier: string;
  };

  export class GetAssetFilterError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetAssetFilterError> = [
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

  export type ListAssetFiltersRequest = {
    /** The ID of the domain where you want to list asset filters. */
    domainIdentifier: string;
    /** The ID of the data asset. */
    assetIdentifier: string;
    /** The status of the asset filter. */
    status?: StatusListAssetFilters;
    /**
     * When the number of asset filters is greater than the default value for the MaxResults
     * parameter, or if you explicitly specify a value for MaxResults that is less than the number
     * of asset filters, the response includes a pagination token named NextToken. You can specify
     * this NextToken value in a subsequent call to ListAssetFilters to list the next set of asset
     * filters.
     */
    nextToken?: string;
    /**
     * The maximum number of asset filters to return in a single call to ListAssetFilters. When the
     * number of asset filters to be listed is greater than the value of MaxResults, the response
     * contains a NextToken value that you can use in a subsequent call to ListAssetFilters to list
     * the next set of asset filters.
     */
    maxResults?: number;
  };

  export class ListAssetFiltersError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListAssetFiltersError> = [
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

  export type UpdateAssetFilterRequest = {
    /** The ID of the domain where you want to update an asset filter. */
    domainIdentifier: string;
    /** The ID of the data asset. */
    assetIdentifier: string;
    /** The ID of the asset filter. */
    identifier: string;
    body?: V2DomainsAssetsFiltersIdentifierRequest;
  };

  export class UpdateAssetFilterError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateAssetFilterError> = [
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
