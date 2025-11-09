import { BasePromptPart } from '../types/BasePromptPart';
import { PromptPartUtil } from './PromptPartUtil';
export type SystemPromptPart = BasePromptPart<'system'>;
export declare class SystemPromptPartUtil extends PromptPartUtil<SystemPromptPart> {
    static type: "system";
    getPart(): SystemPromptPart;
    buildSystemPrompt(_part: SystemPromptPart): string;
}
//# sourceMappingURL=SystemPromptPartUtil.d.ts.map