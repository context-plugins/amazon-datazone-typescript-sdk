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
  deleteLineageEventOutputSchema,
  type DeleteLineageEventOutput,
} from "../models/delete-lineage-event-output.js";
import {
  getLineageEventOutputSchema,
  type GetLineageEventOutput,
} from "../models/get-lineage-event-output.js";
import { getLineageNodeOutputSchema, type GetLineageNodeOutput } from "../models/get-lineage-node-output.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listLineageEventsOutputSchema,
  type ListLineageEventsOutput,
} from "../models/list-lineage-events-output.js";
import {
  postLineageEventOutputSchema,
  type PostLineageEventOutput,
} from "../models/post-lineage-event-output.js";
import {
  processingStatusListLineageEventsSchema,
  type ProcessingStatusListLineageEvents,
} from "../models/processing-status-list-lineage-events.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import { sortOrderSchema, type SortOrder } from "../models/sort-order.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { unauthorizedExceptionSchema, type UnauthorizedException } from "../models/unauthorized-exception.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Lineage {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete Lineage Event
   *
   * @remarks
   * Deletes the specified lineage event.
   *
   * @returns Success
   *
   * @throws {@link Lineage.DeleteLineageEventError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteLineageEvent(
    request: Lineage.DeleteLineageEventRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteLineageEventOutput, Lineage.DeleteLineageEventError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/v2/domains/{domainIdentifier}/lineage/events/{identifier}"),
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
        success: { kind: "json", schema: deleteLineageEventOutputSchema },
        errorFactory: Lineage.DeleteLineageEventError,
      },
      options,
    );
  }

  /**
   * Get Lineage Event
   *
   * @remarks
   * Describes the lineage event.
   *
   * @returns Success
   *
   * @throws {@link Lineage.GetLineageEventError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getLineageEvent(
    request: Lineage.GetLineageEventRequest,
    options?: RequestOptions,
  ): ApiPromise<GetLineageEventOutput, Lineage.GetLineageEventError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/domains/{domainIdentifier}/lineage/events/{identifier}"),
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
        success: { kind: "json", schema: getLineageEventOutputSchema },
        errorFactory: Lineage.GetLineageEventError,
      },
      options,
    );
  }

  /**
   * Get Lineage Node
   *
   * @remarks
   * Gets the data lineage node.
   *
   * @returns Success
   *
   * @throws {@link Lineage.GetLineageNodeError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getLineageNode(
    request: Lineage.GetLineageNodeRequest,
    options?: RequestOptions,
  ): ApiPromise<GetLineageNodeOutput, Lineage.GetLineageNodeError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/domains/{domainIdentifier}/lineage/nodes/{identifier}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() },
          { name: "identifier", value: request.identifier, schema: s.string() },
        ],
        query: [{ name: "timestamp", value: request.timestamp, schema: s.optional(s.string()) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getLineageNodeOutputSchema },
        errorFactory: Lineage.GetLineageNodeError,
      },
      options,
    );
  }

  /**
   * List Lineage Events
   *
   * @remarks
   * Lists lineage events.
   *
   * @returns Success
   *
   * @throws {@link Lineage.ListLineageEventsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listLineageEvents(
    request: Lineage.ListLineageEventsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListLineageEventsOutput, Lineage.ListLineageEventsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/domains/{domainIdentifier}/lineage/events"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() }],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "timestampAfter", value: request.timestampAfter, schema: s.optional(s.string()) },
          { name: "timestampBefore", value: request.timestampBefore, schema: s.optional(s.string()) },
          {
            name: "processingStatus",
            value: request.processingStatus,
            schema: s.optional(s.lazy(() => processingStatusListLineageEventsSchema)),
          },
          { name: "sortOrder", value: request.sortOrder, schema: s.optional(s.lazy(() => sortOrderSchema)) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listLineageEventsOutputSchema },
        errorFactory: Lineage.ListLineageEventsError,
      },
      options,
    );
  }

  /**
   * Post Lineage Event
   *
   * @remarks
   * Posts a data lineage event.
   *
   * @returns Success
   *
   * @throws {@link Lineage.PostLineageEventError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDatazoneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  postLineageEvent(
    request: Lineage.PostLineageEventRequest,
    options?: RequestOptions,
  ): ApiPromise<PostLineageEventOutput, Lineage.PostLineageEventError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v2/domains/{domainIdentifier}/lineage/events"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "domainIdentifier", value: request.domainIdentifier, schema: s.string() }],
        query: [],
        headers: [
          { name: "Client-Token", value: request.clientToken, schema: s.optional(s.string()) },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "json", value: request.body, schema: s.optional(s.string()) },
      },
      {
        success: { kind: "json", schema: postLineageEventOutputSchema },
        errorFactory: Lineage.PostLineageEventError,
      },
      options,
    );
  }
}

export namespace Lineage {
  export type DeleteLineageEventRequest = {
    /** The ID of the domain. */
    domainIdentifier: string;
    /** The ID of the lineage event. */
    identifier: string;
  };

  export class DeleteLineageEventError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteLineageEventError> = [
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

  export type GetLineageEventRequest = {
    /** The ID of the domain. */
    domainIdentifier: string;
    /** The ID of the lineage event. */
    identifier: string;
  };

  export class GetLineageEventError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetLineageEventError> = [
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

  export type GetLineageNodeRequest = {
    /** The ID of the domain in which you want to get the data lineage node. */
    domainIdentifier: string;
    /**
     * The ID of the data lineage node that you want to get. Both, a lineage node identifier
     * generated by Amazon DataZone and a sourceIdentifier of the lineage node are supported. If
     * sourceIdentifier is greater than 1800 characters, you can use lineage node identifier
     * generated by Amazon DataZone to get the node details.
     */
    identifier: string;
    /** The event time stamp for which you want to get the data lineage node. */
    timestamp?: string;
  };

  export class GetLineageNodeError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetLineageNodeError> = [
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

  export type ListLineageEventsRequest = {
    /** The ID of the domain where you want to list lineage events. */
    domainIdentifier: string;
    /**
     * The maximum number of lineage events to return in a single call to ListLineageEvents. When
     * the number of lineage events to be listed is greater than the value of MaxResults, the
     * response contains a NextToken value that you can use in a subsequent call to
     * ListLineageEvents to list the next set of lineage events.
     */
    maxResults?: number;
    /** The after timestamp of a lineage event. */
    timestampAfter?: string;
    /** The before timestamp of a lineage event. */
    timestampBefore?: string;
    /** The processing status of a lineage event. */
    processingStatus?: ProcessingStatusListLineageEvents;
    /** The sort order of the lineage events. */
    sortOrder?: SortOrder;
    /**
     * When the number of lineage events is greater than the default value for the MaxResults
     * parameter, or if you explicitly specify a value for MaxResults that is less than the number
     * of lineage events, the response includes a pagination token named NextToken. You can specify
     * this NextToken value in a subsequent call to ListLineageEvents to list the next set of
     * lineage events.
     */
    nextToken?: string;
  };

  export class ListLineageEventsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListLineageEventsError> = [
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

  export type PostLineageEventRequest = {
    /** The ID of the domain where you want to post a data lineage event. */
    domainIdentifier: string;
    /**
     * A unique, case-sensitive identifier that is provided to ensure the idempotency of the
     * request.
     */
    clientToken?: string;
    body?: string;
  };

  export class PostLineageEventError extends ApiError {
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

    static readonly errors: ErrorDecoders<PostLineageEventError> = [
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
