import { RotateCorner, TLSelectionForegroundProps } from '@tldraw/editor';
import { PointerEventHandler } from 'react';
/** @public */
export declare const TldrawSelectionForeground: import("react").NamedExoticComponent<TLSelectionForegroundProps>;
export declare const ResizeHandle: ({ hide, dataTestId, ariaLabel, x, y, width, height, cursor, events, }: {
    hide: boolean;
    dataTestId: string;
    ariaLabel: string;
    x: number;
    y: number;
    width: number;
    height: number;
    cursor?: string;
    events: {
        onPointerUp: PointerEventHandler<Element>;
        onPointerMove(e: React.PointerEvent<Element>): void;
        onPointerDown: PointerEventHandler<Element>;
    };
}) => import("react/jsx-runtime").JSX.Element;
export declare const RotateCornerHandle: ({ cx, cy, targetSize, corner, cursor, isHidden, "data-testid": testId, }: {
    cx: number;
    cy: number;
    targetSize: number;
    corner: RotateCorner;
    cursor?: string;
    isHidden: boolean;
    "data-testid"?: string;
}) => import("react/jsx-runtime").JSX.Element;
export declare const MobileRotateHandle: ({ cx, cy, size, isHidden, "data-testid": testId, }: {
    cx: number;
    cy: number;
    size: number;
    isHidden: boolean;
    "data-testid"?: string;
}) => import("react/jsx-runtime").JSX.Element;
//# sourceMappingURL=TldrawSelectionForeground.d.ts.map