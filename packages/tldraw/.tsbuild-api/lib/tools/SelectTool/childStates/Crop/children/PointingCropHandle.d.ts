import { StateNode, TLPointerEventInfo } from '@tldraw/editor';
type TLPointingCropHandleInfo = TLPointerEventInfo & {
    target: 'selection';
} & {
    onInteractionEnd?: (() => void) | string;
};
export declare class PointingCropHandle extends StateNode {
    static id: string;
    private info;
    onEnter(info: TLPointingCropHandleInfo): void;
    onExit(): void;
    onPointerMove(): void;
    onLongPress(): void;
    private startCropping;
    onPointerUp(): void;
    onCancel(): void;
    onComplete(): void;
    onInterrupt(): void;
    private cancel;
}
export {};
//# sourceMappingURL=PointingCropHandle.d.ts.map