import { Geometry2d, RecordPropsType, ShapeUtil, T, TLBaseShape, TLHandle, TLHandleDragInfo, TLResizeInfo } from 'tldraw';
export declare const STROKE_SIZES: {
    s: number;
    m: number;
    l: number;
    xl: number;
};
export declare const speechBubbleShapeProps: {
    w: T.Validator<number>;
    h: T.Validator<number>;
    size: import("tldraw").EnumStyleProp<"s" | "m" | "l" | "xl">;
    color: import("tldraw").EnumStyleProp<"black" | "blue" | "green" | "grey" | "orange" | "red" | "violet" | "white" | "yellow" | "light-violet" | "light-blue" | "light-green" | "light-red">;
    font: import("tldraw").EnumStyleProp<"draw" | "serif" | "sans" | "mono">;
    align: import("tldraw").EnumStyleProp<"end" | "start" | "middle" | "start-legacy" | "end-legacy" | "middle-legacy">;
    verticalAlign: import("tldraw").EnumStyleProp<"end" | "start" | "middle">;
    growY: T.Validator<number>;
    text: T.Validator<string>;
    tail: T.ObjectValidator<import("tldraw").VecModel>;
};
export type SpeechBubbleShapeProps = RecordPropsType<typeof speechBubbleShapeProps>;
export type SpeechBubbleShape = TLBaseShape<'speech-bubble', SpeechBubbleShapeProps>;
export declare class SpeechBubbleUtil extends ShapeUtil<SpeechBubbleShape> {
    static type: "speech-bubble";
    static props: {
        w: T.Validator<number>;
        h: T.Validator<number>;
        size: import("tldraw").EnumStyleProp<"s" | "m" | "l" | "xl">;
        color: import("tldraw").EnumStyleProp<"black" | "blue" | "green" | "grey" | "orange" | "red" | "violet" | "white" | "yellow" | "light-violet" | "light-blue" | "light-green" | "light-red">;
        font: import("tldraw").EnumStyleProp<"draw" | "serif" | "sans" | "mono">;
        align: import("tldraw").EnumStyleProp<"end" | "start" | "middle" | "start-legacy" | "end-legacy" | "middle-legacy">;
        verticalAlign: import("tldraw").EnumStyleProp<"end" | "start" | "middle">;
        growY: T.Validator<number>;
        text: T.Validator<string>;
        tail: T.ObjectValidator<import("tldraw").VecModel>;
    };
    isAspectRatioLocked(_shape: SpeechBubbleShape): boolean;
    canResize(_shape: SpeechBubbleShape): boolean;
    canEdit(): boolean;
    getDefaultProps(): SpeechBubbleShapeProps;
    getHeight(shape: SpeechBubbleShape): number;
    getGeometry(shape: SpeechBubbleShape): Geometry2d;
    getHandles(shape: SpeechBubbleShape): TLHandle[];
    onHandleDrag(shape: SpeechBubbleShape, { handle }: TLHandleDragInfo<SpeechBubbleShape>): {
        props: {
            tail: {
                x: number;
                y: number;
            };
        };
        type: "speech-bubble";
        x: number;
        y: number;
        rotation: number;
        index: import("tldraw").IndexKey;
        parentId: import("tldraw").TLParentId;
        isLocked: boolean;
        opacity: import("tldraw").TLOpacityType;
        meta: import("tldraw").JsonObject;
        id: import("tldraw").TLShapeId;
        typeName: "shape";
    };
    onBeforeCreate(next: SpeechBubbleShape): {
        props: {
            growY: number;
            text: string;
            color: "black" | "blue" | "green" | "grey" | "orange" | "red" | "violet" | "white" | "yellow" | "light-violet" | "light-blue" | "light-green" | "light-red";
            size: "s" | "m" | "l" | "xl";
            w: number;
            h: number;
            font: "draw" | "serif" | "sans" | "mono";
            align: "end" | "start" | "middle" | "start-legacy" | "end-legacy" | "middle-legacy";
            verticalAlign: "end" | "start" | "middle";
            tail: import("tldraw").VecModel;
        };
        type: "speech-bubble";
        x: number;
        y: number;
        rotation: number;
        index: import("tldraw").IndexKey;
        parentId: import("tldraw").TLParentId;
        isLocked: boolean;
        opacity: import("tldraw").TLOpacityType;
        meta: import("tldraw").JsonObject;
        id: import("tldraw").TLShapeId;
        typeName: "shape";
    };
    onBeforeUpdate(prev: SpeechBubbleShape, shape: SpeechBubbleShape): {
        props: {
            growY: number;
            text: string;
            color: "black" | "blue" | "green" | "grey" | "orange" | "red" | "violet" | "white" | "yellow" | "light-violet" | "light-blue" | "light-green" | "light-red";
            size: "s" | "m" | "l" | "xl";
            w: number;
            h: number;
            font: "draw" | "serif" | "sans" | "mono";
            align: "end" | "start" | "middle" | "start-legacy" | "end-legacy" | "middle-legacy";
            verticalAlign: "end" | "start" | "middle";
            tail: import("tldraw").VecModel;
        };
        type: "speech-bubble";
        x: number;
        y: number;
        rotation: number;
        index: import("tldraw").IndexKey;
        parentId: import("tldraw").TLParentId;
        isLocked: boolean;
        opacity: import("tldraw").TLOpacityType;
        meta: import("tldraw").JsonObject;
        id: import("tldraw").TLShapeId;
        typeName: "shape";
    };
    component(shape: SpeechBubbleShape): import("react/jsx-runtime").JSX.Element;
    indicator(shape: SpeechBubbleShape): import("react/jsx-runtime").JSX.Element;
    onResize(shape: SpeechBubbleShape, info: TLResizeInfo<SpeechBubbleShape>): SpeechBubbleShape;
    getGrowY(shape: SpeechBubbleShape, prevGrowY?: number): {
        props: {
            growY: number;
            text: string;
            color: "black" | "blue" | "green" | "grey" | "orange" | "red" | "violet" | "white" | "yellow" | "light-violet" | "light-blue" | "light-green" | "light-red";
            size: "s" | "m" | "l" | "xl";
            w: number;
            h: number;
            font: "draw" | "serif" | "sans" | "mono";
            align: "end" | "start" | "middle" | "start-legacy" | "end-legacy" | "middle-legacy";
            verticalAlign: "end" | "start" | "middle";
            tail: import("tldraw").VecModel;
        };
        type: "speech-bubble";
        x: number;
        y: number;
        rotation: number;
        index: import("tldraw").IndexKey;
        parentId: import("tldraw").TLParentId;
        isLocked: boolean;
        opacity: import("tldraw").TLOpacityType;
        meta: import("tldraw").JsonObject;
        id: import("tldraw").TLShapeId;
        typeName: "shape";
    };
}
//# sourceMappingURL=SpeechBubbleUtil.d.ts.map