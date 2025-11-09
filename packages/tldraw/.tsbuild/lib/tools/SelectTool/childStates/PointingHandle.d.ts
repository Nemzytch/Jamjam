import { StateNode, TLPointerEventInfo } from '@tldraw/editor';
export declare class PointingHandle extends StateNode {
    static id: string;
    didCtrlOnEnter: boolean;
    info: TLPointerEventInfo & {
        target: "handle";
    };
    onEnter(info: TLPointerEventInfo & {
        target: 'handle';
    }): void;
    onExit(): void;
    onPointerUp(): void;
    onPointerMove(info: TLPointerEventInfo): void;
    onLongPress(): void;
    private startDraggingHandle;
    onCancel(): void;
    onComplete(): void;
    onInterrupt(): void;
    private cancel;
}
//# sourceMappingURL=PointingHandle.d.ts.map