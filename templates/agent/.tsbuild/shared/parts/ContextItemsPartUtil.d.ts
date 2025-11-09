import { AgentHelpers } from '../AgentHelpers';
import { AgentRequest } from '../types/AgentRequest';
import { BasePromptPart } from '../types/BasePromptPart';
import { ContextItem } from '../types/ContextItem';
import { PromptPartUtil } from './PromptPartUtil';
export interface ContextItemsPart extends BasePromptPart<'contextItems'> {
    items: ContextItem[];
    requestType: AgentRequest['type'];
}
export declare class ContextItemsPartUtil extends PromptPartUtil<ContextItemsPart> {
    static type: "contextItems";
    getPriority(): number;
    getPart(request: AgentRequest, helpers: AgentHelpers): ContextItemsPart;
    buildContent({ items, requestType }: ContextItemsPart): string[];
}
//# sourceMappingURL=ContextItemsPartUtil.d.ts.map