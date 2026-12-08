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
  createGroupProfileOutputSchema,
  type CreateGroupProfileOutput,
} from "../models/create-group-profile-output.js";
import {
  getGroupProfileOutputSchema,
  type GetGroupProfileOutput,
} from "../models/get-group-profile-output.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { unauthorizedExceptionSchema, type UnauthorizedException } from "../models/unauthorized-exception.js";
import {
  updateGroupProfileOutputSchema,
  type UpdateGroupProfileOutput,
} from "../models/update-group-profile-output.js";
import {
  v2DomainsGroupProfilesRequestUpdateGroupProfileSchema,
  type V2DomainsGroupProfilesRequestUpdateGroupProfile,
} from "../models/v2-domains-group-profiles-request-update-group-profile.js";
import {
  v2DomainsGroupProfilesRequestSchema,
  type V2DomainsGroupProfilesRequest,
} from "../models/v2-domains-group-profiles-request.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class GroupProfiles {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Group Profile
   *
   * @remarks
   * Creates a group profile in Amazon DataZone.
   *
   * @returns Success
   *
   * @throws {@link GroupProfiles.CreateGroupProfileError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createGroupProfile(
    request: GroupProfiles.CreateGroupProfileRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateGroupProfileOutput, GroupProfiles.CreateGroupProfileError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v2/domains/{domainIdentifier}/group-profiles"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v2DomainsGroupProfilesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createGroupProfileOutputSchema },
        errorFactory: GroupProfiles.CreateGroupProfileError,
      },
      options,
    );
  }

  /**
   * Get Group Profile
   *
   * @remarks
   * Gets a group profile in Amazon DataZone.
   *
   * @returns Success
   *
   * @throws {@link GroupProfiles.GetGroupProfileError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getGroupProfile(
    request: GroupProfiles.GetGroupProfileRequest,
    options?: RequestOptions,
  ): ApiPromise<GetGroupProfileOutput, GroupProfiles.GetGroupProfileError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/domains/{domainIdentifier}/group-profiles/{groupIdentifier}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() },
          { name: "groupIdentifier", value: request.groupIdentifier, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getGroupProfileOutputSchema },
        errorFactory: GroupProfiles.GetGroupProfileError,
      },
      options,
    );
  }

  /**
   * Update Group Profile
   *
   * @remarks
   * Updates the specified group profile in Amazon DataZone.
   *
   * @returns Success
   *
   * @throws {@link GroupProfiles.UpdateGroupProfileError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateGroupProfile(
    request: GroupProfiles.UpdateGroupProfileRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateGroupProfileOutput, GroupProfiles.UpdateGroupProfileError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/v2/domains/{domainIdentifier}/group-profiles/{groupIdentifier}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() },
          { name: "groupIdentifier", value: request.groupIdentifier, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v2DomainsGroupProfilesRequestUpdateGroupProfileSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateGroupProfileOutputSchema },
        errorFactory: GroupProfiles.UpdateGroupProfileError,
      },
      options,
    );
  }
}

export namespace GroupProfiles {
  export type CreateGroupProfileRequest = {
    /** The identifier of the Amazon DataZone domain in which the group profile is created. */
    domainIdentifier: string;
    body?: V2DomainsGroupProfilesRequest;
  };

  export class CreateGroupProfileError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateGroupProfileError> = [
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

  export type GetGroupProfileRequest = {
    /** The identifier of the Amazon DataZone domain in which the group profile exists. */
    domainIdentifier: string;
    /** The identifier of the group profile. */
    groupIdentifier: string;
  };

  export class GetGroupProfileError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetGroupProfileError> = [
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

  export type UpdateGroupProfileRequest = {
    /** The identifier of the Amazon DataZone domain in which a group profile is updated. */
    domainIdentifier: string;
    /** The identifier of the group profile that is updated. */
    groupIdentifier: string;
    body?: V2DomainsGroupProfilesRequestUpdateGroupProfile;
  };

  export class UpdateGroupProfileError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateGroupProfileError> = [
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
