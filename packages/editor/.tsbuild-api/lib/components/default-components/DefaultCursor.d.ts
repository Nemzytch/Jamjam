import { VecModel } from '@tldraw/tlschema';
/** @public */
export interface TLCursorProps {
    userId: string;
    className?: string;
    point: null | VecModel;
    zoom: number;
    color?: string;
    name: null | string;
    chatMessage: string;
}
/** @public @react */
export declare const DefaultCursor: import("react").NamedExoticComponent<TLCursorProps>;
//# sourceMappingURL=DefaultCursor.d.ts.map