import { BaseBoxShapeUtil, TLBaseShape } from 'tldraw';
export type MiniBoxShape = TLBaseShape<'box', {
    w: number;
    h: number;
    color: string;
}>;
export declare class MiniBoxShapeUtil extends BaseBoxShapeUtil<MiniBoxShape> {
    static type: string;
    getDefaultProps(): MiniBoxShape['props'];
    component(shape: MiniBoxShape): import("react/jsx-runtime").JSX.Element;
    indicator(shape: MiniBoxShape): import("react/jsx-runtime").JSX.Element;
}
//# sourceMappingURL=MiniBoxShape.d.ts.map