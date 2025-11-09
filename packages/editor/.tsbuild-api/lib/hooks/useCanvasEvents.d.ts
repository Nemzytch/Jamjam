import React from 'react';
export declare function useCanvasEvents(): {
    onClick: (e: React.MouseEvent) => void;
    onDragOver: (e: React.DragEvent<Element>) => void;
    onDrop: (e: React.DragEvent<Element>) => Promise<void>;
    onPointerDown: (e: React.PointerEvent) => void;
    onPointerEnter: (e: React.PointerEvent) => void;
    onPointerLeave: (e: React.PointerEvent) => void;
    onPointerUp: (e: React.PointerEvent) => void;
    onTouchEnd: (e: React.TouchEvent) => void;
    onTouchStart: (e: React.TouchEvent) => void;
};
//# sourceMappingURL=useCanvasEvents.d.ts.map