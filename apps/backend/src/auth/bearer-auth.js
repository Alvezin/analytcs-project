/**
 * Creates a small Bearer-token guard for the local/demo API.
 * This is intentionally not a user-management or JWT system.
 *
 * @param {{ token: string, role?: string }} options
 * @returns {(request: Object, reply: Object) => Promise<void>}
 */
export function createBearerAuth({ token, role = "analyst" }) {
  return async function bearerAuth(request, reply) {
    const authorization = request.headers.authorization;
    const providedToken = authorization?.startsWith("Bearer ")
      ? authorization.slice("Bearer ".length)
      : undefined;

    if (!providedToken || providedToken !== token) {
      return reply.code(401).send({
        error: "UNAUTHORIZED",
        message: "A valid Bearer token is required"
      });
    }

    request.auth = { role };
  };
}
