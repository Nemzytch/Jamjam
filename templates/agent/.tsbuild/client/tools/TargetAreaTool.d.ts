import { StateNode, VecModel } from 'tldraw';
export declare class TargetAreaTool extends StateNode {
    static id: string;
    static initial: string;
    static children(): (typeof TargetAreaIdle | typeof TargetAreaPointing | typeof TargetAreaDragging)[];
    isLockable: boolean;
    onEnter(): void;
    onExit(): void;
    onInterrupt(): void;
    onCancel(): void;
    private complete;
}
declare class TargetAreaIdle extends StateNode {
    static id: string;
    onPointerDown(): void;
}
declare class TargetAreaPointing extends StateNode {
    static id: string;
    private initialScreenPoint;
    private initialPagePoint;
    onEnter(): void;
    onPointerMove(): void;
    onPointerUp(): void;
}
declare class TargetAreaDragging extends StateNode {
    static id: string;
    private initialPagePoint;
    private bounds;
    onEnter(props: {
        initialPagePoint: VecModel;
    }): void;
    onPointerMove(): void;
    onPointerUp(): void;
    updateBounds(): void;
}
export {};
//# sourceMappingURL=TargetAreaTool.d.ts.map