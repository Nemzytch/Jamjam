import { BoxModel } from '@tldraw/tlschema';
/** @public */
export interface TLBrushProps {
    userId?: string;
    brush: BoxModel;
    color?: string;
    opacity?: number;
    className?: string;
}
/** @public @react */
export declare const DefaultBrush: ({ brush, color, opacity, className }: TLBrushProps) => import("react/jsx-runtime").JSX.Element;
//# sourceMappingURL=DefaultBrush.d.ts.map