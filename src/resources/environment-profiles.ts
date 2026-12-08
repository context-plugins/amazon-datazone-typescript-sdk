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
  createEnvironmentProfileOutputSchema,
  type CreateEnvironmentProfileOutput,
} from "../models/create-environment-profile-output.js";
import {
  getEnvironmentProfileOutputSchema,
  type GetEnvironmentProfileOutput,
} from "../models/get-environment-profile-output.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listEnvironmentProfilesOutputSchema,
  type ListEnvironmentProfilesOutput,
} from "../models/list-environment-profiles-output.js";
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
  updateEnvironmentProfileOutputSchema,
  type UpdateEnvironmentProfileOutput,
} from "../models/update-environment-profile-output.js";
import {
  v2DomainsEnvironmentProfilesRequestUpdateEnvironmentProfileSchema,
  type V2DomainsEnvironmentProfilesRequestUpdateEnvironmentProfile,
} from "../models/v2-domains-environment-profiles-request-update-environment-profile.js";
import {
  v2DomainsEnvironmentProfilesRequestSchema,
  type V2DomainsEnvironmentProfilesRequest,
} from "../models/v2-domains-environment-profiles-request.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class EnvironmentProfiles {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Environment Profile
   *
   * @remarks
   * Creates an Amazon DataZone environment profile.
   *
   * @returns Success
   *
   * @throws {@link EnvironmentProfiles.CreateEnvironmentProfileError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createEnvironmentProfile(
    request: EnvironmentProfiles.CreateEnvironmentProfileRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateEnvironmentProfileOutput, EnvironmentProfiles.CreateEnvironmentProfileError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v2/domains/{domainIdentifier}/environment-profiles"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v2DomainsEnvironmentProfilesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createEnvironmentProfileOutputSchema },
        errorFactory: EnvironmentProfiles.CreateEnvironmentProfileError,
      },
      options,
    );
  }

  /**
   * Delete Environment Profile
   *
   * @remarks
   * Deletes an environment profile in Amazon DataZone.
   *
   * @returns Success
   *
   * @throws {@link EnvironmentProfiles.DeleteEnvironmentProfileError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteEnvironmentProfile(
    request: EnvironmentProfiles.DeleteEnvironmentProfileRequest,
    options?: RequestOptions,
  ): ApiPromise<string, EnvironmentProfiles.DeleteEnvironmentProfileError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default(
          "/v2/domains/{domainIdentifier}/environment-profiles/{identifier}",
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
        errorFactory: EnvironmentProfiles.DeleteEnvironmentProfileError,
      },
      options,
    );
  }

  /**
   * Get Environment Profile
   *
   * @remarks
   * Gets an evinronment profile in Amazon DataZone.
   *
   * @returns Success
   *
   * @throws {@link EnvironmentProfiles.GetEnvironmentProfileError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getEnvironmentProfile(
    request: EnvironmentProfiles.GetEnvironmentProfileRequest,
    options?: RequestOptions,
  ): ApiPromise<GetEnvironmentProfileOutput, EnvironmentProfiles.GetEnvironmentProfileError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/v2/domains/{domainIdentifier}/environment-profiles/{identifier}",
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
        success: { kind: "json", schema: getEnvironmentProfileOutputSchema },
        errorFactory: EnvironmentProfiles.GetEnvironmentProfileError,
      },
      options,
    );
  }

  /**
   * List Environment Profiles
   *
   * @remarks
   * Lists Amazon DataZone environment profiles.
   *
   * @returns Success
   *
   * @throws {@link EnvironmentProfiles.ListEnvironmentProfilesError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listEnvironmentProfiles(
    request: EnvironmentProfiles.ListEnvironmentProfilesRequest,
    options?: RequestOptions,
  ): ApiPromise<ListEnvironmentProfilesOutput, EnvironmentProfiles.ListEnvironmentProfilesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/domains/{domainIdentifier}/environment-profiles"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() }],
        query: [
          { name: "awsAccountId", value: request.awsAccountId, schema: s.optional(s.string()) },
          { name: "awsAccountRegion", value: request.awsAccountRegion, schema: s.optional(s.string()) },
          {
            name: "environmentBlueprintIdentifier",
            value: request.environmentBlueprintIdentifier,
            schema: s.optional(s.string()),
          },
          { name: "projectIdentifier", value: request.projectIdentifier, schema: s.optional(s.string()) },
          { name: "name", value: request.name, schema: s.optional(s.string()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listEnvironmentProfilesOutputSchema },
        errorFactory: EnvironmentProfiles.ListEnvironmentProfilesError,
      },
      options,
    );
  }

  /**
   * Update Environment Profile
   *
   * @remarks
   * Updates the specified environment profile in Amazon DataZone.
   *
   * @returns Success
   *
   * @throws {@link EnvironmentProfiles.UpdateEnvironmentProfileError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateEnvironmentProfile(
    request: EnvironmentProfiles.UpdateEnvironmentProfileRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateEnvironmentProfileOutput, EnvironmentProfiles.UpdateEnvironmentProfileError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default(
          "/v2/domains/{domainIdentifier}/environment-profiles/{identifier}",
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
          schema: s.optional(s.lazy(() => v2DomainsEnvironmentProfilesRequestUpdateEnvironmentProfileSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateEnvironmentProfileOutputSchema },
        errorFactory: EnvironmentProfiles.UpdateEnvironmentProfileError,
      },
      options,
    );
  }
}

export namespace EnvironmentProfiles {
  export type CreateEnvironmentProfileRequest = {
    /** The ID of the Amazon DataZone domain in which this environment profile is created. */
    domainIdentifier: string;
    body?: V2DomainsEnvironmentProfilesRequest;
  };

  export class CreateEnvironmentProfileError extends ApiError {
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

    static readonly errors: ErrorDecoders<CreateEnvironmentProfileError> = [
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

  export type DeleteEnvironmentProfileRequest = {
    /** The ID of the Amazon DataZone domain in which the environment profile is deleted. */
    domainIdentifier: string;
    /** The ID of the environment profile that is deleted. */
    identifier: string;
  };

  export class DeleteEnvironmentProfileError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteEnvironmentProfileError> = [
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

  export type GetEnvironmentProfileRequest = {
    /** The ID of the Amazon DataZone domain in which this environment profile exists. */
    domainIdentifier: string;
    /** The ID of the environment profile. */
    identifier: string;
  };

  export class GetEnvironmentProfileError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetEnvironmentProfileError> = [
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

  export type ListEnvironmentProfilesRequest = {
    /** The identifier of the Amazon DataZone domain. */
    domainIdentifier: string;
    /**
     * The identifier of the Amazon Web Services account where you want to list environment
     * profiles.
     */
    awsAccountId?: string;
    /** The Amazon Web Services region where you want to list environment profiles. */
    awsAccountRegion?: string;
    /**
     * The identifier of the blueprint that was used to create the environment profiles that you
     * want to list.
     */
    environmentBlueprintIdentifier?: string;
    /** The identifier of the Amazon DataZone project. */
    projectIdentifier?: string;
    name?: string;
    /**
     * When the number of environment profiles is greater than the default value for the MaxResults
     * parameter, or if you explicitly specify a value for MaxResults that is less than the number
     * of environment profiles, the response includes a pagination token named NextToken. You can
     * specify this NextToken value in a subsequent call to ListEnvironmentProfiles to list the next
     * set of environment profiles.
     */
    nextToken?: string;
    /**
     * The maximum number of environment profiles to return in a single call to
     * ListEnvironmentProfiles. When the number of environment profiles to be listed is greater than
     * the value of MaxResults, the response contains a NextToken value that you can use in a
     * subsequent call to ListEnvironmentProfiles to list the next set of environment profiles.
     */
    maxResults?: number;
  };

  export class ListEnvironmentProfilesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListEnvironmentProfilesError> = [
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

  export type UpdateEnvironmentProfileRequest = {
    /**
     * The identifier of the Amazon DataZone domain in which an environment profile is to be
     * updated.
     */
    domainIdentifier: string;
    /** The identifier of the environment profile that is to be updated. */
    identifier: string;
    body?: V2DomainsEnvironmentProfilesRequestUpdateEnvironmentProfile;
  };

  export class UpdateEnvironmentProfileError extends ApiError {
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

    static readonly errors: ErrorDecoders<UpdateEnvironmentProfileError> = [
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
