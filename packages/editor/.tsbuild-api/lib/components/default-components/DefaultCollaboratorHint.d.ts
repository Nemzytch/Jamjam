import { VecModel } from '@tldraw/tlschema';
import { Box } from '../../primitives/Box';
/** @public */
export interface TLCollaboratorHintProps {
    userId: string;
    className?: string;
    point: VecModel;
    viewport: Box;
    zoom: number;
    opacity?: number;
    color: string;
}
/** @public @react */
export declare function DefaultCollaboratorHint({ className, zoom, point, color, viewport, opacity, }: TLCollaboratorHintProps): import("react/jsx-runtime").JSX.Element;
//# sourceMappingURL=DefaultCollaboratorHint.d.ts.map