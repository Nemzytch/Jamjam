import { Editor, Result, TLAssetId, TLBookmarkShape } from '@tldraw/editor';
export declare const BOOKMARK_WIDTH = 300;
export declare const BOOKMARK_HEIGHT = 320;
export declare const BOOKMARK_JUST_URL_HEIGHT = 46;
export declare function getBookmarkHeight(editor: Editor, assetId?: null | TLAssetId): 101 | 320 | 46;
export declare function setBookmarkHeight(editor: Editor, shape: TLBookmarkShape): {
    id: import("@tldraw/editor").TLShapeId;
    index: import("@tldraw/editor").IndexKey;
    isLocked: boolean;
    meta: import("@tldraw/editor").JsonObject;
    opacity: import("@tldraw/editor").TLOpacityType;
    parentId: import("@tldraw/editor").TLParentId;
    props: {
        assetId: null | TLAssetId;
        h: number;
        url: string;
        w: number;
    };
    rotation: number;
    type: "bookmark";
    typeName: "shape";
    x: number;
    y: number;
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
    center?: {
        x: number;
        y: number;
    };
    url: string;
}): Promise<Result<TLBookmarkShape, string>>;
//# sourceMappingURL=bookmarks.d.ts.map