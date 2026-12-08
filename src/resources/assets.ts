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
import { createAssetOutputSchema, type CreateAssetOutput } from "../models/create-asset-output.js";
import { getAssetOutputSchema, type GetAssetOutput } from "../models/get-asset-output.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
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
  v2DomainsAssetsRequestSchema,
  type V2DomainsAssetsRequest,
} from "../models/v2-domains-assets-request.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Assets {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Asset
   *
   * @remarks
   * Creates an asset in Amazon DataZone catalog. Before creating assets, make sure that the
   * following requirements are met: --domain-identifier must refer to an existing domain.
   * --owning-project-identifier must be a valid project within the domain. Asset type must be
   * created beforehand using create-asset-type, or be a supported system-defined type. For more
   * information, see create-asset-type. --type-revision (if used) must match a valid revision of
   * the asset type. formsInput is required when it is associated as required in the asset-type. For
   * more information, see create-form-type. Form content must include all required fields as per
   * the form schema (e.g., bucketArn). You must invoke the following pre-requisite commands before
   * invoking this API: CreateFormType CreateAssetType
   *
   * @returns Success
   *
   * @throws {@link Assets.CreateAssetError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createAsset(
    request: Assets.CreateAssetRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateAssetOutput, Assets.CreateAssetError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v2/domains/{domainIdentifier}/assets"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v2DomainsAssetsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createAssetOutputSchema },
        errorFactory: Assets.CreateAssetError,
      },
      options,
    );
  }

  /**
   * Delete Asset
   *
   * @remarks
   * Deletes an asset in Amazon DataZone. --domain-identifier must refer to a valid and existing
   * domain. --identifier must refer to an existing asset in the specified domain. Asset must not be
   * referenced in any existing asset filters. Asset must not be linked to any draft or published
   * data product. User must have delete permissions for the domain and project.
   *
   * @returns Success
   *
   * @throws {@link Assets.DeleteAssetError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteAsset(
    request: Assets.DeleteAssetRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Assets.DeleteAssetError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/v2/domains/{domainIdentifier}/assets/{identifier}"),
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
        errorFactory: Assets.DeleteAssetError,
      },
      options,
    );
  }

  /**
   * Get Asset
   *
   * @remarks
   * Gets an Amazon DataZone asset. An asset is the fundamental building block in Amazon DataZone,
   * representing any data resource that needs to be cataloged and managed. It can take many forms,
   * from Amazon S3 buckets and database tables to dashboards and machine learning models. Each
   * asset contains comprehensive metadata about the resource, including its location, schema,
   * ownership, and lineage information. Assets are essential for organizing and managing data
   * resources across an organization, making them discoverable and usable while maintaining proper
   * governance. Before using the Amazon DataZone GetAsset command, ensure the following
   * prerequisites are met: Domain identifier must exist and be valid Asset identifier must exist
   * User must have the required permissions to perform the action
   *
   * @returns Success
   *
   * @throws {@link Assets.GetAssetError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getAsset(
    request: Assets.GetAssetRequest,
    options?: RequestOptions,
  ): ApiPromise<GetAssetOutput, Assets.GetAssetError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/domains/{domainIdentifier}/assets/{identifier}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() },
          { name: "identifier", value: request.identifier, schema: s.string() },
        ],
        query: [{ name: "revision", value: request.revision, schema: s.optional(s.string()) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getAssetOutputSchema },
        errorFactory: Assets.GetAssetError,
      },
      options,
    );
  }
}

export namespace Assets {
  export type CreateAssetRequest = {
    /** Amazon DataZone domain where the asset is created. */
    domainIdentifier: string;
    body?: V2DomainsAssetsRequest;
  };

  export class CreateAssetError extends ApiError {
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

    static readonly errors: ErrorDecoders<CreateAssetError> = [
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

  export type DeleteAssetRequest = {
    /** The ID of the Amazon DataZone domain in which the asset is deleted. */
    domainIdentifier: string;
    /** The identifier of the asset that is deleted. */
    identifier: string;
  };

  export class DeleteAssetError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteAssetError> = [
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

  export type GetAssetRequest = {
    /** The ID of the Amazon DataZone domain to which the asset belongs. */
    domainIdentifier: string;
    /**
     * The ID of the Amazon DataZone asset. This parameter supports either the value of assetId or
     * externalIdentifier as input. If you are passing the value of externalIdentifier, you must
     * prefix this value with externalIdentifer%2F.
     */
    identifier: string;
    /** The revision of the Amazon DataZone asset. */
    revision?: string;
  };

  export class GetAssetError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetAssetError> = [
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
