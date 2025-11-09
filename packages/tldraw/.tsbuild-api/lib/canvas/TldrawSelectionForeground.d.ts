import { RotateCorner, TLSelectionForegroundProps } from '@tldraw/editor';
import { PointerEventHandler } from 'react';
/** @public */
export declare const TldrawSelectionForeground: import("react").NamedExoticComponent<TLSelectionForegroundProps>;
export declare const ResizeHandle: ({ hide, dataTestId, ariaLabel, x, y, width, height, cursor, events, }: {
    ariaLabel: string;
    cursor?: string;
    dataTestId: string;
    events: {
        onPointerDown: PointerEventHandler<Element>;
        onPointerMove(e: React.PointerEvent<Element>): void;
        onPointerUp: PointerEventHandler<Element>;
    };
    height: number;
    hide: boolean;
    width: number;
    x: number;
    y: number;
}) => import("react/jsx-runtime").JSX.Element;
export declare const RotateCornerHandle: ({ cx, cy, targetSize, corner, cursor, isHidden, "data-testid": testId, }: {
    "data-testid"?: string;
    corner: RotateCorner;
    cursor?: string;
    cx: number;
    cy: number;
    isHidden: boolean;
    targetSize: number;
}) => import("react/jsx-runtime").JSX.Element;
export declare const MobileRotateHandle: ({ cx, cy, size, isHidden, "data-testid": testId, }: {
    "data-testid"?: string;
    cx: number;
    cy: number;
    isHidden: boolean;
    size: number;
}) => import("react/jsx-runtime").JSX.Element;
//# sourceMappingURL=TldrawSelectionForeground.d.ts.map