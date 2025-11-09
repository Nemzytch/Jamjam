import { StateNode, TLPointerEventInfo } from '@tldraw/editor';
export declare class Pointing extends StateNode {
    static id: string;
    _isHoldingAccelKey: boolean;
    onEnter(): void;
    onKeyUp(): void;
    onKeyDown(): void;
    onLongPress(info: TLPointerEventInfo): void;
    onExit(_info: any, to: string): void;
    onPointerMove(info: TLPointerEventInfo): void;
    onPointerUp(): void;
    onCancel(): void;
    onComplete(): void;
    onInterrupt(): void;
    private startErasing;
    complete(): void;
    cancel(): void;
}
//# sourceMappingURL=Pointing.d.ts.map