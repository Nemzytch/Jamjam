import { BaseBoxShapeUtil, RecordProps, TLBaseShape } from 'tldraw';
type IMyPopupShape = TLBaseShape<'my-popup-shape', {
    w: number;
    h: number;
    animal: number;
}>;
export declare class PopupShapeUtil extends BaseBoxShapeUtil<IMyPopupShape> {
    static type: "my-popup-shape";
    static props: RecordProps<IMyPopupShape>;
    getDefaultProps(): IMyPopupShape['props'];
    component(shape: IMyPopupShape): import("react/jsx-runtime").JSX.Element;
    indicator(shape: IMyPopupShape): import("react/jsx-runtime").JSX.Element;
}
export {};
//# sourceMappingURL=PopupShapeUtil.d.ts.map