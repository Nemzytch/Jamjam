import { BasePromptPart } from '../types/BasePromptPart';
import { PromptPartUtil } from './PromptPartUtil';
interface TimePart extends BasePromptPart<'time'> {
    time: string;
}
export declare class TimePartUtil extends PromptPartUtil<TimePart> {
    static type: "time";
    getPart(): TimePart;
    buildContent({ time }: TimePart): string[];
}
export {};
//# sourceMappingURL=TimePartUtil.d.ts.map