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
  createGlossaryTermOutputSchema,
  type CreateGlossaryTermOutput,
} from "../models/create-glossary-term-output.js";
import {
  getGlossaryTermOutputSchema,
  type GetGlossaryTermOutput,
} from "../models/get-glossary-term-output.js";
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
  updateGlossaryTermOutputSchema,
  type UpdateGlossaryTermOutput,
} from "../models/update-glossary-term-output.js";
import {
  v2DomainsGlossaryTermsRequestUpdateGlossaryTermSchema,
  type V2DomainsGlossaryTermsRequestUpdateGlossaryTerm,
} from "../models/v2-domains-glossary-terms-request-update-glossary-term.js";
import {
  v2DomainsGlossaryTermsRequestSchema,
  type V2DomainsGlossaryTermsRequest,
} from "../models/v2-domains-glossary-terms-request.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class GlossaryTerms {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Glossary Term
   *
   * @remarks
   * Creates a business glossary term. A glossary term represents an individual entry within the
   * Amazon DataZone glossary, serving as a standardized definition for a specific business concept
   * or data element. Each term can include rich metadata such as detailed definitions, synonyms,
   * related terms, and usage examples. Glossary terms can be linked directly to data assets,
   * providing business context to technical data elements. This linking capability helps users
   * understand the business meaning of data fields and ensures consistent interpretation across
   * different systems and teams. Terms can also have relationships with other terms, creating a
   * semantic network that reflects the complexity of business concepts. Prerequisites: Domain must
   * exist. Glossary must exist. The term name must be unique within the glossary. Ensure term does
   * not conflict with existing terms in hierarchy.
   *
   * @returns Success
   *
   * @throws {@link GlossaryTerms.CreateGlossaryTermError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createGlossaryTerm(
    request: GlossaryTerms.CreateGlossaryTermRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateGlossaryTermOutput, GlossaryTerms.CreateGlossaryTermError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v2/domains/{domainIdentifier}/glossary-terms"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v2DomainsGlossaryTermsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createGlossaryTermOutputSchema },
        errorFactory: GlossaryTerms.CreateGlossaryTermError,
      },
      options,
    );
  }

  /**
   * Delete Glossary Term
   *
   * @remarks
   * Deletes a business glossary term in Amazon DataZone. Prerequisites: Glossary term must exist
   * and be active. The term must not be linked to other assets or child terms. Caller must have
   * delete permissions in the domain/glossary. Ensure all associations (such as to assets or parent
   * terms) are removed before deletion.
   *
   * @returns Success
   *
   * @throws {@link GlossaryTerms.DeleteGlossaryTermError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteGlossaryTerm(
    request: GlossaryTerms.DeleteGlossaryTermRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, GlossaryTerms.DeleteGlossaryTermError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/v2/domains/{domainIdentifier}/glossary-terms/{identifier}"),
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
        errorFactory: GlossaryTerms.DeleteGlossaryTermError,
      },
      options,
    );
  }

  /**
   * Get Glossary Term
   *
   * @remarks
   * Gets a business glossary term in Amazon DataZone. Prerequisites: Glossary term with identifier
   * must exist in the domain. User must have permission on the glossary term. Domain must be
   * accessible and active.
   *
   * @returns Success
   *
   * @throws {@link GlossaryTerms.GetGlossaryTermError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getGlossaryTerm(
    request: GlossaryTerms.GetGlossaryTermRequest,
    options?: RequestOptions,
  ): ApiPromise<GetGlossaryTermOutput, GlossaryTerms.GetGlossaryTermError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/domains/{domainIdentifier}/glossary-terms/{identifier}"),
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
        success: { kind: "json", schema: getGlossaryTermOutputSchema },
        errorFactory: GlossaryTerms.GetGlossaryTermError,
      },
      options,
    );
  }

  /**
   * Update Glossary Term
   *
   * @remarks
   * Updates a business glossary term in Amazon DataZone. Prerequisites: Glossary term must exist in
   * the specified domain. New name must not conflict with existing terms in the same glossary. User
   * must have permissions on the term. The term must not be in DELETED status.
   *
   * @returns Success
   *
   * @throws {@link GlossaryTerms.UpdateGlossaryTermError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateGlossaryTerm(
    request: GlossaryTerms.UpdateGlossaryTermRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateGlossaryTermOutput, GlossaryTerms.UpdateGlossaryTermError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/v2/domains/{domainIdentifier}/glossary-terms/{identifier}"),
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
          schema: s.optional(s.lazy(() => v2DomainsGlossaryTermsRequestUpdateGlossaryTermSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateGlossaryTermOutputSchema },
        errorFactory: GlossaryTerms.UpdateGlossaryTermError,
      },
      options,
    );
  }
}

export namespace GlossaryTerms {
  export type CreateGlossaryTermRequest = {
    /** The ID of the Amazon DataZone domain in which this business glossary term is created. */
    domainIdentifier: string;
    body?: V2DomainsGlossaryTermsRequest;
  };

  export class CreateGlossaryTermError extends ApiError {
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

    static readonly errors: ErrorDecoders<CreateGlossaryTermError> = [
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

  export type DeleteGlossaryTermRequest = {
    /** The ID of the Amazon DataZone domain in which the business glossary term is deleted. */
    domainIdentifier: string;
    /** The ID of the business glossary term that is deleted. */
    identifier: string;
  };

  export class DeleteGlossaryTermError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteGlossaryTermError> = [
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

  export type GetGlossaryTermRequest = {
    /** The ID of the Amazon DataZone domain in which this business glossary term exists. */
    domainIdentifier: string;
    /** The ID of the business glossary term. */
    identifier: string;
  };

  export class GetGlossaryTermError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetGlossaryTermError> = [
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

  export type UpdateGlossaryTermRequest = {
    /**
     * The identifier of the Amazon DataZone domain in which a business glossary term is to be
     * updated.
     */
    domainIdentifier: string;
    /** The identifier of the business glossary term that is to be updated. */
    identifier: string;
    body?: V2DomainsGlossaryTermsRequestUpdateGlossaryTerm;
  };

  export class UpdateGlossaryTermError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateGlossaryTermError> = [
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
