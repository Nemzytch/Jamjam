import { Atom, Editor, RecordsDiff, TLRecord, VecModel } from 'tldraw';
import { AgentActionUtil } from '../../shared/actions/AgentActionUtil';
import { AgentHelpers } from '../../shared/AgentHelpers';
import { PromptPartUtil } from '../../shared/parts/PromptPartUtil';
import { AgentAction } from '../../shared/types/AgentAction';
import { AgentInput } from '../../shared/types/AgentInput';
import { AgentPrompt } from '../../shared/types/AgentPrompt';
import { AgentRequest } from '../../shared/types/AgentRequest';
import { ChatHistoryItem } from '../../shared/types/ChatHistoryItem';
import { ContextItem } from '../../shared/types/ContextItem';
import { PromptPart } from '../../shared/types/PromptPart';
import { Streaming } from '../../shared/types/Streaming';
import { TodoItem } from '../../shared/types/TodoItem';
export interface TldrawAgentOptions {
    /** The editor to associate the agent with. */
    editor: Editor;
    /** A key used to differentiate the agent from other agents. */
    id: string;
    /** A callback for when an error occurs. */
    onError: (e: any) => void;
}
/**
 * An agent that can be prompted to edit the canvas.
 * Returned by the `useTldrawAgent` hook.
 *
 * @example
 * ```tsx
 * const agent = useTldrawAgent(editor)
 * agent.prompt({ message: 'Draw a snowman' })
 * ```
 */
export declare class TldrawAgent {
    /** The editor associated with this agent. */
    editor: Editor;
    /** An id to differentiate the agent from other agents. */
    id: string;
    /** A callback for when an error occurs. */
    onError: (e: any) => void;
    /**
     * An atom containing the currently active request.
     * This is mainly used to render highlights and other UI elements.
     */
    $activeRequest: Atom<AgentRequest | null, unknown>;
    /**
     * An atom containing the next request that the agent has scheduled for
     * itself. Null if there is no scheduled request.
     */
    $scheduledRequest: Atom<AgentRequest | null, unknown>;
    /**
     * An atom containing the agent's chat history.
     */
    $chatHistory: Atom<ChatHistoryItem[], unknown>;
    /**
     * An atom containing the position on the page where the current chat
     * started.
     */
    $chatOrigin: Atom<VecModel, unknown>;
    /**
     * An atom containing the agent's todo list.
     */
    $todoList: Atom<TodoItem[], unknown>;
    /**
     * An atom that's used to store document changes made by the user since the
     * previous request.
     */
    $userActionHistory: Atom<RecordsDiff<TLRecord>[], unknown>;
    /**
     * An atom containing currently selected context items.
     *
     * To send context items to the model, include them in the `contextItems`
     * field of a request.
     */
    $contextItems: Atom<ContextItem[], unknown>;
    /**
     * An atom containing the model name that the user has selected. This gets
     * passed through to prompts unless manually overridden.
     *
     * Note: Prompt part utils may ignore or override this value. See the
     * ModelNamePartUtil for an example.
     */
    $modelName: Atom<"claude-4.5-sonnet" | "claude-4-sonnet" | "claude-3.5-sonnet", unknown>;
    /**
     * Create a new tldraw agent.
     */
    constructor({ editor, id, onError }: TldrawAgentOptions);
    /**
     * Dispose of the agent by cancelling requests and stopping listeners.
     */
    dispose(): void;
    /**
     * Get an agent action util for a specific action type.
     *
     * @param type - The type of action to get the util for.
     * @returns The action util.
     */
    getAgentActionUtil(type?: string): AgentActionUtil<AgentAction>;
    /**
     * Get the util type for a provided action type.
     * If no util type is found, returns 'unknown'.
     */
    getAgentActionUtilType(type?: string): "label" | "update" | "unknown" | "add-detail" | "message" | "align" | "bringToFront" | "clear" | "countryInfo" | "count" | "create" | "delete" | "distribute" | "move" | "pen" | "place" | "getInspiration" | "resize" | "review" | "rotate" | "sendToBack" | "setMyView" | "stack" | "think" | "update-todo-list";
    /**
     * Get a prompt part util for a specific part type.
     *
     * @param type - The type of part to get the util for.
     * @returns The part util.
     */
    getPromptPartUtil(type: PromptPart['type']): PromptPartUtil<PromptPart>;
    /**
     * A record of the agent's action util instances.
     * Used by the `getAgentActionUtil` method.
     */
    agentActionUtils: Record<AgentAction['_type'], AgentActionUtil<AgentAction>>;
    /**
     * The agent action util instance for the "unknown" action type.
     *
     * This is returned by the `getAgentActionUtil` method when the action type
     * isn't properly specified. This can happen if the model isn't finished
     * streaming yet or makes a mistake.
     */
    unknownActionUtil: AgentActionUtil<AgentAction>;
    /**
     * A record of the agent's prompt part util instances.
     * Used by the `getPromptPartUtil` method.
     */
    promptPartUtils: Record<PromptPart['type'], PromptPartUtil<PromptPart>>;
    /**
     * Get a full agent request from a user input by filling out any missing
     * values with defaults.
     * @param input - A partial agent request or a string message.
     */
    getFullRequestFromInput(input: AgentInput): AgentRequest;
    /**
     * Convert an input into a partial request.
     * This involves handling the various ways that the input can be provided.
     *
     * @example
     * ```tsx
     * agent.prompt('Draw a cat')
     * agent.prompt(['Draw a cat', 'Draw a dog'])
     * agent.prompt({ messages: 'Draw a cat' })
     * agent.prompt({ message: 'Draw a cat' })
     * ```
     *
     * @param input - The input to get the request partial from.
     * @returns The request partial.
     */
    private getPartialRequestFromInput;
    /**
     * Get a full prompt based on a request.
     *
     * @param request - The request to use for the prompt.
     * @param helpers - The helpers to use.
     * @returns The fully assembled prompt.
     */
    preparePrompt(request: AgentRequest, helpers: AgentHelpers): Promise<AgentPrompt>;
    /**
     * Prompt the agent to edit the canvas.
     *
     * @example
     * ```tsx
     * const agent = useTldrawAgent(editor)
     * agent.prompt('Draw a cat')
     * ```
     *
     * ```tsx
     * agent.prompt({
     *   message: 'Draw a cat in this area',
     *   bounds: {
     *     x: 0,
     *     y: 0,
     *     w: 300,
     *     h: 400,
     *   },
     * })
     * ```
     *
     * @returns A promise for when the agent has finished its work.
     */
    prompt(input: AgentInput): Promise<void>;
    /**
     * Send a single request to the agent and handle its response.
     *
     * Note: This method does not chain multiple requests together. For a full
     * agentic system, use the `prompt` method.
     *
     * Most developers will not want to use this method directly. It's mostly
     * used internally by the `prompt` method, but can also be useful for
     * carrying out evals.
     *
     * @param input - The input to form the request from.
     * @returns A promise for when the request is complete and a cancel function
     * to abort the request.
     */
    request(input: AgentInput): Promise<void>;
    /**
     * Schedule further work for the agent to do after this request has finished.
     * What you schedule will get merged with the currently scheduled request, if there is one.
     *
     * @example
     * ```tsx
     * // Add an instruction
     * agent.schedule('Add more detail.')
     * ```
     *
     * @example
     * ```tsx
     * // Move the viewport
     * agent.schedule({
     *  bounds: { x: 0, y: 0, w: 100, h: 100 },
     * })
     * ```
     *
     * @example
     * ```tsx
     * // Add data to the request
     * agent.schedule({ data: [value] })
     * ```
     */
    schedule(input: AgentInput): void;
    /**
     * Manually override what the agent should do next.
     *
     * @example
     * ```tsx
     * agent.setScheduledRequest('Add more detail.')
     * ```
     *
     * @example
     * ```tsx
     * agent.setScheduledRequest({
     *  message: 'Add more detail to this area.',
     *  bounds: { x: 0, y: 0, w: 100, h: 100 },
     * })
     * ```
     *
     * @example
     * ```tsx
     * // Cancel the scheduled request
     * agent.setScheduledRequest(null)
     * ```
     *
     * @param input - What to set the scheduled request to, or null to cancel
     * the scheduled request.
     */
    setScheduledRequest(input: AgentInput | null): void;
    /**
     * Add a todo item to the agent's todo list.
     * @param text The text of the todo item.
     * @returns The id of the todo item.
     */
    addTodo(text: string): number;
    /**
     * Make the agent perform an action.
     * @param action The action to make the agent do.
     * @param helpers The helpers to use.
     * @returns The diff of the action, and a promise for when the action is finished
     */
    act(action: Streaming<AgentAction>, helpers?: AgentHelpers): {
        diff: RecordsDiff<TLRecord>;
        promise: Promise<void> | null;
    };
    /**
     * A function that cancels the agent's current prompt, if one is active.
     */
    private cancelFn;
    /**
     * Cancel the agent's current prompt, if one is active.
     */
    cancel(): void;
    /**
     * Reset the agent's chat and memory.
     * Cancel the current request if there's one active.
     */
    reset(): void;
    /**
     * Check if the agent is currently working on a request or not.
     */
    isGenerating(): boolean;
    /**
     * Whether the agent is currently acting on the editor or not.
     * This flag is used to prevent agent actions from being recorded as user actions.
     */
    private isActing;
    /**
     * Start recording user actions.
     * @returns A cleanup function to stop recording user actions.
     */
    private startRecordingUserActions;
    /**
     * A function that stops recording user actions.
     */
    private stopRecordingFn;
    /**
     * Stop recording user actions.
     */
    private stopRecordingUserActions;
    /**
     * Add a context item to the agent's context, ensuring that duplicates are
     * not included.
     *
     * @param item The context item to add.
     */
    addToContext(item: ContextItem): void;
    /**
     * Remove a context item from the agent's context.
     * @param item The context item to remove.
     */
    removeFromContext(item: ContextItem): void;
    /**
     * Check if the agent's context contains a specific context item. This could
     * mean as an individual item, or as part of a group of items.
     *
     * @param item The context item to check for.
     * @returns True if the agent's context contains the item, false otherwise.
     */
    hasContextItem(item: ContextItem): boolean;
}
//# sourceMappingURL=TldrawAgent.d.ts.map