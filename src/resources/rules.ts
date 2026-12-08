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
import { createRuleOutputSchema, type CreateRuleOutput } from "../models/create-rule-output.js";
import { getRuleOutputSchema, type GetRuleOutput } from "../models/get-rule-output.js";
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
import { updateRuleOutputSchema, type UpdateRuleOutput } from "../models/update-rule-output.js";
import {
  v2DomainsRulesRequestUpdateRuleSchema,
  type V2DomainsRulesRequestUpdateRule,
} from "../models/v2-domains-rules-request-update-rule.js";
import {
  v2DomainsRulesRequestSchema,
  type V2DomainsRulesRequest,
} from "../models/v2-domains-rules-request.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Rules {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Rule
   *
   * @remarks
   * Creates a rule in Amazon DataZone. A rule is a formal agreement that enforces specific
   * requirements across user workflows (e.g., publishing assets to the catalog, requesting
   * subscriptions, creating projects) within the Amazon DataZone data portal. These rules help
   * maintain consistency, ensure compliance, and uphold governance standards in data management
   * processes. For instance, a metadata enforcement rule can specify the required information for
   * creating a subscription request or publishing a data asset to the catalog, ensuring alignment
   * with organizational standards.
   *
   * @returns Success
   *
   * @throws {@link Rules.CreateRuleError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createRule(
    request: Rules.CreateRuleRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateRuleOutput, Rules.CreateRuleError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v2/domains/{domainIdentifier}/rules"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v2DomainsRulesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createRuleOutputSchema },
        errorFactory: Rules.CreateRuleError,
      },
      options,
    );
  }

  /**
   * Delete Rule
   *
   * @remarks
   * Deletes a rule in Amazon DataZone. A rule is a formal agreement that enforces specific
   * requirements across user workflows (e.g., publishing assets to the catalog, requesting
   * subscriptions, creating projects) within the Amazon DataZone data portal. These rules help
   * maintain consistency, ensure compliance, and uphold governance standards in data management
   * processes. For instance, a metadata enforcement rule can specify the required information for
   * creating a subscription request or publishing a data asset to the catalog, ensuring alignment
   * with organizational standards.
   *
   * @returns Success
   *
   * @throws {@link Rules.DeleteRuleError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteRule(
    request: Rules.DeleteRuleRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Rules.DeleteRuleError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/v2/domains/{domainIdentifier}/rules/{identifier}"),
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
        errorFactory: Rules.DeleteRuleError,
      },
      options,
    );
  }

  /**
   * Get Rule
   *
   * @remarks
   * Gets the details of a rule in Amazon DataZone. A rule is a formal agreement that enforces
   * specific requirements across user workflows (e.g., publishing assets to the catalog, requesting
   * subscriptions, creating projects) within the Amazon DataZone data portal. These rules help
   * maintain consistency, ensure compliance, and uphold governance standards in data management
   * processes. For instance, a metadata enforcement rule can specify the required information for
   * creating a subscription request or publishing a data asset to the catalog, ensuring alignment
   * with organizational standards.
   *
   * @returns Success
   *
   * @throws {@link Rules.GetRuleError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getRule(
    request: Rules.GetRuleRequest,
    options?: RequestOptions,
  ): ApiPromise<GetRuleOutput, Rules.GetRuleError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/domains/{domainIdentifier}/rules/{identifier}"),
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
        success: { kind: "json", schema: getRuleOutputSchema },
        errorFactory: Rules.GetRuleError,
      },
      options,
    );
  }

  /**
   * Update Rule
   *
   * @remarks
   * Updates a rule. In Amazon DataZone, a rule is a formal agreement that enforces specific
   * requirements across user workflows (e.g., publishing assets to the catalog, requesting
   * subscriptions, creating projects) within the Amazon DataZone data portal. These rules help
   * maintain consistency, ensure compliance, and uphold governance standards in data management
   * processes. For instance, a metadata enforcement rule can specify the required information for
   * creating a subscription request or publishing a data asset to the catalog, ensuring alignment
   * with organizational standards.
   *
   * @returns Success
   *
   * @throws {@link Rules.UpdateRuleError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateRule(
    request: Rules.UpdateRuleRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateRuleOutput, Rules.UpdateRuleError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/v2/domains/{domainIdentifier}/rules/{identifier}"),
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
          schema: s.optional(s.lazy(() => v2DomainsRulesRequestUpdateRuleSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateRuleOutputSchema },
        errorFactory: Rules.UpdateRuleError,
      },
      options,
    );
  }
}

export namespace Rules {
  export type CreateRuleRequest = {
    /** The ID of the domain where the rule is created. */
    domainIdentifier: string;
    body?: V2DomainsRulesRequest;
  };

  export class CreateRuleError extends ApiError {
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

    static readonly errors: ErrorDecoders<CreateRuleError> = [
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

  export type DeleteRuleRequest = {
    /** The ID of the domain that where the rule is to be deleted. */
    domainIdentifier: string;
    /** The ID of the rule that is to be deleted. */
    identifier: string;
  };

  export class DeleteRuleError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteRuleError> = [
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

  export type GetRuleRequest = {
    /** The ID of the domain where the GetRule action is to be invoked. */
    domainIdentifier: string;
    /** The ID of the rule. */
    identifier: string;
    /** The revision of the rule. */
    revision?: string;
  };

  export class GetRuleError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetRuleError> = [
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

  export type UpdateRuleRequest = {
    /** The ID of the domain in which a rule is to be updated. */
    domainIdentifier: string;
    /** The ID of the rule that is to be updated */
    identifier: string;
    body?: V2DomainsRulesRequestUpdateRule;
  };

  export class UpdateRuleError extends ApiError {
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

    static readonly errors: ErrorDecoders<UpdateRuleError> = [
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
