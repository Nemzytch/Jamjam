import { TLDefaultColorStyle, TLDefaultColorTheme, TLDefaultFillStyle } from '@tldraw/editor';
import React from 'react';
interface ShapeFillProps {
    d: string;
    fill: TLDefaultFillStyle;
    color: TLDefaultColorStyle;
    theme: TLDefaultColorTheme;
    scale: number;
}
export declare const ShapeFill: React.NamedExoticComponent<ShapeFillProps>;
export declare function PatternFill({ d, color, theme }: ShapeFillProps): import("react/jsx-runtime").JSX.Element;
export {};
//# sourceMappingURL=ShapeFill.d.ts.map