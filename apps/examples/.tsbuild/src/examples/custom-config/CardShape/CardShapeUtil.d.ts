import { Rectangle2d, ShapeUtil, TLResizeInfo } from 'tldraw';
import { ICardShape } from './card-shape-types';
export declare class CardShapeUtil extends ShapeUtil<ICardShape> {
    static type: "card";
    static props: import("tldraw").RecordProps<ICardShape>;
    static migrations: import("tldraw").TLPropsMigrations;
    isAspectRatioLocked(_shape: ICardShape): boolean;
    canResize(_shape: ICardShape): boolean;
    getDefaultProps(): ICardShape['props'];
    getGeometry(shape: ICardShape): Rectangle2d;
    component(shape: ICardShape): import("react/jsx-runtime").JSX.Element;
    indicator(shape: ICardShape): import("react/jsx-runtime").JSX.Element;
    onResize(shape: ICardShape, info: TLResizeInfo<ICardShape>): ICardShape;
}
//# sourceMappingURL=CardShapeUtil.d.ts.map