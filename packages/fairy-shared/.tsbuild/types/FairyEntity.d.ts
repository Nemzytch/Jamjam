import { VecModel } from '@tldraw/tlschema';
import { T } from 'tldraw';
import { FairyPose } from './FairyPose';
/**
 * An object representing the fairy's game object, such as its position in the world.
 * This should not contain anything to do with the agent.
 */
export interface FairyEntity {
    /** The current position of the fairy. */
    position: VecModel;
    /** Whether the fairy is flipped horizontally. */
    flipX: boolean;
    /** Whether the fairy is selected. */
    isSelected: boolean;
    /** The fairy's current pose, eg. 'thinking'. */
    pose: FairyPose;
    /** A one-off gesture that the fairy is doing. This overrides the current pose until the gesture is complete. */
    gesture: FairyPose | null;
}
export declare const fairyEntityValidator: T.ObjectValidator<FairyEntity>;
//# sourceMappingURL=FairyEntity.d.ts.map