import { AgentAction } from '../../../shared/types/AgentAction';
import { ChatHistoryInfo } from '../../../shared/types/ChatHistoryInfo';
import { Streaming } from '../../../shared/types/Streaming';
import { TldrawAgent } from '../../agent/TldrawAgent';
/**
 * Get the full info for an action to display in chat history UI.
 * This function adds default values for any unset properties.
 * If the action's util returns null, the action will not be shown in chat history.
 */
export declare function getActionInfo(action: Streaming<AgentAction>, agent: TldrawAgent): ChatHistoryInfo;
//# sourceMappingURL=getActionInfo.d.ts.map