import { IRequest } from 'itty-router';
export { unfurl } from 'cloudflare-workers-unfurl';
type UploadImage = (headers: Headers, body: ReadableStream<any> | null, objectName: string) => Promise<string>;
/**
 * Handles requests to extract bookmark metadata from a URL, with optional image uploading.
 *
 * Extracts metadata including title, description, image, and favicon from a web page.
 * When `uploadImage` is provided, processes and uploads optimized versions of images
 * (600px for main image, 64px for favicon) through Cloudflare's image resizing.
 *
 * @param options - Configuration object
 *   - request - The incoming request containing URL query parameter
 *   - uploadImage - Optional function to upload processed images to storage
 *     - headers - HTTP headers from the image response
 *     - body - ReadableStream of the image data
 *     - objectName - Unique name for the stored object
 * @returns Promise resolving to a JSON response containing the extracted metadata
 * @throws StatusError 400 for invalid URLs, 422 for failed URL fetches
 *
 * @example
 * ```ts
 * // Basic usage without image upload
 * router.get('/api/bookmark', (request) => {
 *   return handleExtractBookmarkMetadataRequest({ request })
 * })
 *
 * // With image upload to R2 storage
 * router.post('/api/bookmark', (request, env) => {
 *   return handleExtractBookmarkMetadataRequest({
 *     request,
 *     uploadImage: async (headers, body, objectName) => {
 *       await env.ASSETS_BUCKET.put(objectName, body, { httpMetadata: headers })
 *       return `https://assets.example.com/${objectName}`
 *     }
 *   })
 * })
 * ```
 *
 * @public
 */
export declare function handleExtractBookmarkMetadataRequest({ request, uploadImage, }: {
    request: IRequest;
    uploadImage?: UploadImage;
}): Promise<Response>;
//# sourceMappingURL=bookmarks.d.ts.map