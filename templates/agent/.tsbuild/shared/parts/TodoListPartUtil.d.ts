import { AgentHelpers } from '../AgentHelpers';
import { AgentRequest } from '../types/AgentRequest';
import { BasePromptPart } from '../types/BasePromptPart';
import { TodoItem } from '../types/TodoItem';
import { PromptPartUtil } from './PromptPartUtil';
export interface TodoListPart extends BasePromptPart<'todoList'> {
    items: TodoItem[];
}
export declare class TodoListPartUtil extends PromptPartUtil<TodoListPart> {
    static type: "todoList";
    getPriority(): number;
    getPart(_request: AgentRequest, helpers: AgentHelpers): TodoListPart;
    buildContent({ items }: TodoListPart): string[];
}
//# sourceMappingURL=TodoListPartUtil.d.ts.map