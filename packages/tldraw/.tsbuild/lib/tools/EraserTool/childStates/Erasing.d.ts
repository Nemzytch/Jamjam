import { StateNode, TLPointerEventInfo, TLShapeId } from '@tldraw/editor';
export declare class Erasing extends StateNode {
    static id: string;
    private info;
    private scribbleId;
    private markId;
    private excludedShapeIds;
    _isHoldingAccelKey: boolean;
    _firstErasingShapeId: TLShapeId | null;
    _erasingShapeIds: TLShapeId[];
    onEnter(info: TLPointerEventInfo): void;
    private pushPointToScribble;
    onExit(): void;
    onPointerMove(): void;
    onPointerUp(): void;
    onCancel(): void;
    onComplete(): void;
    onKeyUp(): void;
    onKeyDown(): void;
    update(): void;
    complete(): void;
    cancel(): void;
}
//# sourceMappingURL=Erasing.d.ts.map