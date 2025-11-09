import { AgentPrompt } from '../../shared/types/AgentPrompt';
/**
 * Build a system prompt from all of the prompt parts.
 *
 * If you want to bypass the `PromptPartUtil` system, replace this function with
 * one that returns a hardcoded value.
 *
 * @param prompt - The prompt to build a system prompt for.
 * @returns The system prompt.
 */
export declare function buildSystemPrompt(prompt: AgentPrompt): string;
//# sourceMappingURL=buildSystemPrompt.d.ts.map