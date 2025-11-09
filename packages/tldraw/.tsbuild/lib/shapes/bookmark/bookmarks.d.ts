import { Editor, Result, TLAssetId, TLBookmarkShape } from '@tldraw/editor';
export declare const BOOKMARK_WIDTH = 300;
export declare const BOOKMARK_HEIGHT = 320;
export declare const BOOKMARK_JUST_URL_HEIGHT = 46;
export declare function getBookmarkHeight(editor: Editor, assetId?: TLAssetId | null): 320 | 46 | 101;
export declare function setBookmarkHeight(editor: Editor, shape: TLBookmarkShape): {
    props: {
        h: number;
        w: number;
        assetId: TLAssetId | null;
        url: string;
    };
    type: "bookmark";
    x: number;
    y: number;
    rotation: number;
    index: import("@tldraw/editor").IndexKey;
    parentId: import("@tldraw/editor").TLParentId;
    isLocked: boolean;
    opacity: import("@tldraw/editor").TLOpacityType;
    meta: import("@tldraw/editor").JsonObject;
    id: import("@tldraw/editor").TLShapeId;
    typeName: "shape";
};
/** @internal */
export declare const getHumanReadableAddress: (url: string) => string;
export declare function updateBookmarkAssetOnUrlChange(editor: Editor, shape: TLBookmarkShape): void;
/**
 * Creates a bookmark shape from a URL with unfurled metadata.
 *
 * @returns A Result containing the created bookmark shape or an error
 * @public
 */
export declare function createBookmarkFromUrl(editor: Editor, { url, center, }: {
    url: string;
    center?: {
        x: number;
        y: number;
    };
}): Promise<Result<TLBookmarkShape, string>>;
//# sourceMappingURL=bookmarks.d.ts.map