import { BaseBoxShapeUtil, T, TLBaseShape, TLResizeInfo } from 'tldraw';
import 'tldraw/tldraw.css';
export type IMyShape = TLBaseShape<'myshape', {
    w: number;
    h: number;
    color: string;
}>;
export declare const cardShapeMigrations: import("tldraw").TLPropsMigrations;
export declare class MigratedShapeUtil extends BaseBoxShapeUtil<IMyShape> {
    static type: "myshape";
    static props: {
        w: T.Validator<number>;
        h: T.Validator<number>;
        color: T.Validator<string>;
    };
    static migrations: import("tldraw").TLPropsMigrations;
    getDefaultProps(): IMyShape['props'];
    component(shape: IMyShape): import("react/jsx-runtime").JSX.Element;
    indicator(shape: IMyShape): import("react/jsx-runtime").JSX.Element;
    onResize(shape: IMyShape, info: TLResizeInfo<IMyShape>): IMyShape;
}
export default function ShapeWithMigrationsExample(): import("react/jsx-runtime").JSX.Element;
//# sourceMappingURL=ShapeWithMigrationsExample.d.ts.map