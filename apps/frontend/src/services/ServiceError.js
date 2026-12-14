export class ServiceError extends Error {
  constructor({ code = "SERVICE_ERROR", message, status = null, details = null, cause = null }) {
    super(message);
    this.name = "ServiceError";
    this.code = code;
    this.status = status;
    this.details = details;
    this.cause = cause;
  }
}

export function normalizeServiceError(error) {
  if (error instanceof ServiceError) return error;

  const response = error?.response;
  const payload = response?.data;

  if (response) {
    return new ServiceError({
      code: payload?.error ?? "HTTP_ERROR",
      message: payload?.message ?? "Não foi possível concluir a operação.",
      status: response.status,
      details: payload?.details ?? null,
      cause: error
    });
  }

  if (error?.request) {
    return new ServiceError({
      code: "NETWORK_ERROR",
      message: "Não foi possível conectar ao servidor.",
      details: null,
      cause: error
    });
  }

  return new ServiceError({
    code: "SERVICE_ERROR",
    message: error?.message ?? "Não foi possível concluir a operação.",
    details: null,
    cause: error
  });
}
