import { Geometry2d, RecordProps, ShapeUtil, TLBaseShape, TLResizeInfo } from 'tldraw';
import 'tldraw/tldraw.css';
type ICustomShape = TLBaseShape<'my-custom-shape', {
    w: number;
    h: number;
    text: string;
}>;
export declare class MyShapeUtil extends ShapeUtil<ICustomShape> {
    static type: "my-custom-shape";
    static props: RecordProps<ICustomShape>;
    getDefaultProps(): ICustomShape['props'];
    canEdit(): boolean;
    canResize(): boolean;
    isAspectRatioLocked(): boolean;
    getGeometry(shape: ICustomShape): Geometry2d;
    onResize(shape: any, info: TLResizeInfo<any>): any;
    component(shape: ICustomShape): import("react/jsx-runtime").JSX.Element;
    indicator(shape: ICustomShape): import("react/jsx-runtime").JSX.Element;
}
export default function CustomShapeExample(): import("react/jsx-runtime").JSX.Element;
export {};
//# sourceMappingURL=CustomShapeExample.d.ts.map