import { TldrawAgent } from '../client/agent/TldrawAgent';
import { AddDetailActionUtil } from './actions/AddDetailActionUtil';
import { AgentActionUtil } from './actions/AgentActionUtil';
import { AlignActionUtil } from './actions/AlignActionUtil';
import { BringToFrontActionUtil } from './actions/BringToFrontActionUtil';
import { ClearActionUtil } from './actions/ClearActionUtil';
import { CountryInfoActionUtil } from './actions/CountryInfoActionUtil';
import { CountShapesActionUtil } from './actions/CountShapesActionUtil';
import { CreateActionUtil } from './actions/CreateActionUtil';
import { DeleteActionUtil } from './actions/DeleteActionUtil';
import { DistributeActionUtil } from './actions/DistributeActionUtil';
import { LabelActionUtil } from './actions/LabelActionUtil';
import { MessageActionUtil } from './actions/MessageActionUtil';
import { MoveActionUtil } from './actions/MoveActionUtil';
import { PenActionUtil } from './actions/PenActionUtil';
import { PlaceActionUtil } from './actions/PlaceActionUtil';
import { RandomWikipediaArticleActionUtil } from './actions/RandomWikipediaArticleActionUtil';
import { ResizeActionUtil } from './actions/ResizeActionUtil';
import { ReviewActionUtil } from './actions/ReviewActionUtil';
import { RotateActionUtil } from './actions/RotateActionUtil';
import { SendToBackActionUtil } from './actions/SendToBackActionUtil';
import { SetMyViewActionUtil } from './actions/SetMyViewActionUtil';
import { StackActionUtil } from './actions/StackActionUtil';
import { ThinkActionUtil } from './actions/ThinkActionUtil';
import { TodoListActionUtil } from './actions/TodoListActionUtil';
import { UnknownActionUtil } from './actions/UnknownActionUtil';
import { UpdateActionUtil } from './actions/UpdateActionUtil';
import { BlurryShapesPartUtil } from './parts/BlurryShapesPartUtil';
import { ChatHistoryPartUtil } from './parts/ChatHistoryPartUtil';
import { ContextItemsPartUtil } from './parts/ContextItemsPartUtil';
import { DataPartUtil } from './parts/DataPartUtil';
import { MessagesPartUtil } from './parts/MessagesPartUtil';
import { ModelNamePartUtil } from './parts/ModelNamePartUtil';
import { PeripheralShapesPartUtil } from './parts/PeripheralShapesPartUtil';
import { PromptPartUtil } from './parts/PromptPartUtil';
import { ScreenshotPartUtil } from './parts/ScreenshotPartUtil';
import { SelectedShapesPartUtil } from './parts/SelectedShapesPartUtil';
import { SystemPromptPartUtil } from './parts/SystemPromptPartUtil';
import { TimePartUtil } from './parts/TimePartUtil';
import { TodoListPartUtil } from './parts/TodoListPartUtil';
import { UserActionHistoryPartUtil } from './parts/UserActionHistoryPartUtil';
import { ViewportBoundsPartUtil } from './parts/ViewportBoundsPartUtil';
import { AgentAction } from './types/AgentAction';
import { PromptPart } from './types/PromptPart';
/**
 * Prompt parts determine what information will be sent to the model.
 *
 * To stop sending something to the model, remove it from the list.
 * To send something new to the model, either change one of the existing parts, or add your own.
 */
export declare const PROMPT_PART_UTILS: (typeof BlurryShapesPartUtil | typeof ChatHistoryPartUtil | typeof ContextItemsPartUtil | typeof DataPartUtil | typeof MessagesPartUtil | typeof ModelNamePartUtil | typeof PeripheralShapesPartUtil | typeof ScreenshotPartUtil | typeof SelectedShapesPartUtil | typeof SystemPromptPartUtil | typeof TimePartUtil | typeof TodoListPartUtil | typeof UserActionHistoryPartUtil | typeof ViewportBoundsPartUtil)[];
/**
 * Agent actions determine what actions the agent can take.
 *
 * To prevent the agent from doing an action, remove it from the list.
 * To let the agent do more, either change one of the existing actions, or add your own.
 */
export declare const AGENT_ACTION_UTILS: (typeof AddDetailActionUtil | typeof AlignActionUtil | typeof BringToFrontActionUtil | typeof ClearActionUtil | typeof CountryInfoActionUtil | typeof CountShapesActionUtil | typeof CreateActionUtil | typeof DeleteActionUtil | typeof DistributeActionUtil | typeof LabelActionUtil | typeof MessageActionUtil | typeof MoveActionUtil | typeof PenActionUtil | typeof PlaceActionUtil | typeof RandomWikipediaArticleActionUtil | typeof ResizeActionUtil | typeof ReviewActionUtil | typeof RotateActionUtil | typeof SendToBackActionUtil | typeof SetMyViewActionUtil | typeof StackActionUtil | typeof ThinkActionUtil | typeof TodoListActionUtil | typeof UnknownActionUtil | typeof UpdateActionUtil)[];
/**
 * Get an object containing all prompt part utils.
 */
export declare function getPromptPartUtilsRecord(agent?: TldrawAgent): Record<"messages" | "contextItems" | "selectedShapes" | "data" | "modelName" | "time" | "todoList" | "blurryShapes" | "chatHistory" | "peripheralShapes" | "screenshot" | "system" | "userActionHistory" | "viewportBounds", PromptPartUtil<PromptPart>>;
/**
 * Get an object containing all agent action utils.
 */
export declare function getAgentActionUtilsRecord(agent?: TldrawAgent): Record<"label" | "update" | "unknown" | "add-detail" | "message" | "align" | "bringToFront" | "clear" | "countryInfo" | "count" | "create" | "delete" | "distribute" | "move" | "pen" | "place" | "getInspiration" | "resize" | "review" | "rotate" | "sendToBack" | "setMyView" | "stack" | "think" | "update-todo-list", AgentActionUtil<AgentAction>>;
//# sourceMappingURL=AgentUtils.d.ts.map