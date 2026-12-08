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
import {
  createUserProfileOutputSchema,
  type CreateUserProfileOutput,
} from "../models/create-user-profile-output.js";
import { getUserProfileOutputSchema, type GetUserProfileOutput } from "../models/get-user-profile-output.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { typeGetUserProfileSchema, type TypeGetUserProfile } from "../models/type-get-user-profile.js";
import { unauthorizedExceptionSchema, type UnauthorizedException } from "../models/unauthorized-exception.js";
import {
  updateUserProfileOutputSchema,
  type UpdateUserProfileOutput,
} from "../models/update-user-profile-output.js";
import {
  v2DomainsUserProfilesRequestUpdateUserProfileSchema,
  type V2DomainsUserProfilesRequestUpdateUserProfile,
} from "../models/v2-domains-user-profiles-request-update-user-profile.js";
import {
  v2DomainsUserProfilesRequestSchema,
  type V2DomainsUserProfilesRequest,
} from "../models/v2-domains-user-profiles-request.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class UserProfiles {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create User Profile
   *
   * @remarks
   * Creates a user profile in Amazon DataZone.
   *
   * @returns Success
   *
   * @throws {@link UserProfiles.CreateUserProfileError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createUserProfile(
    request: UserProfiles.CreateUserProfileRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateUserProfileOutput, UserProfiles.CreateUserProfileError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v2/domains/{domainIdentifier}/user-profiles"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v2DomainsUserProfilesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createUserProfileOutputSchema },
        errorFactory: UserProfiles.CreateUserProfileError,
      },
      options,
    );
  }

  /**
   * Get User Profile
   *
   * @remarks
   * Gets a user profile in Amazon DataZone.
   *
   * @returns Success
   *
   * @throws {@link UserProfiles.GetUserProfileError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getUserProfile(
    request: UserProfiles.GetUserProfileRequest,
    options?: RequestOptions,
  ): ApiPromise<GetUserProfileOutput, UserProfiles.GetUserProfileError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/domains/{domainIdentifier}/user-profiles/{userIdentifier}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() },
          { name: "userIdentifier", value: request.userIdentifier, schema: s.string() },
        ],
        query: [
          { name: "type", value: request.type, schema: s.optional(s.lazy(() => typeGetUserProfileSchema)) },
          { name: "sessionName", value: request.sessionName, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getUserProfileOutputSchema },
        errorFactory: UserProfiles.GetUserProfileError,
      },
      options,
    );
  }

  /**
   * Update User Profile
   *
   * @remarks
   * Updates the specified user profile in Amazon DataZone.
   *
   * @returns Success
   *
   * @throws {@link UserProfiles.UpdateUserProfileError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateUserProfile(
    request: UserProfiles.UpdateUserProfileRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateUserProfileOutput, UserProfiles.UpdateUserProfileError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/v2/domains/{domainIdentifier}/user-profiles/{userIdentifier}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() },
          { name: "userIdentifier", value: request.userIdentifier, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v2DomainsUserProfilesRequestUpdateUserProfileSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateUserProfileOutputSchema },
        errorFactory: UserProfiles.UpdateUserProfileError,
      },
      options,
    );
  }
}

export namespace UserProfiles {
  export type CreateUserProfileRequest = {
    /** The identifier of the Amazon DataZone domain in which a user profile is created. */
    domainIdentifier: string;
    body?: V2DomainsUserProfilesRequest;
  };

  export class CreateUserProfileError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateUserProfileError> = [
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

  export type GetUserProfileRequest = {
    /** the ID of the Amazon DataZone domain the data portal of which you want to get. */
    domainIdentifier: string;
    /** The identifier of the user for which you want to get the user profile. */
    userIdentifier: string;
    /** The type of the user profile. */
    type?: TypeGetUserProfile;
    /** The session name for IAM role sessions. */
    sessionName?: string;
  };

  export class GetUserProfileError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetUserProfileError> = [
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

  export type UpdateUserProfileRequest = {
    /** The identifier of the Amazon DataZone domain in which a user profile is updated. */
    domainIdentifier: string;
    /** The identifier of the user whose user profile is to be updated. */
    userIdentifier: string;
    body?: V2DomainsUserProfilesRequestUpdateUserProfile;
  };

  export class UpdateUserProfileError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateUserProfileError> = [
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
}
