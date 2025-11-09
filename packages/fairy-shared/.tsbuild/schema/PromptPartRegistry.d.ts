import z from 'zod';
import { AgentMessage } from '../types/AgentMessage';
export declare const PromptPartRegistry: z.core.$ZodRegistry<{
    priority: number;
    buildContent?(part: any): string[];
    buildMessages?(part: any): AgentMessage[];
}, z.core.$ZodType<unknown, unknown, z.core.$ZodTypeInternals<unknown, unknown>>>;
//# sourceMappingURL=PromptPartRegistry.d.ts.map