import { ChatHistoryActionItem } from '../../../shared/types/ChatHistoryItem';
import { TldrawAgent } from '../../agent/TldrawAgent';
export interface ChatHistoryGroup {
    items: ChatHistoryActionItem[];
    withDiff: boolean;
}
export declare function ChatHistoryGroup({ group, agent, }: {
    group: ChatHistoryGroup;
    agent: TldrawAgent;
}): import("react/jsx-runtime").JSX.Element;
/**
 * Merge adjacent actions into groups where possible.
 */
export declare function getActionHistoryGroups(items: ChatHistoryActionItem[], agent: TldrawAgent): ChatHistoryGroup[];
/**
 * Check if an action can be merged with a group.
 */
export declare function canActionBeGrouped({ item, group, agent, }: {
    item: ChatHistoryActionItem;
    group: ChatHistoryGroup;
    agent: TldrawAgent;
}): boolean;
//# sourceMappingURL=ChatHistoryGroup.d.ts.map