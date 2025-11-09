import { AgentModelName } from '../../worker/models';
import { AgentRequest } from '../types/AgentRequest';
import { BasePromptPart } from '../types/BasePromptPart';
import { PromptPartUtil } from './PromptPartUtil';
export interface ModelNamePart extends BasePromptPart<'modelName'> {
    name: AgentModelName;
}
export declare class ModelNamePartUtil extends PromptPartUtil<ModelNamePart> {
    static type: "modelName";
    /**
     * Get the specified model name for the request.
     */
    getPart(request: AgentRequest): ModelNamePart;
    /**
     * Use the specified model name for this request.
     */
    getModelName(part: ModelNamePart): "claude-4.5-sonnet" | "claude-4-sonnet" | "claude-3.5-sonnet";
}
//# sourceMappingURL=ModelNamePartUtil.d.ts.map