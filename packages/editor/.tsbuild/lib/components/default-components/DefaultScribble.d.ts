import { TLScribble } from '@tldraw/tlschema';
/** @public */
export interface TLScribbleProps {
    userId?: string;
    scribble: TLScribble;
    zoom: number;
    color?: string;
    opacity?: number;
    className?: string;
}
/** @public @react */
export declare function DefaultScribble({ scribble, zoom, color, opacity, className }: TLScribbleProps): import("react/jsx-runtime").JSX.Element | null;
//# sourceMappingURL=DefaultScribble.d.ts.map