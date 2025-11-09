import { BaseBoxShapeTool, BaseBoxShapeUtil, T, TLBaseShape } from 'tldraw';
type CounterShape = TLBaseShape<'counter', {
    w: number;
    h: number;
    count: number;
}>;
export declare class CounterShapeUtil extends BaseBoxShapeUtil<CounterShape> {
    static type: "counter";
    static props: {
        w: T.Validator<number>;
        h: T.Validator<number>;
        count: T.Validator<number>;
    };
    getDefaultProps(): {
        w: number;
        h: number;
        count: number;
    };
    component(shape: CounterShape): import("react/jsx-runtime").JSX.Element;
    indicator(shape: CounterShape): import("react/jsx-runtime").JSX.Element;
}
export declare class CounterShapeTool extends BaseBoxShapeTool {
    static id: string;
    shapeType: string;
}
export {};
//# sourceMappingURL=CounterShape.d.ts.map