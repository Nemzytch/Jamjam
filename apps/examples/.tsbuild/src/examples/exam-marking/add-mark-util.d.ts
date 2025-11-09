import { RecordProps, Rectangle2d, ShapeUtil, TLBaseShape } from 'tldraw';
export declare const EXAM_MARK_WIDTH = 80;
export declare const EXAM_MARK_HEIGHT = 40;
export type IExamMarkShape = TLBaseShape<'exam-mark', {
    score: number;
}>;
export declare const examMarkShapeDefaultProps: IExamMarkShape['props'];
export declare class ExamMarkUtil extends ShapeUtil<IExamMarkShape> {
    static type: "exam-mark";
    static props: RecordProps<IExamMarkShape>;
    getDefaultProps(): IExamMarkShape['props'];
    canEdit(_shape: IExamMarkShape): boolean;
    component(shape: IExamMarkShape): import("react/jsx-runtime").JSX.Element;
    indicator(): import("react/jsx-runtime").JSX.Element;
    getGeometry(): Rectangle2d;
    hideSelectionBoundsBg(): boolean;
    hideSelectionBoundsFg(): boolean;
    canResize(_shape: IExamMarkShape): boolean;
}
//# sourceMappingURL=add-mark-util.d.ts.map