import { BaseBoxShapeUtil, RecordProps, TLBaseShape } from 'tldraw';
type IMyEditableShape = TLBaseShape<'my-editable-shape', {
    w: number;
    h: number;
    animal: number;
}>;
export declare class EditableShapeUtil extends BaseBoxShapeUtil<IMyEditableShape> {
    static type: "my-editable-shape";
    static props: RecordProps<IMyEditableShape>;
    canEdit(): boolean;
    getDefaultProps(): IMyEditableShape['props'];
    component(shape: IMyEditableShape): import("react/jsx-runtime").JSX.Element;
    indicator(shape: IMyEditableShape): import("react/jsx-runtime").JSX.Element;
    onEditEnd(shape: IMyEditableShape): void;
}
export {};
//# sourceMappingURL=EditableShapeUtil.d.ts.map