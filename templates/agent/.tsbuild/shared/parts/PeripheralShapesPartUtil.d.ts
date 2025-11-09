import { AgentHelpers } from '../AgentHelpers';
import { PeripheralShapeCluster } from '../format/PeripheralShapesCluster';
import { AgentRequest } from '../types/AgentRequest';
import { BasePromptPart } from '../types/BasePromptPart';
import { PromptPartUtil } from './PromptPartUtil';
export interface PeripheralShapesPart extends BasePromptPart<'peripheralShapes'> {
    clusters: PeripheralShapeCluster[] | null;
}
export declare class PeripheralShapesPartUtil extends PromptPartUtil<PeripheralShapesPart> {
    static type: "peripheralShapes";
    getPriority(): number;
    getPart(request: AgentRequest, helpers: AgentHelpers): PeripheralShapesPart;
    buildContent({ clusters }: PeripheralShapesPart): string[];
}
//# sourceMappingURL=PeripheralShapesPartUtil.d.ts.map