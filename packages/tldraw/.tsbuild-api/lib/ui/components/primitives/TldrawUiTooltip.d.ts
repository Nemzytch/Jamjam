import { Editor } from '@tldraw/editor';
import React, { ReactNode } from 'react';
/** @public */
export interface TldrawUiTooltipProps {
    children: React.ReactNode;
    content?: React.ReactNode | string;
    side?: 'bottom' | 'left' | 'right' | 'top';
    sideOffset?: number;
    disabled?: boolean;
    showOnMobile?: boolean;
    delayDuration?: number;
}
interface CurrentTooltip {
    id: string;
    content: ReactNode;
    side: 'bottom' | 'left' | 'right' | 'top';
    sideOffset: number;
    showOnMobile: boolean;
    targetElement: HTMLElement;
    delayDuration: number;
}
declare class TooltipManager {
    private static instance;
    private currentTooltip;
    private destroyTimeoutId;
    static getInstance(): TooltipManager;
    showTooltip(tooltipId: string, content: React.ReactNode | string, targetElement: HTMLElement, side: 'bottom' | 'left' | 'right' | 'top', sideOffset: number, showOnMobile: boolean, delayDuration: number): void;
    updateCurrentTooltip(tooltipId: string, update: (tooltip: CurrentTooltip) => CurrentTooltip): void;
    hideTooltip(editor: Editor | null, tooltipId: string, instant?: boolean): void;
    hideAllTooltips(): void;
    getCurrentTooltipData(): CurrentTooltip | null;
    private supportsHoverAtom;
    supportsHover(): boolean;
}
export declare const tooltipManager: TooltipManager;
/** @public */
export interface TldrawUiTooltipProviderProps {
    children: React.ReactNode;
}
/** @public @react */
export declare function TldrawUiTooltipProvider({ children }: TldrawUiTooltipProviderProps): import("react/jsx-runtime").JSX.Element;
/** @public @react */
export declare const TldrawUiTooltip: React.ForwardRefExoticComponent<TldrawUiTooltipProps & React.RefAttributes<HTMLButtonElement>>;
export {};
//# sourceMappingURL=TldrawUiTooltip.d.ts.map