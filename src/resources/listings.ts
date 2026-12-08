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
  createListingChangeSetOutputSchema,
  type CreateListingChangeSetOutput,
} from "../models/create-listing-change-set-output.js";
import { getListingOutputSchema, type GetListingOutput } from "../models/get-listing-output.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import { searchListingsOutputSchema, type SearchListingsOutput } from "../models/search-listings-output.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { unauthorizedExceptionSchema, type UnauthorizedException } from "../models/unauthorized-exception.js";
import {
  v2DomainsListingsChangeSetRequestSchema,
  type V2DomainsListingsChangeSetRequest,
} from "../models/v2-domains-listings-change-set-request.js";
import {
  v2DomainsListingsSearchRequestSchema,
  type V2DomainsListingsSearchRequest,
} from "../models/v2-domains-listings-search-request.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Listings {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Listing Change Set
   *
   * @remarks
   * Publishes a listing (a record of an asset at a given time) or removes a listing from the
   * catalog.
   *
   * @returns Success
   *
   * @throws {@link Listings.CreateListingChangeSetError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createListingChangeSet(
    request: Listings.CreateListingChangeSetRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateListingChangeSetOutput, Listings.CreateListingChangeSetError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v2/domains/{domainIdentifier}/listings/change-set"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v2DomainsListingsChangeSetRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createListingChangeSetOutputSchema },
        errorFactory: Listings.CreateListingChangeSetError,
      },
      options,
    );
  }

  /**
   * Delete Listing
   *
   * @remarks
   * Deletes a listing (a record of an asset at a given time).
   *
   * @returns Success
   *
   * @throws {@link Listings.DeleteListingError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteListing(
    request: Listings.DeleteListingRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Listings.DeleteListingError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/v2/domains/{domainIdentifier}/listings/{identifier}"),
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
        errorFactory: Listings.DeleteListingError,
      },
      options,
    );
  }

  /**
   * Get Listing
   *
   * @remarks
   * Gets a listing (a record of an asset at a given time). If you specify a listing version, only
   * details that are specific to that version are returned.
   *
   * @returns Success
   *
   * @throws {@link Listings.GetListingError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getListing(
    request: Listings.GetListingRequest,
    options?: RequestOptions,
  ): ApiPromise<GetListingOutput, Listings.GetListingError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/domains/{domainIdentifier}/listings/{identifier}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() },
          { name: "identifier", value: request.identifier, schema: s.string() },
        ],
        query: [{ name: "listingRevision", value: request.listingRevision, schema: s.optional(s.string()) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getListingOutputSchema },
        errorFactory: Listings.GetListingError,
      },
      options,
    );
  }

  /**
   * Search Listings
   *
   * @remarks
   * Searches listings in Amazon DataZone. SearchListings is a powerful capability that enables
   * users to discover and explore published assets and data products across their organization. It
   * provides both basic and advanced search functionality, allowing users to find resources based
   * on names, descriptions, metadata, and other attributes. SearchListings also supports filtering
   * using various criteria such as creation date, owner, or status. This API is essential for
   * making the wealth of data resources in an organization discoverable and usable, helping users
   * find the right data for their needs quickly and efficiently. SearchListings returns results in
   * a paginated format. When the result set is large, the response will include a nextToken, which
   * can be used to retrieve the next page of results. The SearchListings API gives users
   * flexibility in specifying what kind of search is run. To run a standard free-text search, the
   * searchText parameter must be supplied. By default, all searchable fields are indexed for
   * semantic search and will return semantic matches for SearchListings queries. To prevent
   * semantic search indexing for a custom form attribute, see the CreateFormType API documentation.
   *
   * @returns Success
   *
   * @throws {@link Listings.SearchListingsError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  searchListings(
    request: Listings.SearchListingsRequest,
    options?: RequestOptions,
  ): ApiPromise<SearchListingsOutput, Listings.SearchListingsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v2/domains/{domainIdentifier}/listings/search"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v2DomainsListingsSearchRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: searchListingsOutputSchema },
        errorFactory: Listings.SearchListingsError,
      },
      options,
    );
  }
}

export namespace Listings {
  export type CreateListingChangeSetRequest = {
    /** The ID of the Amazon DataZone domain. */
    domainIdentifier: string;
    body?: V2DomainsListingsChangeSetRequest;
  };

  export class CreateListingChangeSetError extends ApiError {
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

    static readonly errors: ErrorDecoders<CreateListingChangeSetError> = [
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

  export type DeleteListingRequest = {
    /** The ID of the Amazon DataZone domain. */
    domainIdentifier: string;
    /** The ID of the listing to be deleted. */
    identifier: string;
  };

  export class DeleteListingError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteListingError> = [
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

  export type GetListingRequest = {
    /** The ID of the Amazon DataZone domain. */
    domainIdentifier: string;
    /** The ID of the listing. */
    identifier: string;
    /** The revision of the listing. */
    listingRevision?: string;
  };

  export class GetListingError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetListingError> = [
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

  export type SearchListingsRequest = {
    /** The identifier of the domain in which to search listings. */
    domainIdentifier: string;
    body?: V2DomainsListingsSearchRequest;
  };

  export class SearchListingsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<SearchListingsError> = [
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
}
