import { Editor } from 'tldraw';
import { TldrawAgent } from '../../client/agent/TldrawAgent';
import { AgentModelName } from '../../worker/models';
import { AgentHelpers } from '../AgentHelpers';
import { AgentMessage } from '../types/AgentMessage';
import { AgentRequest } from '../types/AgentRequest';
import { BasePromptPart } from '../types/BasePromptPart';
export declare abstract class PromptPartUtil<T extends BasePromptPart = BasePromptPart> {
    static type: string;
    protected agent?: TldrawAgent;
    protected editor?: Editor;
    constructor(agent?: TldrawAgent);
    /**
     * Get some data to add to the prompt.
     * @returns The prompt part.
     */
    abstract getPart(request: AgentRequest, helpers: AgentHelpers): Promise<T> | T;
    /**
     * Get priority for this prompt part to determine its position in the prompt.
     * Lower numbers have higher priority.
     *
     * This function gets used by the default `buildMessages` function.
     * @returns The priority.
     */
    getPriority(_part: T): number;
    /**
     * Get the name of the model to use for this generation.
     * @returns The model name, or null to not use a model name.
     */
    getModelName(_part: T): AgentModelName | null;
    /**
     * Build an array of text or image content for this prompt part.
     *
     * This function gets used by the default `buildMessages` function.
     * @returns An array of text or image content.
     */
    buildContent(_part: T): string[];
    /**
     * Build an array of messages to send to the model.
     * Note: Overriding this function can bypass the `buildContent` and `getPriority` functions.
     *
     * @returns An array of messages.
     */
    buildMessages(part: T): AgentMessage[];
    /**
     * Build a system message that gets concatenated with the other system messages.
     * @returns The system message, or null to not add anything to the system message.
     */
    buildSystemPrompt(_part: T): string | null;
}
export interface PromptPartUtilConstructor<T extends BasePromptPart = BasePromptPart> {
    new (): PromptPartUtil<T>;
    type: T['type'];
}
//# sourceMappingURL=PromptPartUtil.d.ts.map