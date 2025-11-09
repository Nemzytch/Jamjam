import { Box, StateNode } from 'tldraw';
export declare class ScreenshotDragging extends StateNode {
    static id: string;
    screenshotBox: import("tldraw").Atom<Box, unknown>;
    onEnter(): void;
    onPointerMove(): void;
    onKeyDown(): void;
    onKeyUp(): void;
    private update;
    onPointerUp(): void;
    onCancel(): void;
}
//# sourceMappingURL=Dragging.d.ts.map