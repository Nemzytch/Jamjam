import { T } from '@tldraw/validate';
import { TLBaseAsset } from './TLBaseAsset';
/**
 * An asset for images such as PNGs and JPEGs, used by the TLImageShape.
 *
 * @public */
export type TLImageAsset = TLBaseAsset<'image', {
    w: number;
    h: number;
    name: string;
    isAnimated: boolean;
    mimeType: string | null;
    src: string | null;
    fileSize?: number;
}>;
/**
 * Validator for image assets. Validates the structure and properties of TLImageAsset records
 * to ensure data integrity when image assets are stored or retrieved from the tldraw store.
 *
 * @example
 * ```ts
 * import { imageAssetValidator } from '@tldraw/tlschema'
 *
 * const imageAsset = {
 *   id: 'asset:image123',
 *   typeName: 'asset',
 *   type: 'image',
 *   props: {
 *     w: 800,
 *     h: 600,
 *     name: 'photo.jpg',
 *     isAnimated: false,
 *     mimeType: 'image/jpeg',
 *     src: 'https://example.com/photo.jpg',
 *     fileSize: 156000
 *   },
 *   meta: {}
 * }
 *
 * // Validate the asset
 * const isValid = imageAssetValidator.validate(imageAsset)
 * ```
 *
 * @public
 */
export declare const imageAssetValidator: T.Validator<TLImageAsset>;
declare const Versions: {
    readonly AddIsAnimated: "com.tldraw.asset.image/1";
    readonly RenameWidthHeight: "com.tldraw.asset.image/2";
    readonly MakeUrlsValid: "com.tldraw.asset.image/3";
    readonly AddFileSize: "com.tldraw.asset.image/4";
    readonly MakeFileSizeOptional: "com.tldraw.asset.image/5";
};
/**
 * Migration version identifiers for image assets. These define the different schema versions
 * that image assets have gone through during the evolution of the tldraw data model.
 *
 * @example
 * ```ts
 * import { imageAssetVersions } from '@tldraw/tlschema'
 *
 * // Access specific version IDs
 * console.log(imageAssetVersions.AddIsAnimated) // Version when isAnimated was added
 * console.log(imageAssetVersions.RenameWidthHeight) // Version when width/height became w/h
 * ```
 *
 * @public
 */
export { Versions as imageAssetVersions };
/**
 * Migration sequence for image assets. Handles the evolution of the image asset schema
 * over time, providing both forward (up) and backward (down) migration functions to
 * maintain compatibility across different versions of the tldraw data model.
 *
 * The sequence includes migrations for:
 * - Adding the `isAnimated` property to track animated images
 * - Renaming `width`/`height` properties to shorter `w`/`h` names
 * - Ensuring URLs are valid format
 * - Adding file size tracking
 * - Making file size optional
 *
 *
 * @public
 */
export declare const imageAssetMigrations: import("@tldraw/store").MigrationSequence;
//# sourceMappingURL=TLImageAsset.d.ts.map