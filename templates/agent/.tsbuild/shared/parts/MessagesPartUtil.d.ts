import { AgentRequest } from '../types/AgentRequest';
import { BasePromptPart } from '../types/BasePromptPart';
import { PromptPartUtil } from './PromptPartUtil';
export interface MessagesPart extends BasePromptPart<'messages'> {
    messages: string[];
    requestType: AgentRequest['type'];
}
export declare class MessagesPartUtil extends PromptPartUtil<MessagesPart> {
    static type: "messages";
    getPriority(): number;
    getPart(request: AgentRequest): MessagesPart;
    buildContent({ messages, requestType }: MessagesPart): string[];
}
//# sourceMappingURL=MessagesPartUtil.d.ts.map