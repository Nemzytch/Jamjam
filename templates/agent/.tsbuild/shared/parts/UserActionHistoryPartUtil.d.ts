import { AgentHelpers } from '../AgentHelpers';
import { SimpleShape } from '../format/SimpleShape';
import { AgentRequest } from '../types/AgentRequest';
import { BasePromptPart } from '../types/BasePromptPart';
import { PromptPartUtil } from './PromptPartUtil';
export interface UserActionHistoryPart extends BasePromptPart<'userActionHistory'> {
    added: {
        shapeId: string;
        type: SimpleShape['_type'];
    }[];
    removed: {
        shapeId: string;
        type: SimpleShape['_type'];
    }[];
    updated: {
        shapeId: string;
        type: SimpleShape['_type'];
        before: Partial<SimpleShape>;
        after: Partial<SimpleShape>;
    }[];
}
export declare class UserActionHistoryPartUtil extends PromptPartUtil<UserActionHistoryPart> {
    static type: "userActionHistory";
    getPriority(): number;
    getPart(_request: AgentRequest, helpers: AgentHelpers): UserActionHistoryPart;
    buildContent(part: UserActionHistoryPart): string[];
}
//# sourceMappingURL=UserActionHistoryPartUtil.d.ts.map