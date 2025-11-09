import { TLHandle, TLShapeId } from '@tldraw/tlschema';
/** @public */
export interface TLHandleProps {
    shapeId: TLShapeId;
    handle: TLHandle;
    zoom: number;
    isCoarse: boolean;
    className?: string;
}
/** @public @react */
export declare function DefaultHandle({ handle, isCoarse, className, zoom }: TLHandleProps): import("react/jsx-runtime").JSX.Element;
//# sourceMappingURL=DefaultHandle.d.ts.map