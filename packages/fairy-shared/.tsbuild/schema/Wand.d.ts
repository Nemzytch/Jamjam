/**
 * A wand defines what a fairy agent can see and do.
 */
export type Wand = (typeof WAND_DEFINITIONS)[number];
/**
 * Wand definitions determine what wands are available to the agent.
 */
export declare const WAND_DEFINITIONS: [{
    readonly type: "god";
    readonly name: "Almighty Wand";
    readonly description: "A wand that allows the fairy to perform any action.";
    readonly available: true;
    readonly parts: ("personality" | "blurryShapes" | "chatHistory" | "time" | "contextItems" | "currentProject" | "data" | "messages" | "peripheralShapes" | "screenshot" | "selectedShapes" | "sharedTodoList" | "userActionHistory" | "viewportBounds" | "otherFairies" | "wand")[];
    readonly actions: ("message" | "align" | "assign-todo-item" | "bring-to-front" | "create" | "delete" | "distribute" | "end-current-project" | "enter-orchestration-mode" | "fly-to-bounds" | "imbue-personality" | "label" | "move" | "pen" | "place" | "resize" | "review" | "rotate" | "send-to-back" | "update-todo-list" | "stack" | "start-project" | "think" | "update")[];
}, {
    readonly type: "default";
    readonly name: "Default Wand";
    readonly description: "A wand that allows the fairy to perform default actions.";
    readonly available: true;
    readonly parts: ("personality" | "blurryShapes" | "chatHistory" | "time" | "contextItems" | "currentProject" | "data" | "messages" | "peripheralShapes" | "screenshot" | "selectedShapes" | "sharedTodoList" | "userActionHistory" | "viewportBounds" | "otherFairies" | "wand")[];
    readonly actions: ("message" | "align" | "assign-todo-item" | "bring-to-front" | "create" | "delete" | "distribute" | "enter-orchestration-mode" | "fly-to-bounds" | "imbue-personality" | "label" | "move" | "pen" | "place" | "resize" | "review" | "rotate" | "send-to-back" | "update-todo-list" | "stack" | "think" | "update")[];
}, {
    readonly type: "orchestrator";
    readonly name: "Orchestrator Wand";
    readonly description: "A wand that allows the fairy to orchestrate other fairies.";
    readonly available: true;
    readonly parts: ("personality" | "blurryShapes" | "chatHistory" | "time" | "contextItems" | "currentProject" | "data" | "messages" | "peripheralShapes" | "screenshot" | "selectedShapes" | "sharedTodoList" | "userActionHistory" | "viewportBounds" | "otherFairies" | "wand")[];
    readonly actions: ["message", "think", "review", "update-todo-list", "fly-to-bounds", "assign-todo-item", "start-project", "end-current-project"];
}, {
    readonly type: "drone";
    readonly name: "Drone Wand";
    readonly description: "A wand that allows the fairy to perform simple actions.";
    readonly available: true;
    readonly parts: ["messages", "personality", "wand", "blurryShapes", "screenshot", "viewportBounds", "chatHistory", "sharedTodoList", "currentProject"];
    readonly actions: ("message" | "align" | "bring-to-front" | "create" | "delete" | "distribute" | "fly-to-bounds" | "imbue-personality" | "label" | "move" | "pen" | "place" | "resize" | "review" | "rotate" | "send-to-back" | "update-todo-list" | "stack" | "think" | "update")[];
}, {
    readonly type: "personality";
    readonly name: "Personality Wand";
    readonly available: false;
    readonly description: "A wand for taking a user prompt and imbuing it with the fairy's personality. Used internally.";
    readonly parts: ("personality" | "blurryShapes" | "chatHistory" | "time" | "contextItems" | "currentProject" | "data" | "messages" | "peripheralShapes" | "screenshot" | "selectedShapes" | "sharedTodoList" | "userActionHistory" | "viewportBounds" | "otherFairies" | "wand")[];
    readonly actions: ["think", "imbue-personality"];
}, {
    readonly type: "pen";
    readonly name: "Pen Wand";
    readonly description: "A wand for drawing pictures with a pen.";
    readonly available: true;
    readonly parts: ("personality" | "blurryShapes" | "chatHistory" | "time" | "contextItems" | "currentProject" | "data" | "messages" | "peripheralShapes" | "screenshot" | "selectedShapes" | "sharedTodoList" | "userActionHistory" | "viewportBounds" | "otherFairies" | "wand")[];
    readonly actions: ["message", "think", "review", "update-todo-list", "fly-to-bounds", "pen", "delete", "update", "move", "bring-to-front", "send-to-back", "rotate", "resize"];
}, {
    readonly type: "destroy";
    readonly name: "The Destroyer";
    readonly description: "A wand that can only delete.";
    readonly available: true;
    readonly parts: ("personality" | "blurryShapes" | "chatHistory" | "time" | "contextItems" | "currentProject" | "data" | "messages" | "peripheralShapes" | "screenshot" | "selectedShapes" | "sharedTodoList" | "userActionHistory" | "viewportBounds" | "otherFairies" | "wand")[];
    readonly actions: ["message", "think", "review", "update-todo-list", "fly-to-bounds", "delete"];
}, {
    readonly type: "mouth";
    readonly name: "Mouth Wand";
    readonly description: "A wand with a mouth on the end. With this wand, your fairy will speak with you, but won't be able to edit the canvas.";
    readonly available: true;
    readonly parts: ("personality" | "blurryShapes" | "chatHistory" | "time" | "contextItems" | "currentProject" | "data" | "messages" | "peripheralShapes" | "screenshot" | "selectedShapes" | "sharedTodoList" | "userActionHistory" | "viewportBounds" | "otherFairies" | "wand")[];
    readonly actions: ["message", "think", "review", "update-todo-list", "fly-to-bounds"];
}, {
    readonly type: "diagram";
    readonly name: "Diagramming Wand";
    readonly description: "A wand for creating diagrams. It can manipulate shapes, but cannot draw with the pen.";
    readonly available: true;
    readonly parts: ("personality" | "blurryShapes" | "chatHistory" | "time" | "contextItems" | "currentProject" | "data" | "messages" | "peripheralShapes" | "screenshot" | "selectedShapes" | "sharedTodoList" | "userActionHistory" | "viewportBounds" | "otherFairies" | "wand")[];
    readonly actions: ["message", "think", "review", "update-todo-list", "fly-to-bounds", "create", "delete", "update", "move", "bring-to-front", "send-to-back", "rotate", "resize", "align", "distribute", "stack"];
}, {
    readonly type: "blindfold";
    readonly name: "Blindfolded Wand";
    readonly description: "A wand that allows the fairy to perform any action, but prevents the fairy from seeing anything.";
    readonly available: true;
    readonly parts: ["wand", "messages"];
    readonly actions: ("message" | "align" | "assign-todo-item" | "bring-to-front" | "create" | "delete" | "distribute" | "enter-orchestration-mode" | "fly-to-bounds" | "imbue-personality" | "label" | "move" | "pen" | "place" | "resize" | "review" | "rotate" | "send-to-back" | "update-todo-list" | "stack" | "think" | "update")[];
}];
export declare const WAND_TYPES: ("default" | "personality" | "pen" | "god" | "orchestrator" | "drone" | "destroy" | "mouth" | "diagram" | "blindfold")[];
export declare const WAND_DEFINITIONS_MAP: {
    [k: string]: {
        readonly type: "god";
        readonly name: "Almighty Wand";
        readonly description: "A wand that allows the fairy to perform any action.";
        readonly available: true;
        readonly parts: ("personality" | "blurryShapes" | "chatHistory" | "time" | "contextItems" | "currentProject" | "data" | "messages" | "peripheralShapes" | "screenshot" | "selectedShapes" | "sharedTodoList" | "userActionHistory" | "viewportBounds" | "otherFairies" | "wand")[];
        readonly actions: ("message" | "align" | "assign-todo-item" | "bring-to-front" | "create" | "delete" | "distribute" | "end-current-project" | "enter-orchestration-mode" | "fly-to-bounds" | "imbue-personality" | "label" | "move" | "pen" | "place" | "resize" | "review" | "rotate" | "send-to-back" | "update-todo-list" | "stack" | "start-project" | "think" | "update")[];
    } | {
        readonly type: "default";
        readonly name: "Default Wand";
        readonly description: "A wand that allows the fairy to perform default actions.";
        readonly available: true;
        readonly parts: ("personality" | "blurryShapes" | "chatHistory" | "time" | "contextItems" | "currentProject" | "data" | "messages" | "peripheralShapes" | "screenshot" | "selectedShapes" | "sharedTodoList" | "userActionHistory" | "viewportBounds" | "otherFairies" | "wand")[];
        readonly actions: ("message" | "align" | "assign-todo-item" | "bring-to-front" | "create" | "delete" | "distribute" | "enter-orchestration-mode" | "fly-to-bounds" | "imbue-personality" | "label" | "move" | "pen" | "place" | "resize" | "review" | "rotate" | "send-to-back" | "update-todo-list" | "stack" | "think" | "update")[];
    } | {
        readonly type: "orchestrator";
        readonly name: "Orchestrator Wand";
        readonly description: "A wand that allows the fairy to orchestrate other fairies.";
        readonly available: true;
        readonly parts: ("personality" | "blurryShapes" | "chatHistory" | "time" | "contextItems" | "currentProject" | "data" | "messages" | "peripheralShapes" | "screenshot" | "selectedShapes" | "sharedTodoList" | "userActionHistory" | "viewportBounds" | "otherFairies" | "wand")[];
        readonly actions: ["message", "think", "review", "update-todo-list", "fly-to-bounds", "assign-todo-item", "start-project", "end-current-project"];
    } | {
        readonly type: "drone";
        readonly name: "Drone Wand";
        readonly description: "A wand that allows the fairy to perform simple actions.";
        readonly available: true;
        readonly parts: ["messages", "personality", "wand", "blurryShapes", "screenshot", "viewportBounds", "chatHistory", "sharedTodoList", "currentProject"];
        readonly actions: ("message" | "align" | "bring-to-front" | "create" | "delete" | "distribute" | "fly-to-bounds" | "imbue-personality" | "label" | "move" | "pen" | "place" | "resize" | "review" | "rotate" | "send-to-back" | "update-todo-list" | "stack" | "think" | "update")[];
    } | {
        readonly type: "personality";
        readonly name: "Personality Wand";
        readonly available: false;
        readonly description: "A wand for taking a user prompt and imbuing it with the fairy's personality. Used internally.";
        readonly parts: ("personality" | "blurryShapes" | "chatHistory" | "time" | "contextItems" | "currentProject" | "data" | "messages" | "peripheralShapes" | "screenshot" | "selectedShapes" | "sharedTodoList" | "userActionHistory" | "viewportBounds" | "otherFairies" | "wand")[];
        readonly actions: ["think", "imbue-personality"];
    } | {
        readonly type: "pen";
        readonly name: "Pen Wand";
        readonly description: "A wand for drawing pictures with a pen.";
        readonly available: true;
        readonly parts: ("personality" | "blurryShapes" | "chatHistory" | "time" | "contextItems" | "currentProject" | "data" | "messages" | "peripheralShapes" | "screenshot" | "selectedShapes" | "sharedTodoList" | "userActionHistory" | "viewportBounds" | "otherFairies" | "wand")[];
        readonly actions: ["message", "think", "review", "update-todo-list", "fly-to-bounds", "pen", "delete", "update", "move", "bring-to-front", "send-to-back", "rotate", "resize"];
    } | {
        readonly type: "destroy";
        readonly name: "The Destroyer";
        readonly description: "A wand that can only delete.";
        readonly available: true;
        readonly parts: ("personality" | "blurryShapes" | "chatHistory" | "time" | "contextItems" | "currentProject" | "data" | "messages" | "peripheralShapes" | "screenshot" | "selectedShapes" | "sharedTodoList" | "userActionHistory" | "viewportBounds" | "otherFairies" | "wand")[];
        readonly actions: ["message", "think", "review", "update-todo-list", "fly-to-bounds", "delete"];
    } | {
        readonly type: "mouth";
        readonly name: "Mouth Wand";
        readonly description: "A wand with a mouth on the end. With this wand, your fairy will speak with you, but won't be able to edit the canvas.";
        readonly available: true;
        readonly parts: ("personality" | "blurryShapes" | "chatHistory" | "time" | "contextItems" | "currentProject" | "data" | "messages" | "peripheralShapes" | "screenshot" | "selectedShapes" | "sharedTodoList" | "userActionHistory" | "viewportBounds" | "otherFairies" | "wand")[];
        readonly actions: ["message", "think", "review", "update-todo-list", "fly-to-bounds"];
    } | {
        readonly type: "diagram";
        readonly name: "Diagramming Wand";
        readonly description: "A wand for creating diagrams. It can manipulate shapes, but cannot draw with the pen.";
        readonly available: true;
        readonly parts: ("personality" | "blurryShapes" | "chatHistory" | "time" | "contextItems" | "currentProject" | "data" | "messages" | "peripheralShapes" | "screenshot" | "selectedShapes" | "sharedTodoList" | "userActionHistory" | "viewportBounds" | "otherFairies" | "wand")[];
        readonly actions: ["message", "think", "review", "update-todo-list", "fly-to-bounds", "create", "delete", "update", "move", "bring-to-front", "send-to-back", "rotate", "resize", "align", "distribute", "stack"];
    } | {
        readonly type: "blindfold";
        readonly name: "Blindfolded Wand";
        readonly description: "A wand that allows the fairy to perform any action, but prevents the fairy from seeing anything.";
        readonly available: true;
        readonly parts: ["wand", "messages"];
        readonly actions: ("message" | "align" | "assign-todo-item" | "bring-to-front" | "create" | "delete" | "distribute" | "enter-orchestration-mode" | "fly-to-bounds" | "imbue-personality" | "label" | "move" | "pen" | "place" | "resize" | "review" | "rotate" | "send-to-back" | "update-todo-list" | "stack" | "think" | "update")[];
    };
};
export declare function getWand(type: Wand['type']): Wand;
//# sourceMappingURL=Wand.d.ts.map