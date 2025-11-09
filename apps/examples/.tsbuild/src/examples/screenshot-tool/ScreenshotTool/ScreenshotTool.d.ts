import { StateNode } from 'tldraw';
import { ScreenshotDragging } from './childStates/Dragging';
import { ScreenshotIdle } from './childStates/Idle';
import { ScreenshotPointing } from './childStates/Pointing';
export declare class ScreenshotTool extends StateNode {
    static id: string;
    static initial: string;
    static children(): (typeof ScreenshotDragging | typeof ScreenshotIdle | typeof ScreenshotPointing)[];
    onEnter(): void;
    onExit(): void;
    onInterrupt(): void;
    onCancel(): void;
    private complete;
}
//# sourceMappingURL=ScreenshotTool.d.ts.map