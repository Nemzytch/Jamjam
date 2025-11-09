import { BoxModel } from 'tldraw';
import { AgentHelpers } from '../AgentHelpers';
import { AgentRequest } from '../types/AgentRequest';
import { BasePromptPart } from '../types/BasePromptPart';
import { PromptPartUtil } from './PromptPartUtil';
export interface ViewportBoundsPart extends BasePromptPart<'viewportBounds'> {
    userBounds: BoxModel | null;
    agentBounds: BoxModel | null;
}
export declare class ViewportBoundsPartUtil extends PromptPartUtil<ViewportBoundsPart> {
    static type: "viewportBounds";
    getPriority(): number;
    getPart(request: AgentRequest, helpers: AgentHelpers): ViewportBoundsPart;
    buildContent({ userBounds, agentBounds }: ViewportBoundsPart): string[];
}
/**
 * Determines the relative position of box B from box A's perspective.
 */
export declare function getRelativePositionDescription(boxA: BoxModel, boxB: BoxModel): string;
//# sourceMappingURL=ViewportBoundsPartUtil.d.ts.map