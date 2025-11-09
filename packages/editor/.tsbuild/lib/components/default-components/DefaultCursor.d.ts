import { VecModel } from '@tldraw/tlschema';
/** @public */
export interface TLCursorProps {
    userId: string;
    className?: string;
    point: VecModel | null;
    zoom: number;
    color?: string;
    name: string | null;
    chatMessage: string;
}
/** @public @react */
export declare const DefaultCursor: import("react").NamedExoticComponent<TLCursorProps>;
//# sourceMappingURL=DefaultCursor.d.ts.map