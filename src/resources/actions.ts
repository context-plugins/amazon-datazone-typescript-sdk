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
  createEnvironmentActionOutputSchema,
  type CreateEnvironmentActionOutput,
} from "../models/create-environment-action-output.js";
import {
  getEnvironmentActionOutputSchema,
  type GetEnvironmentActionOutput,
} from "../models/get-environment-action-output.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listEnvironmentActionsOutputSchema,
  type ListEnvironmentActionsOutput,
} from "../models/list-environment-actions-output.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { unauthorizedExceptionSchema, type UnauthorizedException } from "../models/unauthorized-exception.js";
import {
  updateEnvironmentActionOutputSchema,
  type UpdateEnvironmentActionOutput,
} from "../models/update-environment-action-output.js";
import {
  v2DomainsEnvironmentsActionsIdentifierRequestSchema,
  type V2DomainsEnvironmentsActionsIdentifierRequest,
} from "../models/v2-domains-environments-actions-identifier-request.js";
import {
  v2DomainsEnvironmentsActionsRequestSchema,
  type V2DomainsEnvironmentsActionsRequest,
} from "../models/v2-domains-environments-actions-request.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Actions {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Environment Action
   *
   * @remarks
   * Creates an action for the environment, for example, creates a console link for an analytics
   * tool that is available in this environment.
   *
   * @returns Success
   *
   * @throws {@link Actions.CreateEnvironmentActionError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createEnvironmentAction(
    request: Actions.CreateEnvironmentActionRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateEnvironmentActionOutput, Actions.CreateEnvironmentActionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/v2/domains/{domainIdentifier}/environments/{environmentIdentifier}/actions",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() },
          { name: "environmentIdentifier", value: request.environmentIdentifier, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v2DomainsEnvironmentsActionsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createEnvironmentActionOutputSchema },
        errorFactory: Actions.CreateEnvironmentActionError,
      },
      options,
    );
  }

  /**
   * Delete Environment Action
   *
   * @remarks
   * Deletes an action for the environment, for example, deletes a console link for an analytics
   * tool that is available in this environment.
   *
   * @returns Success
   *
   * @throws {@link Actions.DeleteEnvironmentActionError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteEnvironmentAction(
    request: Actions.DeleteEnvironmentActionRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Actions.DeleteEnvironmentActionError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default(
          "/v2/domains/{domainIdentifier}/environments/{environmentIdentifier}/actions/{identifier}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() },
          { name: "environmentIdentifier", value: request.environmentIdentifier, schema: s.string() },
          { name: "identifier", value: request.identifier, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Actions.DeleteEnvironmentActionError,
      },
      options,
    );
  }

  /**
   * Get Environment Action
   *
   * @remarks
   * Gets the specified environment action.
   *
   * @returns Success
   *
   * @throws {@link Actions.GetEnvironmentActionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getEnvironmentAction(
    request: Actions.GetEnvironmentActionRequest,
    options?: RequestOptions,
  ): ApiPromise<GetEnvironmentActionOutput, Actions.GetEnvironmentActionError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/v2/domains/{domainIdentifier}/environments/{environmentIdentifier}/actions/{identifier}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() },
          { name: "environmentIdentifier", value: request.environmentIdentifier, schema: s.string() },
          { name: "identifier", value: request.identifier, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getEnvironmentActionOutputSchema },
        errorFactory: Actions.GetEnvironmentActionError,
      },
      options,
    );
  }

  /**
   * List Environment Actions
   *
   * @remarks
   * Lists existing environment actions.
   *
   * @returns Success
   *
   * @throws {@link Actions.ListEnvironmentActionsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listEnvironmentActions(
    request: Actions.ListEnvironmentActionsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListEnvironmentActionsOutput, Actions.ListEnvironmentActionsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/v2/domains/{domainIdentifier}/environments/{environmentIdentifier}/actions",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() },
          { name: "environmentIdentifier", value: request.environmentIdentifier, schema: s.string() },
        ],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listEnvironmentActionsOutputSchema },
        errorFactory: Actions.ListEnvironmentActionsError,
      },
      options,
    );
  }

  /**
   * Update Environment Action
   *
   * @remarks
   * Updates an environment action.
   *
   * @returns Success
   *
   * @throws {@link Actions.UpdateEnvironmentActionError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateEnvironmentAction(
    request: Actions.UpdateEnvironmentActionRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateEnvironmentActionOutput, Actions.UpdateEnvironmentActionError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default(
          "/v2/domains/{domainIdentifier}/environments/{environmentIdentifier}/actions/{identifier}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() },
          { name: "environmentIdentifier", value: request.environmentIdentifier, schema: s.string() },
          { name: "identifier", value: request.identifier, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v2DomainsEnvironmentsActionsIdentifierRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateEnvironmentActionOutputSchema },
        errorFactory: Actions.UpdateEnvironmentActionError,
      },
      options,
    );
  }
}

export namespace Actions {
  export type CreateEnvironmentActionRequest = {
    /** The ID of the Amazon DataZone domain in which the environment action is created. */
    domainIdentifier: string;
    /** The ID of the environment in which the environment action is created. */
    environmentIdentifier: string;
    body?: V2DomainsEnvironmentsActionsRequest;
  };

  export class CreateEnvironmentActionError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateEnvironmentActionError> = [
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

  export type DeleteEnvironmentActionRequest = {
    /** The ID of the Amazon DataZone domain in which an environment action is deleted. */
    domainIdentifier: string;
    /** The ID of the environment where an environment action is deleted. */
    environmentIdentifier: string;
    /** The ID of the environment action that is deleted. */
    identifier: string;
  };

  export class DeleteEnvironmentActionError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteEnvironmentActionError> = [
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

  export type GetEnvironmentActionRequest = {
    /** The ID of the Amazon DataZone domain in which the GetEnvironmentAction API is invoked. */
    domainIdentifier: string;
    /** The environment ID of the environment action. */
    environmentIdentifier: string;
    /** The ID of the environment action */
    identifier: string;
  };

  export class GetEnvironmentActionError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetEnvironmentActionError> = [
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

  export type ListEnvironmentActionsRequest = {
    /** The ID of the Amazon DataZone domain in which the environment actions are listed. */
    domainIdentifier: string;
    /** The ID of the envrironment whose environment actions are listed. */
    environmentIdentifier: string;
    /**
     * When the number of environment actions is greater than the default value for the MaxResults
     * parameter, or if you explicitly specify a value for MaxResults that is less than the number
     * of environment actions, the response includes a pagination token named NextToken. You can
     * specify this NextToken value in a subsequent call to ListEnvironmentActions to list the next
     * set of environment actions.
     */
    nextToken?: string;
    /**
     * The maximum number of environment actions to return in a single call to
     * ListEnvironmentActions. When the number of environment actions to be listed is greater than
     * the value of MaxResults, the response contains a NextToken value that you can use in a
     * subsequent call to ListEnvironmentActions to list the next set of environment actions.
     */
    maxResults?: number;
  };

  export class ListEnvironmentActionsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListEnvironmentActionsError> = [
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

  export type UpdateEnvironmentActionRequest = {
    /** The domain ID of the environment action. */
    domainIdentifier: string;
    /** The environment ID of the environment action. */
    environmentIdentifier: string;
    /** The ID of the environment action. */
    identifier: string;
    body?: V2DomainsEnvironmentsActionsIdentifierRequest;
  };

  export class UpdateEnvironmentActionError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateEnvironmentActionError> = [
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
