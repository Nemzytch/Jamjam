import { BaseBoxShapeUtil, RecordProps, TLBaseShape } from 'tldraw';
type IMyInteractiveShape = TLBaseShape<'my-interactive-shape', {
    w: number;
    h: number;
    checked: boolean;
    text: string;
}>;
export declare class myInteractiveShape extends BaseBoxShapeUtil<IMyInteractiveShape> {
    static type: "my-interactive-shape";
    static props: RecordProps<IMyInteractiveShape>;
    getDefaultProps(): IMyInteractiveShape['props'];
    component(shape: IMyInteractiveShape): import("react/jsx-runtime").JSX.Element;
    indicator(shape: IMyInteractiveShape): import("react/jsx-runtime").JSX.Element;
}
export {};
//# sourceMappingURL=my-interactive-shape-util.d.ts.map