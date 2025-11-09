import { ReactElement } from 'react';
import { Geometry2d, RecordProps, ShapeUtil, SvgExportContext, TLBaseShape } from 'tldraw';
import 'tldraw/tldraw.css';
type ICustomShape = TLBaseShape<'my-custom-shape', {
    w: number;
    h: number;
}>;
export declare class MyShapeUtil extends ShapeUtil<ICustomShape> {
    static type: "my-custom-shape";
    static props: RecordProps<ICustomShape>;
    getDefaultProps(): ICustomShape['props'];
    canEdit(): boolean;
    canResize(): boolean;
    isAspectRatioLocked(): boolean;
    getGeometry(shape: ICustomShape): Geometry2d;
    component(_shape: ICustomShape): import("react/jsx-runtime").JSX.Element;
    indicator(shape: ICustomShape): import("react/jsx-runtime").JSX.Element;
    toSvg(shape: ICustomShape, ctx: SvgExportContext): ReactElement | null | Promise<ReactElement | null>;
    getSvgRect(shape: ICustomShape, props?: {
        fill: string;
    }): import("react/jsx-runtime").JSX.Element;
}
export default function CustomShapeToSvgExample(): import("react/jsx-runtime").JSX.Element;
export {};
//# sourceMappingURL=CustomShapeToSvgExample.d.ts.map