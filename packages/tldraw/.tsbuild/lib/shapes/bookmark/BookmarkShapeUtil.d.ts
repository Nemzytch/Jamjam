import { BaseBoxShapeUtil, TLAssetId, TLBookmarkShape, TLBookmarkShapeProps } from '@tldraw/editor';
/** @public */
export declare class BookmarkShapeUtil extends BaseBoxShapeUtil<TLBookmarkShape> {
    static type: "bookmark";
    static props: import("@tldraw/editor").RecordProps<TLBookmarkShape>;
    static migrations: import("@tldraw/editor").TLPropsMigrations;
    canResize(): boolean;
    hideSelectionBoundsFg(): boolean;
    getText(shape: TLBookmarkShape): string;
    getAriaDescriptor(shape: TLBookmarkShape): string | undefined;
    getDefaultProps(): TLBookmarkShape['props'];
    component(shape: TLBookmarkShape): import("react/jsx-runtime").JSX.Element;
    indicator(shape: TLBookmarkShape): import("react/jsx-runtime").JSX.Element;
    onBeforeCreate(next: TLBookmarkShape): {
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
    onBeforeUpdate(prev: TLBookmarkShape, shape: TLBookmarkShape): {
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
    } | undefined;
    getInterpolatedProps(startShape: TLBookmarkShape, endShape: TLBookmarkShape, t: number): TLBookmarkShapeProps;
}
export declare function BookmarkIndicatorComponent({ w, h }: {
    w: number;
    h: number;
}): import("react/jsx-runtime").JSX.Element;
export declare function BookmarkShapeComponent({ assetId, rotation, url, h, showImageContainer, }: {
    assetId: TLAssetId | null;
    rotation: number;
    h: number;
    url: string;
    showImageContainer?: boolean;
}): import("react/jsx-runtime").JSX.Element;
//# sourceMappingURL=BookmarkShapeUtil.d.ts.map