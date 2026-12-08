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
  createEnvironmentOutputSchema,
  type CreateEnvironmentOutput,
} from "../models/create-environment-output.js";
import { getEnvironmentOutputSchema, type GetEnvironmentOutput } from "../models/get-environment-output.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listEnvironmentsOutputSchema,
  type ListEnvironmentsOutput,
} from "../models/list-environments-output.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import {
  statusListEnvironmentsSchema,
  type StatusListEnvironments,
} from "../models/status-list-environments.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { unauthorizedExceptionSchema, type UnauthorizedException } from "../models/unauthorized-exception.js";
import {
  updateEnvironmentOutputSchema,
  type UpdateEnvironmentOutput,
} from "../models/update-environment-output.js";
import {
  v2DomainsEnvironmentsRequestUpdateEnvironmentSchema,
  type V2DomainsEnvironmentsRequestUpdateEnvironment,
} from "../models/v2-domains-environments-request-update-environment.js";
import {
  v2DomainsEnvironmentsRequestSchema,
  type V2DomainsEnvironmentsRequest,
} from "../models/v2-domains-environments-request.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Environments {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Environment
   *
   * @remarks
   * Create an Amazon DataZone environment.
   *
   * @returns Success
   *
   * @throws {@link Environments.CreateEnvironmentError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createEnvironment(
    request: Environments.CreateEnvironmentRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateEnvironmentOutput, Environments.CreateEnvironmentError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v2/domains/{domainIdentifier}/environments"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v2DomainsEnvironmentsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createEnvironmentOutputSchema },
        errorFactory: Environments.CreateEnvironmentError,
      },
      options,
    );
  }

  /**
   * Delete Environment
   *
   * @remarks
   * Deletes an environment in Amazon DataZone.
   *
   * @returns Success
   *
   * @throws {@link Environments.DeleteEnvironmentError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteEnvironment(
    request: Environments.DeleteEnvironmentRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Environments.DeleteEnvironmentError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/v2/domains/{domainIdentifier}/environments/{identifier}"),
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
        errorFactory: Environments.DeleteEnvironmentError,
      },
      options,
    );
  }

  /**
   * Get Environment
   *
   * @remarks
   * Gets an Amazon DataZone environment.
   *
   * @returns Success
   *
   * @throws {@link Environments.GetEnvironmentError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getEnvironment(
    request: Environments.GetEnvironmentRequest,
    options?: RequestOptions,
  ): ApiPromise<GetEnvironmentOutput, Environments.GetEnvironmentError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/domains/{domainIdentifier}/environments/{identifier}"),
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
        success: { kind: "json", schema: getEnvironmentOutputSchema },
        errorFactory: Environments.GetEnvironmentError,
      },
      options,
    );
  }

  /**
   * List Environments
   *
   * @remarks
   * Lists Amazon DataZone environments.
   *
   * @returns Success
   *
   * @throws {@link Environments.ListEnvironmentsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listEnvironments(
    request: Environments.ListEnvironmentsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListEnvironmentsOutput, Environments.ListEnvironmentsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/domains/{domainIdentifier}/environments"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() }],
        query: [
          { name: "projectIdentifier", value: request.projectIdentifier, schema: s.string() },
          { name: "awsAccountId", value: request.awsAccountId, schema: s.optional(s.string()) },
          {
            name: "status",
            value: request.status,
            schema: s.optional(s.lazy(() => statusListEnvironmentsSchema)),
          },
          { name: "awsAccountRegion", value: request.awsAccountRegion, schema: s.optional(s.string()) },
          {
            name: "environmentProfileIdentifier",
            value: request.environmentProfileIdentifier,
            schema: s.optional(s.string()),
          },
          {
            name: "environmentBlueprintIdentifier",
            value: request.environmentBlueprintIdentifier,
            schema: s.optional(s.string()),
          },
          { name: "provider", value: request.provider, schema: s.optional(s.string()) },
          { name: "name", value: request.name, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listEnvironmentsOutputSchema },
        errorFactory: Environments.ListEnvironmentsError,
      },
      options,
    );
  }

  /**
   * Update Environment
   *
   * @remarks
   * Updates the specified environment in Amazon DataZone.
   *
   * @returns Success
   *
   * @throws {@link Environments.UpdateEnvironmentError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateEnvironment(
    request: Environments.UpdateEnvironmentRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateEnvironmentOutput, Environments.UpdateEnvironmentError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/v2/domains/{domainIdentifier}/environments/{identifier}"),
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
          schema: s.optional(s.lazy(() => v2DomainsEnvironmentsRequestUpdateEnvironmentSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateEnvironmentOutputSchema },
        errorFactory: Environments.UpdateEnvironmentError,
      },
      options,
    );
  }
}

export namespace Environments {
  export type CreateEnvironmentRequest = {
    /** The identifier of the Amazon DataZone domain in which the environment is created. */
    domainIdentifier: string;
    body?: V2DomainsEnvironmentsRequest;
  };

  export class CreateEnvironmentError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateEnvironmentError> = [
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

  export type DeleteEnvironmentRequest = {
    /** The ID of the Amazon DataZone domain in which the environment is deleted. */
    domainIdentifier: string;
    /** The identifier of the environment that is to be deleted. */
    identifier: string;
  };

  export class DeleteEnvironmentError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteEnvironmentError> = [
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

  export type GetEnvironmentRequest = {
    /** The ID of the Amazon DataZone domain where the environment exists. */
    domainIdentifier: string;
    /** The ID of the Amazon DataZone environment. */
    identifier: string;
  };

  export class GetEnvironmentError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetEnvironmentError> = [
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

  export type ListEnvironmentsRequest = {
    /** The identifier of the Amazon DataZone domain. */
    domainIdentifier: string;
    /** The identifier of the Amazon DataZone project. */
    projectIdentifier: string;
    /** The identifier of the Amazon Web Services account where you want to list environments. */
    awsAccountId?: string;
    /** The status of the environments that you want to list. */
    status?: StatusListEnvironments;
    /** The Amazon Web Services region where you want to list environments. */
    awsAccountRegion?: string;
    /** The identifier of the environment profile. */
    environmentProfileIdentifier?: string;
    /** The identifier of the Amazon DataZone blueprint. */
    environmentBlueprintIdentifier?: string;
    /** The provider of the environment. */
    provider?: string;
    /** The name of the environment. */
    name?: string;
    /**
     * The maximum number of environments to return in a single call to ListEnvironments. When the
     * number of environments to be listed is greater than the value of MaxResults, the response
     * contains a NextToken value that you can use in a subsequent call to ListEnvironments to list
     * the next set of environments.
     */
    maxResults?: number;
    /**
     * When the number of environments is greater than the default value for the MaxResults
     * parameter, or if you explicitly specify a value for MaxResults that is less than the number
     * of environments, the response includes a pagination token named NextToken. You can specify
     * this NextToken value in a subsequent call to ListEnvironments to list the next set of
     * environments.
     */
    nextToken?: string;
  };

  export class ListEnvironmentsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListEnvironmentsError> = [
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

  export type UpdateEnvironmentRequest = {
    /** The identifier of the domain in which the environment is to be updated. */
    domainIdentifier: string;
    /** The identifier of the environment that is to be updated. */
    identifier: string;
    body?: V2DomainsEnvironmentsRequestUpdateEnvironment;
  };

  export class UpdateEnvironmentError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateEnvironmentError> = [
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
}
