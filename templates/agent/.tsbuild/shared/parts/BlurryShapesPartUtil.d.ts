import { AgentHelpers } from '../AgentHelpers';
import { BlurryShape } from '../format/BlurryShape';
import { AgentRequest } from '../types/AgentRequest';
import { BasePromptPart } from '../types/BasePromptPart';
import { PromptPartUtil } from './PromptPartUtil';
export interface BlurryShapesPart extends BasePromptPart<'blurryShapes'> {
    shapes: BlurryShape[] | null;
}
export declare class BlurryShapesPartUtil extends PromptPartUtil<BlurryShapesPart> {
    static type: "blurryShapes";
    getPriority(): number;
    getPart(request: AgentRequest, helpers: AgentHelpers): BlurryShapesPart;
    buildContent({ shapes }: BlurryShapesPart): string[];
}
//# sourceMappingURL=BlurryShapesPartUtil.d.ts.map