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
  createAssetRevisionOutputSchema,
  type CreateAssetRevisionOutput,
} from "../models/create-asset-revision-output.js";
import {
  createDataProductRevisionOutputSchema,
  type CreateDataProductRevisionOutput,
} from "../models/create-data-product-revision-output.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listAssetRevisionsOutputSchema,
  type ListAssetRevisionsOutput,
} from "../models/list-asset-revisions-output.js";
import {
  listDataProductRevisionsOutputSchema,
  type ListDataProductRevisionsOutput,
} from "../models/list-data-product-revisions-output.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { unauthorizedExceptionSchema, type UnauthorizedException } from "../models/unauthorized-exception.js";
import {
  v2DomainsAssetsRevisionsRequestSchema,
  type V2DomainsAssetsRevisionsRequest,
} from "../models/v2-domains-assets-revisions-request.js";
import {
  v2DomainsDataProductsRevisionsRequestSchema,
  type V2DomainsDataProductsRevisionsRequest,
} from "../models/v2-domains-data-products-revisions-request.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Revisions {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Asset Revision
   *
   * @remarks
   * Creates a revision of the asset. Asset revisions represent new versions of existing assets,
   * capturing changes to either the underlying data or its metadata. They maintain a historical
   * record of how assets evolve over time, who made changes, and when those changes occurred. This
   * versioning capability is crucial for governance and compliance, allowing organizations to track
   * changes, understand their impact, and roll back if necessary. Prerequisites: Asset must already
   * exist in the domain with identifier. formsInput is required when asset has the form type.
   * typeRevision should be the latest version of form type. The form content must include all
   * required fields (e.g., bucketArn for S3ObjectCollectionForm). The owning project of the
   * original asset must still exist and be active. User must have write access to the project and
   * domain.
   *
   * @returns Success
   *
   * @throws {@link Revisions.CreateAssetRevisionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createAssetRevision(
    request: Revisions.CreateAssetRevisionRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateAssetRevisionOutput, Revisions.CreateAssetRevisionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v2/domains/{domainIdentifier}/assets/{identifier}/revisions"),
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
          schema: s.optional(s.lazy(() => v2DomainsAssetsRevisionsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createAssetRevisionOutputSchema },
        errorFactory: Revisions.CreateAssetRevisionError,
      },
      options,
    );
  }

  /**
   * Create Data Product Revision
   *
   * @remarks
   * Creates a data product revision. Prerequisites: The original data product must exist in the
   * given domain. User must have permissions on the data product. The domain must be valid and
   * accessible. The new revision name must comply with naming constraints (if required).
   *
   * @returns Success
   *
   * @throws {@link Revisions.CreateDataProductRevisionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createDataProductRevision(
    request: Revisions.CreateDataProductRevisionRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateDataProductRevisionOutput, Revisions.CreateDataProductRevisionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/v2/domains/{domainIdentifier}/data-products/{identifier}/revisions",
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
          schema: s.optional(s.lazy(() => v2DomainsDataProductsRevisionsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createDataProductRevisionOutputSchema },
        errorFactory: Revisions.CreateDataProductRevisionError,
      },
      options,
    );
  }

  /**
   * List Asset Revisions
   *
   * @remarks
   * Lists the revisions for the asset. Prerequisites: The asset must exist in the domain. There
   * must be at least one revision of the asset (which happens automatically after creation). The
   * domain must be valid and active. User must have permissions on the asset and domain.
   *
   * @returns Success
   *
   * @throws {@link Revisions.ListAssetRevisionsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listAssetRevisions(
    request: Revisions.ListAssetRevisionsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListAssetRevisionsOutput, Revisions.ListAssetRevisionsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/domains/{domainIdentifier}/assets/{identifier}/revisions"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() },
          { name: "identifier", value: request.identifier, schema: s.string() },
        ],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listAssetRevisionsOutputSchema },
        errorFactory: Revisions.ListAssetRevisionsError,
      },
      options,
    );
  }

  /**
   * List Data Product Revisions
   *
   * @remarks
   * Lists data product revisions. Prerequisites: The data product ID must exist within the domain.
   * User must have view permissions on the data product. The domain must be in a valid and
   * accessible state.
   *
   * @returns Success
   *
   * @throws {@link Revisions.ListDataProductRevisionsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listDataProductRevisions(
    request: Revisions.ListDataProductRevisionsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListDataProductRevisionsOutput, Revisions.ListDataProductRevisionsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/v2/domains/{domainIdentifier}/data-products/{identifier}/revisions",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() },
          { name: "identifier", value: request.identifier, schema: s.string() },
        ],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listDataProductRevisionsOutputSchema },
        errorFactory: Revisions.ListDataProductRevisionsError,
      },
      options,
    );
  }
}

export namespace Revisions {
  export type CreateAssetRevisionRequest = {
    /** The unique identifier of the domain where the asset is being revised. */
    domainIdentifier: string;
    /** The identifier of the asset. */
    identifier: string;
    body?: V2DomainsAssetsRevisionsRequest;
  };

  export class CreateAssetRevisionError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateAssetRevisionError> = [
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

  export type CreateDataProductRevisionRequest = {
    /** The ID of the domain where the data product revision is created. */
    domainIdentifier: string;
    /** The ID of the data product revision. */
    identifier: string;
    body?: V2DomainsDataProductsRevisionsRequest;
  };

  export class CreateDataProductRevisionError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateDataProductRevisionError> = [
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

  export type ListAssetRevisionsRequest = {
    /** The identifier of the domain. */
    domainIdentifier: string;
    /** The identifier of the asset. */
    identifier: string;
    /**
     * When the number of revisions is greater than the default value for the MaxResults parameter,
     * or if you explicitly specify a value for MaxResults that is less than the number of
     * revisions, the response includes a pagination token named NextToken. You can specify this
     * NextToken value in a subsequent call to ListAssetRevisions to list the next set of revisions.
     */
    nextToken?: string;
    /**
     * The maximum number of revisions to return in a single call to ListAssetRevisions. When the
     * number of revisions to be listed is greater than the value of MaxResults, the response
     * contains a NextToken value that you can use in a subsequent call to ListAssetRevisions to
     * list the next set of revisions.
     */
    maxResults?: number;
  };

  export class ListAssetRevisionsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListAssetRevisionsError> = [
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

  export type ListDataProductRevisionsRequest = {
    /** The ID of the domain of the data product revisions that you want to list. */
    domainIdentifier: string;
    /** The ID of the data product revision. */
    identifier: string;
    /**
     * The maximum number of asset filters to return in a single call to ListDataProductRevisions.
     * When the number of data product revisions to be listed is greater than the value of
     * MaxResults, the response contains a NextToken value that you can use in a subsequent call to
     * ListDataProductRevisions to list the next set of data product revisions.
     */
    maxResults?: number;
    /**
     * When the number of data product revisions is greater than the default value for the
     * MaxResults parameter, or if you explicitly specify a value for MaxResults that is less than
     * the number of data product revisions, the response includes a pagination token named
     * NextToken. You can specify this NextToken value in a subsequent call to
     * ListDataProductRevisions to list the next set of data product revisions.
     */
    nextToken?: string;
  };

  export class ListDataProductRevisionsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListDataProductRevisionsError> = [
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
