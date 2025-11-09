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
    onBeforeUpdate(prev: TLBookmarkShape, shape: TLBookmarkShape): {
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
    } | undefined;
    getInterpolatedProps(startShape: TLBookmarkShape, endShape: TLBookmarkShape, t: number): TLBookmarkShapeProps;
}
export declare function BookmarkIndicatorComponent({ w, h }: {
    h: number;
    w: number;
}): import("react/jsx-runtime").JSX.Element;
export declare function BookmarkShapeComponent({ assetId, rotation, url, h, showImageContainer, }: {
    assetId: null | TLAssetId;
    h: number;
    rotation: number;
    showImageContainer?: boolean;
    url: string;
}): import("react/jsx-runtime").JSX.Element;
//# sourceMappingURL=BookmarkShapeUtil.d.ts.map