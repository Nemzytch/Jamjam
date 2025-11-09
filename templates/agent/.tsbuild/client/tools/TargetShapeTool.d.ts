import { StateNode, TLShape, VecModel } from 'tldraw';
export declare class TargetShapeTool extends StateNode {
    static id: string;
    static initial: string;
    static children(): (typeof TargetShapeIdle | typeof TargetShapePointing | typeof TargetShapeDragging)[];
    isLockable: boolean;
    onEnter(): void;
    onExit(): void;
    onInterrupt(): void;
    onCancel(): void;
    private complete;
}
declare class TargetShapeIdle extends StateNode {
    static id: string;
    onPointerMove(): void;
    onPointerDown(): void;
}
declare class TargetShapePointing extends StateNode {
    static id: string;
    private shape;
    private initialScreenPoint;
    private initialPagePoint;
    onEnter({ shape }: {
        shape: TLShape;
    }): void;
    onPointerMove(): void;
    onPointerUp(): void;
}
declare class TargetShapeDragging extends StateNode {
    static id: string;
    private shapes;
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
//# sourceMappingURL=TargetShapeTool.d.ts.map