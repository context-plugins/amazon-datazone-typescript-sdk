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
  createEnvironmentBlueprintOutputSchema,
  type CreateEnvironmentBlueprintOutput,
} from "../models/create-environment-blueprint-output.js";
import {
  getEnvironmentBlueprintOutputSchema,
  type GetEnvironmentBlueprintOutput,
} from "../models/get-environment-blueprint-output.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listEnvironmentBlueprintsOutputSchema,
  type ListEnvironmentBlueprintsOutput,
} from "../models/list-environment-blueprints-output.js";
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
  updateEnvironmentBlueprintOutputSchema,
  type UpdateEnvironmentBlueprintOutput,
} from "../models/update-environment-blueprint-output.js";
import {
  v2DomainsEnvironmentBlueprintsRequestUpdateEnvironmentBlueprintSchema,
  type V2DomainsEnvironmentBlueprintsRequestUpdateEnvironmentBlueprint,
} from "../models/v2-domains-environment-blueprints-request-update-environment-blueprint.js";
import {
  v2DomainsEnvironmentBlueprintsRequestSchema,
  type V2DomainsEnvironmentBlueprintsRequest,
} from "../models/v2-domains-environment-blueprints-request.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class EnvironmentBlueprints {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Environment Blueprint
   *
   * @remarks
   * Creates a Amazon DataZone blueprint.
   *
   * @returns Success
   *
   * @throws {@link EnvironmentBlueprints.CreateEnvironmentBlueprintError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createEnvironmentBlueprint(
    request: EnvironmentBlueprints.CreateEnvironmentBlueprintRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateEnvironmentBlueprintOutput, EnvironmentBlueprints.CreateEnvironmentBlueprintError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v2/domains/{domainIdentifier}/environment-blueprints"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v2DomainsEnvironmentBlueprintsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createEnvironmentBlueprintOutputSchema },
        errorFactory: EnvironmentBlueprints.CreateEnvironmentBlueprintError,
      },
      options,
    );
  }

  /**
   * Delete Environment Blueprint
   *
   * @remarks
   * Deletes a blueprint in Amazon DataZone.
   *
   * @returns Success
   *
   * @throws {@link EnvironmentBlueprints.DeleteEnvironmentBlueprintError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteEnvironmentBlueprint(
    request: EnvironmentBlueprints.DeleteEnvironmentBlueprintRequest,
    options?: RequestOptions,
  ): ApiPromise<string, EnvironmentBlueprints.DeleteEnvironmentBlueprintError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default(
          "/v2/domains/{domainIdentifier}/environment-blueprints/{identifier}",
        ),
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
        success: { kind: "json", schema: s.string() },
        errorFactory: EnvironmentBlueprints.DeleteEnvironmentBlueprintError,
      },
      options,
    );
  }

  /**
   * Get Environment Blueprint
   *
   * @remarks
   * Gets an Amazon DataZone blueprint.
   *
   * @returns Success
   *
   * @throws {@link EnvironmentBlueprints.GetEnvironmentBlueprintError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getEnvironmentBlueprint(
    request: EnvironmentBlueprints.GetEnvironmentBlueprintRequest,
    options?: RequestOptions,
  ): ApiPromise<GetEnvironmentBlueprintOutput, EnvironmentBlueprints.GetEnvironmentBlueprintError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/v2/domains/{domainIdentifier}/environment-blueprints/{identifier}",
        ),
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
        success: { kind: "json", schema: getEnvironmentBlueprintOutputSchema },
        errorFactory: EnvironmentBlueprints.GetEnvironmentBlueprintError,
      },
      options,
    );
  }

  /**
   * List Environment Blueprints
   *
   * @remarks
   * Lists blueprints in an Amazon DataZone environment.
   *
   * @returns Success
   *
   * @throws {@link EnvironmentBlueprints.ListEnvironmentBlueprintsError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listEnvironmentBlueprints(
    request: EnvironmentBlueprints.ListEnvironmentBlueprintsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListEnvironmentBlueprintsOutput, EnvironmentBlueprints.ListEnvironmentBlueprintsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/domains/{domainIdentifier}/environment-blueprints"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() }],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "name", value: request.name, schema: s.optional(s.string()) },
          { name: "managed", value: request.managed, schema: s.optional(s.boolean()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listEnvironmentBlueprintsOutputSchema },
        errorFactory: EnvironmentBlueprints.ListEnvironmentBlueprintsError,
      },
      options,
    );
  }

  /**
   * Update Environment Blueprint
   *
   * @remarks
   * Updates an environment blueprint in Amazon DataZone.
   *
   * @returns Success
   *
   * @throws {@link EnvironmentBlueprints.UpdateEnvironmentBlueprintError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateEnvironmentBlueprint(
    request: EnvironmentBlueprints.UpdateEnvironmentBlueprintRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateEnvironmentBlueprintOutput, EnvironmentBlueprints.UpdateEnvironmentBlueprintError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default(
          "/v2/domains/{domainIdentifier}/environment-blueprints/{identifier}",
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
          schema: s.optional(
            s.lazy(() => v2DomainsEnvironmentBlueprintsRequestUpdateEnvironmentBlueprintSchema),
          ),
        },
      },
      {
        success: { kind: "json", schema: updateEnvironmentBlueprintOutputSchema },
        errorFactory: EnvironmentBlueprints.UpdateEnvironmentBlueprintError,
      },
      options,
    );
  }
}

export namespace EnvironmentBlueprints {
  export type CreateEnvironmentBlueprintRequest = {
    /** The identifier of the domain in which this blueprint is created. */
    domainIdentifier: string;
    body?: V2DomainsEnvironmentBlueprintsRequest;
  };

  export class CreateEnvironmentBlueprintError extends ApiError {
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

    static readonly errors: ErrorDecoders<CreateEnvironmentBlueprintError> = [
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

  export type DeleteEnvironmentBlueprintRequest = {
    /** The ID of the Amazon DataZone domain in which the blueprint is deleted. */
    domainIdentifier: string;
    /** The ID of the blueprint that is deleted. */
    identifier: string;
  };

  export class DeleteEnvironmentBlueprintError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteEnvironmentBlueprintError> = [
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

  export type GetEnvironmentBlueprintRequest = {
    /** The identifier of the domain in which this blueprint exists. */
    domainIdentifier: string;
    /** The ID of this Amazon DataZone blueprint. */
    identifier: string;
  };

  export class GetEnvironmentBlueprintError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetEnvironmentBlueprintError> = [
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

  export type ListEnvironmentBlueprintsRequest = {
    /** The identifier of the Amazon DataZone domain. */
    domainIdentifier: string;
    /**
     * The maximum number of blueprints to return in a single call to ListEnvironmentBlueprints.
     * When the number of blueprints to be listed is greater than the value of MaxResults, the
     * response contains a NextToken value that you can use in a subsequent call to
     * ListEnvironmentBlueprints to list the next set of blueprints.
     */
    maxResults?: number;
    /**
     * When the number of blueprints in the environment is greater than the default value for the
     * MaxResults parameter, or if you explicitly specify a value for MaxResults that is less than
     * the number of blueprints in the environment, the response includes a pagination token named
     * NextToken. You can specify this NextToken value in a subsequent call to
     * ListEnvironmentBlueprintsto list the next set of blueprints.
     */
    nextToken?: string;
    /** The name of the Amazon DataZone environment. */
    name?: string;
    /** Specifies whether the environment blueprint is managed by Amazon DataZone. */
    managed?: boolean;
  };

  export class ListEnvironmentBlueprintsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListEnvironmentBlueprintsError> = [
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

  export type UpdateEnvironmentBlueprintRequest = {
    /**
     * The identifier of the Amazon DataZone domain in which an environment blueprint is to be
     * updated.
     */
    domainIdentifier: string;
    /** The identifier of the environment blueprint to be updated. */
    identifier: string;
    body?: V2DomainsEnvironmentBlueprintsRequestUpdateEnvironmentBlueprint;
  };

  export class UpdateEnvironmentBlueprintError extends ApiError {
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

    static readonly errors: ErrorDecoders<UpdateEnvironmentBlueprintError> = [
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
