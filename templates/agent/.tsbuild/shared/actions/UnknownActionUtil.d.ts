import { BaseAgentAction } from '../types/BaseAgentAction';
import { AgentActionUtil } from './AgentActionUtil';
export type UnknownAction = BaseAgentAction<'unknown'>;
/**
 * This event util is used when the event type is unknown.
 * This usually happens because the event type has not finished streaming yet.
 * Sometimes it happens because the model makes a mistake.
 */
export declare class UnknownActionUtil extends AgentActionUtil<UnknownAction> {
    static type: "unknown";
    getInfo(): null;
}
//# sourceMappingURL=UnknownActionUtil.d.ts.map