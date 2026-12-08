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
  getMetadataGenerationRunOutputSchema,
  type GetMetadataGenerationRunOutput,
} from "../models/get-metadata-generation-run-output.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listMetadataGenerationRunsOutputSchema,
  type ListMetadataGenerationRunsOutput,
} from "../models/list-metadata-generation-runs-output.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import {
  startMetadataGenerationRunOutputSchema,
  type StartMetadataGenerationRunOutput,
} from "../models/start-metadata-generation-run-output.js";
import {
  statusListMetadataGenerationRunsSchema,
  type StatusListMetadataGenerationRuns,
} from "../models/status-list-metadata-generation-runs.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { typeVariantVipskwSchema, type TypeVariantVipskw } from "../models/type-variant-vipskw.js";
import { unauthorizedExceptionSchema, type UnauthorizedException } from "../models/unauthorized-exception.js";
import {
  v2DomainsMetadataGenerationRunsRequestSchema,
  type V2DomainsMetadataGenerationRunsRequest,
} from "../models/v2-domains-metadata-generation-runs-request.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class MetadataGenerationRuns {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get Metadata Generation Run
   *
   * @remarks
   * Gets a metadata generation run in Amazon DataZone. Prerequisites: Valid domain and run
   * identifier. The metadata generation run must exist. User must have read access to the metadata
   * run.
   *
   * @returns Success
   *
   * @throws {@link MetadataGenerationRuns.GetMetadataGenerationRunError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getMetadataGenerationRun(
    request: MetadataGenerationRuns.GetMetadataGenerationRunRequest,
    options?: RequestOptions,
  ): ApiPromise<GetMetadataGenerationRunOutput, MetadataGenerationRuns.GetMetadataGenerationRunError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/v2/domains/{domainIdentifier}/metadata-generation-runs/{identifier}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() },
          { name: "identifier", value: request.identifier, schema: s.string() },
        ],
        query: [
          { name: "type", value: request.type, schema: s.optional(s.lazy(() => typeVariantVipskwSchema)) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getMetadataGenerationRunOutputSchema },
        errorFactory: MetadataGenerationRuns.GetMetadataGenerationRunError,
      },
      options,
    );
  }

  /**
   * List Metadata Generation Runs
   *
   * @remarks
   * Lists all metadata generation runs. Metadata generation runs represent automated processes that
   * leverage AI/ML capabilities to create or enhance asset metadata at scale. This feature helps
   * organizations maintain comprehensive and consistent metadata across large numbers of assets
   * without manual intervention. It can automatically generate business descriptions, tags, and
   * other metadata elements, significantly reducing the time and effort required for metadata
   * management while improving consistency and completeness. Prerequisites: Valid domain
   * identifier. User must have access to metadata generation runs in the domain.
   *
   * @returns Success
   *
   * @throws {@link MetadataGenerationRuns.ListMetadataGenerationRunsError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listMetadataGenerationRuns(
    request: MetadataGenerationRuns.ListMetadataGenerationRunsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListMetadataGenerationRunsOutput, MetadataGenerationRuns.ListMetadataGenerationRunsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/domains/{domainIdentifier}/metadata-generation-runs"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() }],
        query: [
          {
            name: "status",
            value: request.status,
            schema: s.optional(s.lazy(() => statusListMetadataGenerationRunsSchema)),
          },
          { name: "type", value: request.type, schema: s.optional(s.lazy(() => typeVariantVipskwSchema)) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "targetIdentifier", value: request.targetIdentifier, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listMetadataGenerationRunsOutputSchema },
        errorFactory: MetadataGenerationRuns.ListMetadataGenerationRunsError,
      },
      options,
    );
  }

  /**
   * Start Metadata Generation Run
   *
   * @remarks
   * Starts the metadata generation run. Prerequisites: Asset must be created and belong to the
   * specified domain and project. Asset type must be supported for metadata generation (e.g.,
   * Amazon Web Services Glue table). Asset must have a structured schema with valid rows and
   * columns. Valid values for --type: BUSINESS_DESCRIPTIONS, BUSINESS_NAMES,
   * BUSINESS_GLOSSARY_ASSOCIATIONS. The user must have permission to run metadata generation in the
   * domain/project.
   *
   * @returns Success
   *
   * @throws {@link MetadataGenerationRuns.StartMetadataGenerationRunError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  startMetadataGenerationRun(
    request: MetadataGenerationRuns.StartMetadataGenerationRunRequest,
    options?: RequestOptions,
  ): ApiPromise<StartMetadataGenerationRunOutput, MetadataGenerationRuns.StartMetadataGenerationRunError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v2/domains/{domainIdentifier}/metadata-generation-runs"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v2DomainsMetadataGenerationRunsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: startMetadataGenerationRunOutputSchema },
        errorFactory: MetadataGenerationRuns.StartMetadataGenerationRunError,
      },
      options,
    );
  }
}

export namespace MetadataGenerationRuns {
  export type GetMetadataGenerationRunRequest = {
    /**
     * The ID of the Amazon DataZone domain the metadata generation run of which you want to get.
     */
    domainIdentifier: string;
    /** The identifier of the metadata generation run. */
    identifier: string;
    /** The type of the metadata generation run. */
    type?: TypeVariantVipskw;
  };

  export class GetMetadataGenerationRunError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetMetadataGenerationRunError> = [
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

  export type ListMetadataGenerationRunsRequest = {
    /** The ID of the Amazon DataZone domain where you want to list metadata generation runs. */
    domainIdentifier: string;
    /** The status of the metadata generation runs. */
    status?: StatusListMetadataGenerationRuns;
    /** The type of the metadata generation runs. */
    type?: TypeVariantVipskw;
    /**
     * When the number of metadata generation runs is greater than the default value for the
     * MaxResults parameter, or if you explicitly specify a value for MaxResults that is less than
     * the number of metadata generation runs, the response includes a pagination token named
     * NextToken. You can specify this NextToken value in a subsequent call to
     * ListMetadataGenerationRuns to list the next set of revisions.
     */
    nextToken?: string;
    /**
     * The maximum number of metadata generation runs to return in a single call to
     * ListMetadataGenerationRuns. When the number of metadata generation runs to be listed is
     * greater than the value of MaxResults, the response contains a NextToken value that you can
     * use in a subsequent call to ListMetadataGenerationRuns to list the next set of revisions.
     */
    maxResults?: number;
    /** The target ID for which you want to list metadata generation runs. */
    targetIdentifier?: string;
  };

  export class ListMetadataGenerationRunsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListMetadataGenerationRunsError> = [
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

  export type StartMetadataGenerationRunRequest = {
    /** The ID of the Amazon DataZone domain where you want to start a metadata generation run. */
    domainIdentifier: string;
    body?: V2DomainsMetadataGenerationRunsRequest;
  };

  export class StartMetadataGenerationRunError extends ApiError {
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

    static readonly errors: ErrorDecoders<StartMetadataGenerationRunError> = [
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
