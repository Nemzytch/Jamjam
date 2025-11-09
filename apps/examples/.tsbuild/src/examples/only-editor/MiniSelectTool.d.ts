import { StateNode, TLClickEventInfo, TLPointerEventInfo } from 'tldraw';
export declare class MiniSelectTool extends StateNode {
    static id: string;
    static children(): (typeof IdleState | typeof PointingState)[];
    static initial: string;
}
declare class IdleState extends StateNode {
    static id: string;
    onPointerDown(info: TLPointerEventInfo): void;
    onDoubleClick(info: TLClickEventInfo): void;
}
declare class PointingState extends StateNode {
    static id: string;
    onPointerUp(info: TLPointerEventInfo): void;
    onPointerMove(): void;
}
export {};
//# sourceMappingURL=MiniSelectTool.d.ts.map