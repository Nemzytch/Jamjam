import { JsonValue } from 'tldraw';
import { AgentRequest } from '../types/AgentRequest';
import { BasePromptPart } from '../types/BasePromptPart';
import { PromptPartUtil } from './PromptPartUtil';
interface DataPart extends BasePromptPart<'data'> {
    data: JsonValue[];
}
/**
 * This prompt part collects up data retrieved by agent actions in the previous request.
 */
export declare class DataPartUtil extends PromptPartUtil<DataPart> {
    static type: "data";
    getPriority(): number;
    getPart(request: AgentRequest): Promise<DataPart>;
    buildContent({ data }: DataPart): string[];
}
export {};
//# sourceMappingURL=DataPartUtil.d.ts.map