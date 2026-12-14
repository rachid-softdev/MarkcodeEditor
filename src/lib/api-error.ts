import { NextResponse } from "next/server";

// ==========================================
// One vocabulary for every API failure
// ==========================================
// Each route caught its own errors and returned `{ error: "..." }` with a 500,
// so an expired session, a malformed body and a database outage all looked the
// same to the client, and the raw driver message went to `console.error`.
//
// This module decides once what a failure means: a stable code, the HTTP
// status, a message safe to display, and whether the caller may retry.

export type ErrorCategory =
  | "auth"
  | "validation"
  | "not_found"
  | "conflict"
  | "rate_limit"
  | "upstream"
  | "internal";

export type ErrorSeverity = "warn" | "error" | "fatal";

export interface AppErrorOptions {
  code: string;
  status: number;
  category: ErrorCategory;
  userMessage: string;
  severity?: ErrorSeverity;
  technicalMessage?: string;
  fieldErrors?: Record<string, string>;
  retryable?: boolean;
  cause?: unknown;
}

export class AppError extends Error {
  readonly code: string;
  readonly status: number;
  readonly category: ErrorCategory;
  readonly severity: ErrorSeverity;
  readonly userMessage: string;
  readonly fieldErrors: Record<string, string> | undefined;
  readonly retryable: boolean;

  constructor(options: AppErrorOptions) {
    super(options.technicalMessage ?? options.userMessage, { cause: options.cause });
    this.name = "AppError";
    this.code = options.code;
    this.status = options.status;
    this.category = options.category;
    this.severity = options.severity ?? "error";
    this.userMessage = options.userMessage;
    this.fieldErrors = options.fieldErrors;
    this.retryable = options.retryable ?? false;
  }
}

export const appErrors = {
  unauthorized: () =>
    new AppError({
      code: "unauthorized",
      status: 401,
      category: "auth",
      severity: "warn",
      userMessage: "Please sign in to continue.",
    }),
  sessionExpired: () =>
    new AppError({
      code: "session_expired",
      status: 401,
      category: "auth",
      severity: "warn",
      userMessage: "Your session has expired. Please sign in again.",
    }),
  forbidden: () =>
    new AppError({
      code: "forbidden",
      status: 403,
      category: "auth",
      severity: "warn",
      userMessage: "You do not have access to this action.",
    }),
  notFound: (what = "The requested item") =>
    new AppError({
      code: "not_found",
      status: 404,
      category: "not_found",
      severity: "warn",
      userMessage: `${what} could not be found.`,
    }),
  validation: (fieldErrors?: Record<string, string>) =>
    new AppError({
      code: "validation_failed",
      status: 422,
      category: "validation",
      severity: "warn",
      userMessage: "Some fields are invalid.",
      fieldErrors,
    }),
  conflict: (userMessage: string, code = "conflict") =>
    new AppError({
      code,
      status: 409,
      category: "conflict",
      severity: "warn",
      userMessage,
    }),
  rateLimited: () =>
    new AppError({
      code: "rate_limited",
      status: 429,
      category: "rate_limit",
      severity: "warn",
      userMessage: "Too many requests. Please wait a moment and try again.",
      retryable: true,
    }),
  internal: (cause?: unknown) =>
    new AppError({
      code: "internal_error",
      status: 500,
      category: "internal",
      severity: "error",
      userMessage: "Something unexpected went wrong. The incident was recorded.",
      technicalMessage: cause instanceof Error ? cause.message : undefined,
      cause,
    }),
};

interface Mapped {
  code: string;
  status: number;
  category: ErrorCategory;
  userMessage: string;
  retryable?: boolean;
}

/** Prisma codes worth naming; anything else stays an internal error. */
const PRISMA_ERRORS: Record<string, Mapped> = {
  P2002: {
    code: "duplicate",
    status: 409,
    category: "conflict",
    userMessage: "This value already exists.",
  },
  P2003: {
    code: "related_record",
    status: 409,
    category: "conflict",
    userMessage: "This entry is still linked to other data.",
  },
  P2025: {
    code: "not_found",
    status: 404,
    category: "not_found",
    userMessage: "The requested item no longer exists.",
  },
  P2034: {
    code: "write_conflict",
    status: 409,
    category: "conflict",
    userMessage: "The change conflicted with another one. Please retry.",
    retryable: true,
  },
  P2024: {
    code: "database_timeout",
    status: 504,
    category: "upstream",
    userMessage: "The database is taking too long to respond. Please retry.",
    retryable: true,
  },
  P1001: {
    code: "database_unavailable",
    status: 503,
    category: "upstream",
    userMessage: "The database is temporarily unreachable. Please retry.",
    retryable: true,
  },
  P1002: {
    code: "database_timeout",
    status: 504,
    category: "upstream",
    userMessage: "The database did not respond in time. Please retry.",
    retryable: true,
  },
  P1017: {
    code: "database_unavailable",
    status: 503,
    category: "upstream",
    userMessage: "The database connection was interrupted. Please retry.",
    retryable: true,
  },
};

function fieldErrorsOf(error: object): Record<string, string> | undefined {
  const issues = (error as { issues?: unknown }).issues;
  if (!Array.isArray(issues)) return undefined;

  const fields: Record<string, string> = {};
  for (const issue of issues) {
    if (!issue || typeof issue !== "object") continue;
    const path = (issue as { path?: unknown }).path;
    const message = (issue as { message?: unknown }).message;
    const key = Array.isArray(path) && path.length > 0 ? path.map(String).join(".") : "form";
    if (typeof message === "string") fields[key] ??= message;
  }
  return Object.keys(fields).length > 0 ? fields : undefined;
}

/**
 * Structural checks, not `instanceof`: an error crossing a bundler boundary
 * loses its prototype, and `instanceof` would then answer `false`.
 */
export function toAppError(error: unknown): AppError {
  if (error instanceof AppError) return error;
  if (!error || typeof error !== "object") return appErrors.internal(error);

  const name = (error as { name?: unknown }).name;
  const message = (error as { message?: unknown }).message;

  if (name === "ZodError") return appErrors.validation(fieldErrorsOf(error));

  const prismaCode = (error as { code?: unknown }).code;
  if (typeof prismaCode === "string" && /^P\d{4}$/.test(prismaCode)) {
    const mapped = PRISMA_ERRORS[prismaCode];
    if (!mapped) return appErrors.internal(error);
    return new AppError({
      code: mapped.code,
      status: mapped.status,
      category: mapped.category,
      severity: "warn",
      userMessage: mapped.userMessage,
      technicalMessage: `Prisma ${prismaCode}`,
      retryable: mapped.retryable,
      cause: error,
    });
  }

  if (name === "TokenExpiredError" || name === "SessionExpiredError") {
    return appErrors.sessionExpired();
  }
  if (name === "JsonWebTokenError" || name === "NotBeforeError") {
    return appErrors.unauthorized();
  }

  if (name === "AbortError" || name === "TimeoutError") {
    return new AppError({
      code: "request_timeout",
      status: 408,
      category: "upstream",
      severity: "warn",
      userMessage: "The request was interrupted. Please retry.",
      retryable: true,
      cause: error,
    });
  }

  if (typeof message === "string") {
    if (/^unauthorized$/i.test(message.trim())) return appErrors.unauthorized();
    if (/^forbidden$/i.test(message.trim())) return appErrors.forbidden();
    if (/not found$/i.test(message.trim())) return appErrors.notFound();
    if (/DATABASE_URL|ECONNREFUSED|ENOTFOUND|ETIMEDOUT/i.test(message)) {
      return new AppError({
        code: "upstream_unavailable",
        status: 503,
        category: "upstream",
        severity: "error",
        userMessage: "The service is temporarily unavailable. Please retry.",
        retryable: true,
        cause: error,
      });
    }
  }

  const statusCode = (error as { statusCode?: unknown }).statusCode;
  if (typeof statusCode === "number" && statusCode >= 400 && statusCode < 500) {
    if (statusCode === 429) return appErrors.rateLimited();
    if (statusCode === 401) return appErrors.unauthorized();
    if (statusCode === 403) return appErrors.forbidden();
    if (statusCode === 404) return appErrors.notFound();
    return new AppError({
      code: "request_rejected",
      status: statusCode,
      category: "validation",
      severity: "warn",
      userMessage: "This request cannot be processed.",
      technicalMessage: typeof message === "string" ? message : undefined,
      cause: error,
    });
  }

  return appErrors.internal(error);
}

// ==========================================
// Redaction and correlation
// ==========================================

const SECRET_PATTERNS: Array<[RegExp, string]> = [
  [/\b(authorization|proxy-authorization|cookie|set-cookie)\s*:[^\r\n]*/gi, "$1: <redacted>"],
  [/\b(bearer)\s+[A-Za-z0-9._~+/=-]{8,}/gi, "$1 <redacted>"],
  [/\beyJ[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{8,}\b/g, "<redacted-jwt>"],
  [/\b([a-z][a-z0-9+.-]*:\/\/)[^/\s:@]+:[^/\s@]+@/gi, "$1<redacted>@"],
  [/([?&](?:token|key|secret|password|signature|sig)=)[^&\s]+/gi, "$1<redacted>"],
  [/\b(password|passwd|secret|api[_-]?key|token)\b\s*[:=]\s*\S+/gi, "$1=<redacted>"],
];

export function redact(value: string): string {
  return SECRET_PATTERNS.reduce(
    (text, [pattern, replacement]) => text.replace(pattern, replacement),
    value,
  );
}

const CORRELATION_PATTERN = /^[A-Za-z0-9][A-Za-z0-9._:-]{7,127}$/;

export function correlationId(request?: Request): string {
  const raw = request?.headers?.get("x-request-id");
  if (raw) {
    const trimmed = raw.trim();
    if (CORRELATION_PATTERN.test(trimmed)) return trimmed;
  }
  return crypto.randomUUID();
}

export interface SerializedError {
  error: string;
  code: string;
  requestId: string;
  retryable: boolean;
  fieldErrors?: Record<string, string>;
}

export function serializeError(error: AppError, requestId: string): SerializedError {
  const payload: SerializedError = {
    error: error.userMessage,
    code: error.code,
    requestId,
    retryable: error.retryable,
  };
  if (error.fieldErrors) payload.fieldErrors = error.fieldErrors;
  return payload;
}

export function logError(error: AppError, requestId: string, context: Record<string, unknown> = {}): void {
  const record = {
    level: error.severity,
    event: "api_error",
    code: error.code,
    status: error.status,
    category: error.category,
    requestId,
    message: error.message,
    ...context,
  };
  const line = redact(JSON.stringify(record));
  if (error.severity === "warn") console.warn(line);
  else console.error(line);
}

/**
 * Use in a route's catch block:
 *   } catch (error) { return apiError(error, request); }
 * The technical message is logged (redacted), never serialised.
 */
export function apiError(error: unknown, request?: Request): NextResponse {
  const appError = toAppError(error);
  const requestId = correlationId(request);

  logError(appError, requestId, {
    method: request?.method,
    url: request?.url,
  });

  return NextResponse.json(serializeError(appError, requestId), {
    status: appError.status,
    headers: {
      "cache-control": "no-store",
      "x-request-id": requestId,
    },
  });
}
