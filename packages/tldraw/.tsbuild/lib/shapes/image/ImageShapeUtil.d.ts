import { BaseBoxShapeUtil, Geometry2d, SvgExportContext, TLImageShape, TLImageShapeProps, TLResizeInfo } from '@tldraw/editor';
/** @public */
export declare class ImageShapeUtil extends BaseBoxShapeUtil<TLImageShape> {
    static type: "image";
    static props: import("@tldraw/editor").RecordProps<TLImageShape>;
    static migrations: import("@tldraw/editor").TLPropsMigrations;
    isAspectRatioLocked(): boolean;
    canCrop(): boolean;
    isExportBoundsContainer(): boolean;
    getDefaultProps(): TLImageShape['props'];
    getGeometry(shape: TLImageShape): Geometry2d;
    getAriaDescriptor(shape: TLImageShape): string;
    onResize(shape: TLImageShape, info: TLResizeInfo<TLImageShape>): TLImageShape;
    component(shape: TLImageShape): import("react/jsx-runtime").JSX.Element;
    indicator(shape: TLImageShape): import("react/jsx-runtime").JSX.Element | null;
    toSvg(shape: TLImageShape, ctx: SvgExportContext): Promise<import("react/jsx-runtime").JSX.Element | null>;
    onDoubleClickEdge(shape: TLImageShape): void;
    getInterpolatedProps(startShape: TLImageShape, endShape: TLImageShape, t: number): TLImageShapeProps;
}
//# sourceMappingURL=ImageShapeUtil.d.ts.map