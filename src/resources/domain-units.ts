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
  createDomainUnitOutputSchema,
  type CreateDomainUnitOutput,
} from "../models/create-domain-unit-output.js";
import { getDomainUnitOutputSchema, type GetDomainUnitOutput } from "../models/get-domain-unit-output.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listDomainUnitsForParentOutputSchema,
  type ListDomainUnitsForParentOutput,
} from "../models/list-domain-units-for-parent-output.js";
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
  updateDomainUnitOutputSchema,
  type UpdateDomainUnitOutput,
} from "../models/update-domain-unit-output.js";
import {
  v2DomainsDomainUnitsRequestUpdateDomainUnitSchema,
  type V2DomainsDomainUnitsRequestUpdateDomainUnit,
} from "../models/v2-domains-domain-units-request-update-domain-unit.js";
import {
  v2DomainsDomainUnitsRequestSchema,
  type V2DomainsDomainUnitsRequest,
} from "../models/v2-domains-domain-units-request.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class DomainUnits {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Domain Unit
   *
   * @remarks
   * Creates a domain unit in Amazon DataZone.
   *
   * @returns Success
   *
   * @throws {@link DomainUnits.CreateDomainUnitError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createDomainUnit(
    request: DomainUnits.CreateDomainUnitRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateDomainUnitOutput, DomainUnits.CreateDomainUnitError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v2/domains/{domainIdentifier}/domain-units"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v2DomainsDomainUnitsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createDomainUnitOutputSchema },
        errorFactory: DomainUnits.CreateDomainUnitError,
      },
      options,
    );
  }

  /**
   * Delete Domain Unit
   *
   * @remarks
   * Deletes a domain unit.
   *
   * @returns Success
   *
   * @throws {@link DomainUnits.DeleteDomainUnitError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteDomainUnit(
    request: DomainUnits.DeleteDomainUnitRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, DomainUnits.DeleteDomainUnitError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/v2/domains/{domainIdentifier}/domain-units/{identifier}"),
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
        errorFactory: DomainUnits.DeleteDomainUnitError,
      },
      options,
    );
  }

  /**
   * Get Domain Unit
   *
   * @remarks
   * Gets the details of the specified domain unit.
   *
   * @returns Success
   *
   * @throws {@link DomainUnits.GetDomainUnitError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getDomainUnit(
    request: DomainUnits.GetDomainUnitRequest,
    options?: RequestOptions,
  ): ApiPromise<GetDomainUnitOutput, DomainUnits.GetDomainUnitError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/domains/{domainIdentifier}/domain-units/{identifier}"),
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
        success: { kind: "json", schema: getDomainUnitOutputSchema },
        errorFactory: DomainUnits.GetDomainUnitError,
      },
      options,
    );
  }

  /**
   * List Domain Units For Parent
   *
   * @remarks
   * Lists child domain units for the specified parent domain unit.
   *
   * @returns Success
   *
   * @throws {@link DomainUnits.ListDomainUnitsForParentError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listDomainUnitsForParent(
    request: DomainUnits.ListDomainUnitsForParentRequest,
    options?: RequestOptions,
  ): ApiPromise<ListDomainUnitsForParentOutput, DomainUnits.ListDomainUnitsForParentError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/domains/{domainIdentifier}/domain-units"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() }],
        query: [
          {
            name: "parentDomainUnitIdentifier",
            value: request.parentDomainUnitIdentifier,
            schema: s.string(),
          },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listDomainUnitsForParentOutputSchema },
        errorFactory: DomainUnits.ListDomainUnitsForParentError,
      },
      options,
    );
  }

  /**
   * Update Domain Unit
   *
   * @remarks
   * Updates the domain unit.
   *
   * @returns Success
   *
   * @throws {@link DomainUnits.UpdateDomainUnitError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateDomainUnit(
    request: DomainUnits.UpdateDomainUnitRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateDomainUnitOutput, DomainUnits.UpdateDomainUnitError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/v2/domains/{domainIdentifier}/domain-units/{identifier}"),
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
          schema: s.optional(s.lazy(() => v2DomainsDomainUnitsRequestUpdateDomainUnitSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateDomainUnitOutputSchema },
        errorFactory: DomainUnits.UpdateDomainUnitError,
      },
      options,
    );
  }
}

export namespace DomainUnits {
  export type CreateDomainUnitRequest = {
    /** The ID of the domain where you want to crate a domain unit. */
    domainIdentifier: string;
    body?: V2DomainsDomainUnitsRequest;
  };

  export class CreateDomainUnitError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateDomainUnitError> = [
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

  export type DeleteDomainUnitRequest = {
    /** The ID of the domain where you want to delete a domain unit. */
    domainIdentifier: string;
    /** The ID of the domain unit that you want to delete. */
    identifier: string;
  };

  export class DeleteDomainUnitError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteDomainUnitError> = [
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

  export type GetDomainUnitRequest = {
    /** The ID of the domain where you want to get a domain unit. */
    domainIdentifier: string;
    /** The identifier of the domain unit that you want to get. */
    identifier: string;
  };

  export class GetDomainUnitError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetDomainUnitError> = [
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

  export type ListDomainUnitsForParentRequest = {
    /** The ID of the domain in which you want to list domain units for a parent domain unit. */
    domainIdentifier: string;
    /** The ID of the parent domain unit. */
    parentDomainUnitIdentifier: string;
    /**
     * The maximum number of domain units to return in a single call to ListDomainUnitsForParent.
     * When the number of domain units to be listed is greater than the value of MaxResults, the
     * response contains a NextToken value that you can use in a subsequent call to
     * ListDomainUnitsForParent to list the next set of domain units.
     */
    maxResults?: number;
    /**
     * When the number of domain units is greater than the default value for the MaxResults
     * parameter, or if you explicitly specify a value for MaxResults that is less than the number
     * of domain units, the response includes a pagination token named NextToken. You can specify
     * this NextToken value in a subsequent call to ListDomainUnitsForParent to list the next set of
     * domain units.
     */
    nextToken?: string;
  };

  export class ListDomainUnitsForParentError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListDomainUnitsForParentError> = [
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

  export type UpdateDomainUnitRequest = {
    /** The ID of the domain where you want to update a domain unit. */
    domainIdentifier: string;
    /** The ID of the domain unit that you want to update. */
    identifier: string;
    body?: V2DomainsDomainUnitsRequestUpdateDomainUnit;
  };

  export class UpdateDomainUnitError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateDomainUnitError> = [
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
