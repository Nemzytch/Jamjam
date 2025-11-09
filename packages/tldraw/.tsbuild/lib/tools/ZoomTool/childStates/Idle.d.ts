import { StateNode, TLPointerEventInfo } from '@tldraw/editor';
export declare class Idle extends StateNode {
    static id: string;
    info: TLPointerEventInfo & {
        onInteractionEnd?: string;
    };
    onEnter(info: TLPointerEventInfo & {
        onInteractionEnd: string;
    }): void;
    onPointerDown(): void;
}
//# sourceMappingURL=Idle.d.ts.map