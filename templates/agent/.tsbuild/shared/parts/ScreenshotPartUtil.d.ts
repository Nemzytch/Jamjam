import { AgentRequest } from '../types/AgentRequest';
import { BasePromptPart } from '../types/BasePromptPart';
import { PromptPartUtil } from './PromptPartUtil';
export interface ScreenshotPart extends BasePromptPart<'screenshot'> {
    screenshot: string | null;
}
export declare class ScreenshotPartUtil extends PromptPartUtil<ScreenshotPart> {
    static type: "screenshot";
    getPriority(): number;
    getPart(request: AgentRequest): Promise<ScreenshotPart>;
    buildContent({ screenshot }: ScreenshotPart): string[];
}
//# sourceMappingURL=ScreenshotPartUtil.d.ts.map