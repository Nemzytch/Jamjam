import { BaseBoxShapeUtil, Geometry2d, RecordProps, TLBaseShape, TLResizeInfo, TLShape, Vec } from 'tldraw';
export type CircleClipShape = TLBaseShape<'circle-clip', {
    w: number;
    h: number;
}>;
export declare const isClippingEnabled$: import("tldraw").Atom<boolean, unknown>;
export declare class CircleClipShapeUtil extends BaseBoxShapeUtil<CircleClipShape> {
    static type: "circle-clip";
    static props: RecordProps<CircleClipShape>;
    canBind(): boolean;
    canReceiveNewChildrenOfType(shape: TLShape): boolean;
    providesBackgroundForChildren(): boolean;
    getDefaultProps(): CircleClipShape['props'];
    getGeometry(shape: CircleClipShape): Geometry2d;
    getClipPath(shape: CircleClipShape): Vec[] | undefined;
    shouldClipChild(_child: TLShape): boolean;
    component(shape: CircleClipShape): import("react/jsx-runtime").JSX.Element;
    indicator(shape: CircleClipShape): import("react/jsx-runtime").JSX.Element;
    onResize(shape: CircleClipShape, info: TLResizeInfo<CircleClipShape>): CircleClipShape;
}
//# sourceMappingURL=CircleClipShapeUtil.d.ts.map