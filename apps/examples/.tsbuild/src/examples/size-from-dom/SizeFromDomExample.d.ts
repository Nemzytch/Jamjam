import { RecordProps, Rectangle2d, ShapeUtil, TLBaseShape } from 'tldraw';
import 'tldraw/tldraw.css';
type DynamicSizeShape = TLBaseShape<'dynamic-size', {
    contents: string[];
}>;
export declare class DynamicSizeShapeUtil extends ShapeUtil<DynamicSizeShape> {
    static type: "dynamic-size";
    static props: RecordProps<DynamicSizeShape>;
    getDefaultProps(): DynamicSizeShape['props'];
    canCull(): boolean;
    canEdit(): boolean;
    canResize(): boolean;
    isAspectRatioLocked(): boolean;
    getGeometry(shape: DynamicSizeShape): Rectangle2d;
    component(shape: DynamicSizeShape): import("react/jsx-runtime").JSX.Element;
    indicator(shape: DynamicSizeShape): import("react/jsx-runtime").JSX.Element;
}
export default function SizeFromDomExample(): import("react/jsx-runtime").JSX.Element;
export {};
//# sourceMappingURL=SizeFromDomExample.d.ts.map