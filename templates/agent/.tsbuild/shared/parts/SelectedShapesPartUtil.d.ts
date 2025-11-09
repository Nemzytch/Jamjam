import { AgentHelpers } from '../AgentHelpers';
import { SimpleShape } from '../format/SimpleShape';
import { AgentRequest } from '../types/AgentRequest';
import { BasePromptPart } from '../types/BasePromptPart';
import { PromptPartUtil } from './PromptPartUtil';
export interface SelectedShapesPart extends BasePromptPart<'selectedShapes'> {
    shapes: SimpleShape[] | null;
}
export declare class SelectedShapesPartUtil extends PromptPartUtil<SelectedShapesPart> {
    static type: "selectedShapes";
    getPriority(): number;
    getPart(_request: AgentRequest, helpers: AgentHelpers): SelectedShapesPart;
    buildContent({ shapes }: SelectedShapesPart): string[];
}
//# sourceMappingURL=SelectedShapesPartUtil.d.ts.map