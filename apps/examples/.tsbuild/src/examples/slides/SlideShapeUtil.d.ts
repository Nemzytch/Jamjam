import { Geometry2d, RecordProps, ShapeUtil, TLBaseShape, TLResizeInfo } from 'tldraw';
export type SlideShape = TLBaseShape<'slide', {
    w: number;
    h: number;
}>;
export declare class SlideShapeUtil extends ShapeUtil<SlideShape> {
    static type: "slide";
    static props: RecordProps<SlideShape>;
    canBind(): boolean;
    hideRotateHandle(): boolean;
    getDefaultProps(): SlideShape['props'];
    getGeometry(shape: SlideShape): Geometry2d;
    onRotate(initial: SlideShape): SlideShape;
    onResize(shape: SlideShape, info: TLResizeInfo<SlideShape>): SlideShape;
    onDoubleClick(shape: SlideShape): void;
    onDoubleClickEdge(shape: SlideShape): void;
    component(shape: SlideShape): import("react/jsx-runtime").JSX.Element | null;
    indicator(shape: SlideShape): import("react/jsx-runtime").JSX.Element;
}
//# sourceMappingURL=SlideShapeUtil.d.ts.map