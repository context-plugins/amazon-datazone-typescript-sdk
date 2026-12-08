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
import { createGlossaryOutputSchema, type CreateGlossaryOutput } from "../models/create-glossary-output.js";
import { getGlossaryOutputSchema, type GetGlossaryOutput } from "../models/get-glossary-output.js";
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
import { updateGlossaryOutputSchema, type UpdateGlossaryOutput } from "../models/update-glossary-output.js";
import {
  v2DomainsGlossariesRequestUpdateGlossarySchema,
  type V2DomainsGlossariesRequestUpdateGlossary,
} from "../models/v2-domains-glossaries-request-update-glossary.js";
import {
  v2DomainsGlossariesRequestSchema,
  type V2DomainsGlossariesRequest,
} from "../models/v2-domains-glossaries-request.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Glossaries {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Glossary
   *
   * @remarks
   * Creates an Amazon DataZone business glossary. Specifies that this is a create glossary policy.
   * A glossary serves as the central repository for business terminology and definitions within an
   * organization. It helps establish and maintain a common language across different departments
   * and teams, reducing miscommunication and ensuring consistent interpretation of business
   * concepts. Glossaries can include hierarchical relationships between terms, cross-references,
   * and links to actual data assets, making them invaluable for both business users and technical
   * teams trying to understand and use data correctly. Prerequisites: Domain must exist and be in
   * an active state. Owning project must exist and be accessible by the caller. The glossary name
   * must be unique within the domain.
   *
   * @returns Success
   *
   * @throws {@link Glossaries.CreateGlossaryError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createGlossary(
    request: Glossaries.CreateGlossaryRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateGlossaryOutput, Glossaries.CreateGlossaryError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v2/domains/{domainIdentifier}/glossaries"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v2DomainsGlossariesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createGlossaryOutputSchema },
        errorFactory: Glossaries.CreateGlossaryError,
      },
      options,
    );
  }

  /**
   * Delete Glossary
   *
   * @remarks
   * Deletes a business glossary in Amazon DataZone. Prerequisites: The glossary must be in DISABLED
   * state. The glossary must not have any glossary terms associated with it. The glossary must
   * exist in the specified domain. The caller must have the datazone:DeleteGlossary permission in
   * the domain and glossary. Glossary should not be linked to any active metadata forms.
   *
   * @returns Success
   *
   * @throws {@link Glossaries.DeleteGlossaryError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteGlossary(
    request: Glossaries.DeleteGlossaryRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Glossaries.DeleteGlossaryError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/v2/domains/{domainIdentifier}/glossaries/{identifier}"),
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
        errorFactory: Glossaries.DeleteGlossaryError,
      },
      options,
    );
  }

  /**
   * Get Glossary
   *
   * @remarks
   * Gets a business glossary in Amazon DataZone. Prerequisites: The specified glossary ID must
   * exist and be associated with the given domain. The caller must have the datazone:GetGlossary
   * permission on the domain.
   *
   * @returns Success
   *
   * @throws {@link Glossaries.GetGlossaryError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getGlossary(
    request: Glossaries.GetGlossaryRequest,
    options?: RequestOptions,
  ): ApiPromise<GetGlossaryOutput, Glossaries.GetGlossaryError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/domains/{domainIdentifier}/glossaries/{identifier}"),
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
        success: { kind: "json", schema: getGlossaryOutputSchema },
        errorFactory: Glossaries.GetGlossaryError,
      },
      options,
    );
  }

  /**
   * Update Glossary
   *
   * @remarks
   * Updates the business glossary in Amazon DataZone. Prerequisites: The glossary must exist in the
   * given domain. The caller must have the datazone:UpdateGlossary permission to update it. When
   * updating the name, the new name must be unique within the domain. The glossary must not be
   * deleted or in a terminal state.
   *
   * @returns Success
   *
   * @throws {@link Glossaries.UpdateGlossaryError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateGlossary(
    request: Glossaries.UpdateGlossaryRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateGlossaryOutput, Glossaries.UpdateGlossaryError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/v2/domains/{domainIdentifier}/glossaries/{identifier}"),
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
          schema: s.optional(s.lazy(() => v2DomainsGlossariesRequestUpdateGlossarySchema)),
        },
      },
      {
        success: { kind: "json", schema: updateGlossaryOutputSchema },
        errorFactory: Glossaries.UpdateGlossaryError,
      },
      options,
    );
  }
}

export namespace Glossaries {
  export type CreateGlossaryRequest = {
    /** The ID of the Amazon DataZone domain in which this business glossary is created. */
    domainIdentifier: string;
    body?: V2DomainsGlossariesRequest;
  };

  export class CreateGlossaryError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateGlossaryError> = [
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

  export type DeleteGlossaryRequest = {
    /** The ID of the Amazon DataZone domain in which the business glossary is deleted. */
    domainIdentifier: string;
    /** The ID of the business glossary that is deleted. */
    identifier: string;
  };

  export class DeleteGlossaryError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteGlossaryError> = [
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

  export type GetGlossaryRequest = {
    /** The ID of the Amazon DataZone domain in which this business glossary exists. */
    domainIdentifier: string;
    /** The ID of the business glossary. */
    identifier: string;
  };

  export class GetGlossaryError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetGlossaryError> = [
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

  export type UpdateGlossaryRequest = {
    /**
     * The identifier of the Amazon DataZone domain in which a business glossary is to be updated.
     */
    domainIdentifier: string;
    /** The identifier of the business glossary to be updated. */
    identifier: string;
    body?: V2DomainsGlossariesRequestUpdateGlossary;
  };

  export class UpdateGlossaryError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateGlossaryError> = [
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
}
