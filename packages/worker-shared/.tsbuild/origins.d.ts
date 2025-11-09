/**
 * Validates if an origin is allowed to make cross-origin requests.
 * Returns the origin if allowed, or undefined if blocked.
 *
 * @param origin - The origin header from the incoming request
 * @returns The origin string if allowed, undefined otherwise
 *
 * @example
 * ```ts
 * const origin = request.headers.get('origin')
 * const allowed = isAllowedOrigin(origin)
 * if (allowed) {
 *   // Process the request
 * }
 * ```
 *
 * @public
 */
export declare function isAllowedOrigin(origin: string): string | undefined;
/**
 * Middleware to block requests from unknown/unauthorized origins.
 * Allows same-origin requests, auth callbacks, and requests from allowed origins.
 * Returns undefined to continue processing, or a 403 Response to block the request.
 *
 * @param request - The incoming HTTP request
 * @param env - Environment variables, must contain IS_LOCAL property
 * @returns undefined to continue, or Response with 403 status to block
 *
 * @example
 * ```ts
 * router.all('*', async (request, env) => {
 *   const blocked = await blockUnknownOrigins(request, env)
 *   if (blocked) return blocked
 *   // Continue processing...
 * })
 * ```
 *
 * @public
 */
export declare function blockUnknownOrigins(request: Request, env: {
    IS_LOCAL?: string;
}): Promise<undefined | Response>;
//# sourceMappingURL=origins.d.ts.map