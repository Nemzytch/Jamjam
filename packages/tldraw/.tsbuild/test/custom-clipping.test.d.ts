import { BaseBoxShapeUtil, Geometry2d, RecordProps, StateNode, TLBaseShape, TLEventHandlers, TLResizeInfo, TLShape, Vec } from '@tldraw/editor';
export type CircleClipShape = TLBaseShape<'circle-clip', {
    w: number;
    h: number;
}>;
export declare const isClippingEnabled$: import("@tldraw/editor").Atom<boolean, unknown>;
export declare class CircleClipShapeUtil extends BaseBoxShapeUtil<CircleClipShape> {
    static type: "circle-clip";
    static props: RecordProps<CircleClipShape>;
    canBind(): boolean;
    canReceiveNewChildrenOfType(shape: TLShape): boolean;
    getDefaultProps(): CircleClipShape['props'];
    getGeometry(shape: CircleClipShape): Geometry2d;
    getClipPath(shape: CircleClipShape): Vec[] | undefined;
    shouldClipChild(_child: TLShape): boolean;
    component(_shape: CircleClipShape): any;
    indicator(_shape: CircleClipShape): any;
    onResize(shape: CircleClipShape, info: TLResizeInfo<CircleClipShape>): CircleClipShape;
}
export declare class CircleClipShapeTool extends StateNode {
    static id: string;
    onEnter(): void;
    onPointerDown(info: Parameters<TLEventHandlers['onPointerDown']>[0]): void;
}
//# sourceMappingURL=custom-clipping.test.d.ts.map