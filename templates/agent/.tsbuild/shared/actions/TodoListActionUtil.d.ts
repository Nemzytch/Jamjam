import { z } from 'zod';
import { Streaming } from '../types/Streaming';
import { AgentActionUtil } from './AgentActionUtil';
declare const TodoListAction: z.ZodObject<{
    _type: z.ZodLiteral<"update-todo-list">;
    id: z.ZodNumber;
    status: z.ZodEnum<{
        todo: "todo";
        "in-progress": "in-progress";
        done: "done";
    }>;
    text: z.ZodString;
}, z.core.$strip>;
type TodoListAction = z.infer<typeof TodoListAction>;
export declare class TodoListActionUtil extends AgentActionUtil<TodoListAction> {
    static type: "update-todo-list";
    getSchema(): z.ZodObject<{
        _type: z.ZodLiteral<"update-todo-list">;
        id: z.ZodNumber;
        status: z.ZodEnum<{
            todo: "todo";
            "in-progress": "in-progress";
            done: "done";
        }>;
        text: z.ZodString;
    }, z.core.$strip>;
    getInfo(): null;
    applyAction(action: Streaming<TodoListAction>): void;
}
export {};
//# sourceMappingURL=TodoListActionUtil.d.ts.map