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
  getEnvironmentBlueprintConfigurationOutputSchema,
  type GetEnvironmentBlueprintConfigurationOutput,
} from "../models/get-environment-blueprint-configuration-output.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listEnvironmentBlueprintConfigurationsOutputSchema,
  type ListEnvironmentBlueprintConfigurationsOutput,
} from "../models/list-environment-blueprint-configurations-output.js";
import {
  putEnvironmentBlueprintConfigurationOutputSchema,
  type PutEnvironmentBlueprintConfigurationOutput,
} from "../models/put-environment-blueprint-configuration-output.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { unauthorizedExceptionSchema, type UnauthorizedException } from "../models/unauthorized-exception.js";
import {
  v2DomainsEnvironmentBlueprintConfigurationsRequestSchema,
  type V2DomainsEnvironmentBlueprintConfigurationsRequest,
} from "../models/v2-domains-environment-blueprint-configurations-request.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class EnvironmentBlueprintConfigurations {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete Environment Blueprint Configuration
   *
   * @remarks
   * Deletes the blueprint configuration in Amazon DataZone.
   *
   * @returns Success
   *
   * @throws {@link EnvironmentBlueprintConfigurations.DeleteEnvironmentBlueprintConfigurationError}
   * when the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteEnvironmentBlueprintConfiguration(
    request: EnvironmentBlueprintConfigurations.DeleteEnvironmentBlueprintConfigurationRequest,
    options?: RequestOptions,
  ): ApiPromise<
    Record<string, unknown>,
    EnvironmentBlueprintConfigurations.DeleteEnvironmentBlueprintConfigurationError
  > {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default(
          "/v2/domains/{domainIdentifier}/environment-blueprint-configurations/{environmentBlueprintIdentifier}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() },
          {
            name: "environmentBlueprintIdentifier",
            value: request.environmentBlueprintIdentifier,
            schema: s.string(),
          },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: EnvironmentBlueprintConfigurations.DeleteEnvironmentBlueprintConfigurationError,
      },
      options,
    );
  }

  /**
   * Get Environment Blueprint Configuration
   *
   * @remarks
   * Gets the blueprint configuration in Amazon DataZone.
   *
   * @returns Success
   *
   * @throws {@link EnvironmentBlueprintConfigurations.GetEnvironmentBlueprintConfigurationError}
   * when the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getEnvironmentBlueprintConfiguration(
    request: EnvironmentBlueprintConfigurations.GetEnvironmentBlueprintConfigurationRequest,
    options?: RequestOptions,
  ): ApiPromise<
    GetEnvironmentBlueprintConfigurationOutput,
    EnvironmentBlueprintConfigurations.GetEnvironmentBlueprintConfigurationError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/v2/domains/{domainIdentifier}/environment-blueprint-configurations/{environmentBlueprintIdentifier}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() },
          {
            name: "environmentBlueprintIdentifier",
            value: request.environmentBlueprintIdentifier,
            schema: s.string(),
          },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getEnvironmentBlueprintConfigurationOutputSchema },
        errorFactory: EnvironmentBlueprintConfigurations.GetEnvironmentBlueprintConfigurationError,
      },
      options,
    );
  }

  /**
   * List Environment Blueprint Configurations
   *
   * @remarks
   * Lists blueprint configurations for a Amazon DataZone environment.
   *
   * @returns Success
   *
   * @throws {@link EnvironmentBlueprintConfigurations.ListEnvironmentBlueprintConfigurationsError}
   * when the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listEnvironmentBlueprintConfigurations(
    request: EnvironmentBlueprintConfigurations.ListEnvironmentBlueprintConfigurationsRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ListEnvironmentBlueprintConfigurationsOutput,
    EnvironmentBlueprintConfigurations.ListEnvironmentBlueprintConfigurationsError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/v2/domains/{domainIdentifier}/environment-blueprint-configurations",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() }],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listEnvironmentBlueprintConfigurationsOutputSchema },
        errorFactory: EnvironmentBlueprintConfigurations.ListEnvironmentBlueprintConfigurationsError,
      },
      options,
    );
  }

  /**
   * Put Environment Blueprint Configuration
   *
   * @remarks
   * Writes the configuration for the specified environment blueprint in Amazon DataZone.
   *
   * @returns Success
   *
   * @throws {@link EnvironmentBlueprintConfigurations.PutEnvironmentBlueprintConfigurationError}
   * when the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  putEnvironmentBlueprintConfiguration(
    request: EnvironmentBlueprintConfigurations.PutEnvironmentBlueprintConfigurationRequest,
    options?: RequestOptions,
  ): ApiPromise<
    PutEnvironmentBlueprintConfigurationOutput,
    EnvironmentBlueprintConfigurations.PutEnvironmentBlueprintConfigurationError
  > {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default(
          "/v2/domains/{domainIdentifier}/environment-blueprint-configurations/{environmentBlueprintIdentifier}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() },
          {
            name: "environmentBlueprintIdentifier",
            value: request.environmentBlueprintIdentifier,
            schema: s.string(),
          },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v2DomainsEnvironmentBlueprintConfigurationsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: putEnvironmentBlueprintConfigurationOutputSchema },
        errorFactory: EnvironmentBlueprintConfigurations.PutEnvironmentBlueprintConfigurationError,
      },
      options,
    );
  }
}

export namespace EnvironmentBlueprintConfigurations {
  export type DeleteEnvironmentBlueprintConfigurationRequest = {
    /** The ID of the Amazon DataZone domain in which the blueprint configuration is deleted. */
    domainIdentifier: string;
    /** The ID of the blueprint the configuration of which is deleted. */
    environmentBlueprintIdentifier: string;
  };

  export class DeleteEnvironmentBlueprintConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"validationException", ValidationException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteEnvironmentBlueprintConfigurationError> = [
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
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
    ];
  }

  export type GetEnvironmentBlueprintConfigurationRequest = {
    /** The ID of the Amazon DataZone domain where this blueprint exists. */
    domainIdentifier: string;
    /** He ID of the blueprint. */
    environmentBlueprintIdentifier: string;
  };

  export class GetEnvironmentBlueprintConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetEnvironmentBlueprintConfigurationError> = [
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
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
    ];
  }

  export type ListEnvironmentBlueprintConfigurationsRequest = {
    /** The identifier of the Amazon DataZone domain. */
    domainIdentifier: string;
    /**
     * The maximum number of blueprint configurations to return in a single call to
     * ListEnvironmentBlueprintConfigurations. When the number of configurations to be listed is
     * greater than the value of MaxResults, the response contains a NextToken value that you can
     * use in a subsequent call to ListEnvironmentBlueprintConfigurations to list the next set of
     * configurations.
     */
    maxResults?: number;
    /**
     * When the number of blueprint configurations is greater than the default value for the
     * MaxResults parameter, or if you explicitly specify a value for MaxResults that is less than
     * the number of configurations, the response includes a pagination token named NextToken. You
     * can specify this NextToken value in a subsequent call to
     * ListEnvironmentBlueprintConfigurations to list the next set of configurations.
     */
    nextToken?: string;
  };

  export class ListEnvironmentBlueprintConfigurationsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListEnvironmentBlueprintConfigurationsError> = [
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
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
    ];
  }

  export type PutEnvironmentBlueprintConfigurationRequest = {
    /** The identifier of the Amazon DataZone domain. */
    domainIdentifier: string;
    /** The identifier of the environment blueprint. */
    environmentBlueprintIdentifier: string;
    body?: V2DomainsEnvironmentBlueprintConfigurationsRequest;
  };

  export class PutEnvironmentBlueprintConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutEnvironmentBlueprintConfigurationError> = [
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
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
    ];
  }
}
