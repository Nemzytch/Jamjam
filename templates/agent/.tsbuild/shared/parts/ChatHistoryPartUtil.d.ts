import { AgentHelpers } from '../AgentHelpers';
import { AgentMessage } from '../types/AgentMessage';
import { AgentRequest } from '../types/AgentRequest';
import { BasePromptPart } from '../types/BasePromptPart';
import { ChatHistoryItem } from '../types/ChatHistoryItem';
import { PromptPartUtil } from './PromptPartUtil';
export interface ChatHistoryPart extends BasePromptPart<'chatHistory'> {
    items: ChatHistoryItem[] | null;
}
export declare class ChatHistoryPartUtil extends PromptPartUtil<ChatHistoryPart> {
    static type: "chatHistory";
    getPriority(): number;
    getPart(_request: AgentRequest, helpers: AgentHelpers): Promise<{
        type: "chatHistory";
        items: null;
    } | {
        type: "chatHistory";
        items: ChatHistoryItem[];
    }>;
    buildMessages({ items }: ChatHistoryPart): AgentMessage[];
    private buildHistoryItemMessage;
}
//# sourceMappingURL=ChatHistoryPartUtil.d.ts.map