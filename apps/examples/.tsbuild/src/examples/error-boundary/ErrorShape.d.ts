import { BaseBoxShapeUtil, TLBaseShape } from 'tldraw';
export type ErrorShape = TLBaseShape<'error', {
    w: number;
    h: number;
}>;
export declare class ErrorShapeUtil extends BaseBoxShapeUtil<ErrorShape> {
    static type: "error";
    getDefaultProps(): {
        w: number;
        h: number;
    };
    component(): void;
    indicator(): void;
}
//# sourceMappingURL=ErrorShape.d.ts.map