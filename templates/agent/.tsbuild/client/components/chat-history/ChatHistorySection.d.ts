import { ChatHistoryActionItem, ChatHistoryContinuationItem, ChatHistoryItem, ChatHistoryPromptItem } from '../../../shared/types/ChatHistoryItem';
import { TldrawAgent } from '../../agent/TldrawAgent';
export interface ChatHistorySection {
    prompt: ChatHistoryPromptItem;
    items: (ChatHistoryActionItem | ChatHistoryContinuationItem)[];
}
export declare function ChatHistorySection({ section, agent, loading, }: {
    section: ChatHistorySection;
    agent: TldrawAgent;
    loading: boolean;
}): import("react/jsx-runtime").JSX.Element;
export declare function getAgentHistorySections(items: ChatHistoryItem[]): ChatHistorySection[];
//# sourceMappingURL=ChatHistorySection.d.ts.map