import { T } from '@tldraw/validate';
import { TLBaseAsset } from './TLBaseAsset';
/**
 * An asset record representing video files that can be displayed in video shapes.
 * Video assets store metadata about video files including dimensions, MIME type,
 * animation status, and file source information. They are referenced by TLVideoShape
 * instances to display video content on the canvas.
 *
 * @example
 * ```ts
 * import { TLVideoAsset } from '@tldraw/tlschema'
 *
 * const videoAsset: TLVideoAsset = {
 *   id: 'asset:video123',
 *   typeName: 'asset',
 *   type: 'video',
 *   props: {
 *     w: 1920,
 *     h: 1080,
 *     name: 'my-video.mp4',
 *     isAnimated: true,
 *     mimeType: 'video/mp4',
 *     src: 'https://example.com/video.mp4',
 *     fileSize: 5242880
 *   },
 *   meta: {}
 * }
 * ```
 *
 * @public
 */
export type TLVideoAsset = TLBaseAsset<'video', {
    /** The file size in bytes, optional for backward compatibility */
    fileSize?: number;
    /** The height of the video in pixels */
    h: number;
    /** The MIME type of the video file (e.g., 'video/mp4', 'video/webm'), null if unknown */
    mimeType: null | string;
    /** The original filename or display name of the video */
    name: string;
    /** The source URL or data URI for the video file, null if not yet available */
    src: null | string;
    /** The width of the video in pixels */
    w: number;
    /** Whether the video contains animation/motion (true for most videos) */
    isAnimated: boolean;
}>;
/**
 * Runtime validator for TLVideoAsset records. This validator ensures that video asset
 * data conforms to the expected structure and types, providing type safety at runtime.
 * It validates dimensions, file metadata, and ensures URLs are properly formatted.
 *
 * @example
 * ```ts
 * import { videoAssetValidator } from '@tldraw/tlschema'
 *
 * // Validate a video asset object
 * const validAsset = videoAssetValidator.validate({
 *   id: 'asset:video123',
 *   typeName: 'asset',
 *   type: 'video',
 *   props: {
 *     w: 1920,
 *     h: 1080,
 *     name: 'video.mp4',
 *     isAnimated: true,
 *     mimeType: 'video/mp4',
 *     src: 'https://example.com/video.mp4',
 *     fileSize: 1024000
 *   },
 *   meta: {}
 * })
 * ```
 *
 * @public
 */
export declare const videoAssetValidator: T.Validator<TLVideoAsset>;
declare const Versions: {
    readonly AddFileSize: "com.tldraw.asset.video/4";
    readonly AddIsAnimated: "com.tldraw.asset.video/1";
    readonly MakeFileSizeOptional: "com.tldraw.asset.video/5";
    readonly MakeUrlsValid: "com.tldraw.asset.video/3";
    readonly RenameWidthHeight: "com.tldraw.asset.video/2";
};
/**
 * Version identifiers for video asset migration sequences. These versions track
 * the evolution of the video asset schema over time, enabling proper data migration
 * when the asset structure changes.
 *
 * @example
 * ```ts
 * import { videoAssetVersions } from '@tldraw/tlschema'
 *
 * // Check the current version of a specific migration
 * console.log(videoAssetVersions.AddFileSize) // 4
 * ```
 *
 * @public
 */
export { Versions as videoAssetVersions };
/**
 * Migration sequence for video assets that handles schema evolution over time.
 * This sequence defines how video asset data should be transformed when upgrading
 * or downgrading between different schema versions. Each migration step handles
 * specific changes like adding properties, renaming fields, or changing data formats.
 *
 * The migrations handle:
 * - Adding animation detection (isAnimated property)
 * - Renaming width/height properties to w/h for consistency
 * - Ensuring URL validity for src properties
 * - Adding file size tracking
 * - Making file size optional for backward compatibility
 *
 * @public
 */
export declare const videoAssetMigrations: import("@tldraw/store").MigrationSequence;
//# sourceMappingURL=TLVideoAsset.d.ts.map