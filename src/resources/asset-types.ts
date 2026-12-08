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
  createAssetTypeOutputSchema,
  type CreateAssetTypeOutput,
} from "../models/create-asset-type-output.js";
import { getAssetTypeOutputSchema, type GetAssetTypeOutput } from "../models/get-asset-type-output.js";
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
  v2DomainsAssetTypesRequestSchema,
  type V2DomainsAssetTypesRequest,
} from "../models/v2-domains-asset-types-request.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class AssetTypes {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Asset Type
   *
   * @remarks
   * Creates a custom asset type. Prerequisites: The formsInput field is required, however, can be
   * passed as empty (e.g. -forms-input {}). You must have CreateAssetType permissions. The
   * domain-identifier and owning-project-identifier must be valid and active. The name of the asset
   * type must be unique within the domain — duplicate names will cause failure. JSON input must be
   * valid — incorrect formatting causes Invalid JSON errors.
   *
   * @returns Success
   *
   * @throws {@link AssetTypes.CreateAssetTypeError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createAssetType(
    request: AssetTypes.CreateAssetTypeRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateAssetTypeOutput, AssetTypes.CreateAssetTypeError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v2/domains/{domainIdentifier}/asset-types"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v2DomainsAssetTypesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createAssetTypeOutputSchema },
        errorFactory: AssetTypes.CreateAssetTypeError,
      },
      options,
    );
  }

  /**
   * Delete Asset Type
   *
   * @remarks
   * Deletes an asset type in Amazon DataZone. Prerequisites: The asset type must exist in the
   * domain. You must have DeleteAssetType permission. The asset type must not be in use (e.g.,
   * assigned to any asset). If used, deletion will fail. You should retrieve the asset type using
   * get-asset-type to confirm its presence before deletion.
   *
   * @returns Success
   *
   * @throws {@link AssetTypes.DeleteAssetTypeError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteAssetType(
    request: AssetTypes.DeleteAssetTypeRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, AssetTypes.DeleteAssetTypeError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/v2/domains/{domainIdentifier}/asset-types/{identifier}"),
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
        errorFactory: AssetTypes.DeleteAssetTypeError,
      },
      options,
    );
  }

  /**
   * Get Asset Type
   *
   * @remarks
   * Gets an Amazon DataZone asset type. Asset types define the categories and characteristics of
   * different kinds of data assets within Amazon DataZone.. They determine what metadata fields are
   * required, what operations are possible, and how the asset integrates with other Amazon Web
   * Services services. Asset types can range from built-in types like Amazon S3 buckets and Amazon
   * Web Services Glue tables to custom types defined for specific organizational needs.
   * Understanding asset types is crucial for properly organizing and managing different kinds of
   * data resources. Prerequisites: The asset type with identifier must exist in the domain.
   * ResourceNotFoundException. You must have the GetAssetType permission. Ensure the
   * domain-identifier value is correct and accessible.
   *
   * @returns Success
   *
   * @throws {@link AssetTypes.GetAssetTypeError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getAssetType(
    request: AssetTypes.GetAssetTypeRequest,
    options?: RequestOptions,
  ): ApiPromise<GetAssetTypeOutput, AssetTypes.GetAssetTypeError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/domains/{domainIdentifier}/asset-types/{identifier}"),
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
        success: { kind: "json", schema: getAssetTypeOutputSchema },
        errorFactory: AssetTypes.GetAssetTypeError,
      },
      options,
    );
  }
}

export namespace AssetTypes {
  export type CreateAssetTypeRequest = {
    /**
     * The unique identifier of the Amazon DataZone domain where the custom asset type is being
     * created.
     */
    domainIdentifier: string;
    body?: V2DomainsAssetTypesRequest;
  };

  export class CreateAssetTypeError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateAssetTypeError> = [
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

  export type DeleteAssetTypeRequest = {
    /** The ID of the Amazon DataZone domain in which the asset type is deleted. */
    domainIdentifier: string;
    /** The identifier of the asset type that is deleted. */
    identifier: string;
  };

  export class DeleteAssetTypeError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteAssetTypeError> = [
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

  export type GetAssetTypeRequest = {
    /** The ID of the Amazon DataZone domain in which the asset type exists. */
    domainIdentifier: string;
    /** The ID of the asset type. */
    identifier: string;
    /** The revision of the asset type. */
    revision?: string;
  };

  export class GetAssetTypeError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetAssetTypeError> = [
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
