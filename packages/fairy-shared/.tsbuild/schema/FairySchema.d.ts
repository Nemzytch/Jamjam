/**
 * Agent action schemas determine what actions the agent can take.
 */
export declare const AGENT_ACTION_SCHEMAS: readonly [import("zod").ZodObject<{
    _type: import("zod").ZodLiteral<"message">;
    text: import("zod").ZodString;
}, import("zod/v4/core").$strip>, import("zod").ZodObject<{
    _type: import("zod").ZodLiteral<"think">;
    text: import("zod").ZodString;
}, import("zod/v4/core").$strip>, import("zod").ZodObject<{
    _type: import("zod").ZodLiteral<"review">;
    intent: import("zod").ZodString;
    x: import("zod").ZodNumber;
    y: import("zod").ZodNumber;
    w: import("zod").ZodNumber;
    h: import("zod").ZodNumber;
}, import("zod/v4/core").$strip>, import("zod").ZodObject<{
    _type: import("zod").ZodLiteral<"update-todo-list">;
    id: import("zod").ZodNumber;
    status: import("zod").ZodEnum<{
        todo: "todo";
        "in-progress": "in-progress";
        done: "done";
    }>;
    text: import("zod").ZodString;
    claimedById: import("zod").ZodOptional<import("zod").ZodString>;
    x: import("zod").ZodOptional<import("zod").ZodNumber>;
    y: import("zod").ZodOptional<import("zod").ZodNumber>;
}, import("zod/v4/core").$strip>, import("zod").ZodObject<{
    _type: import("zod").ZodLiteral<"fly-to-bounds">;
    intent: import("zod").ZodString;
    x: import("zod").ZodNumber;
    y: import("zod").ZodNumber;
    w: import("zod").ZodNumber;
    h: import("zod").ZodNumber;
}, import("zod/v4/core").$strip>, import("zod").ZodObject<{
    _type: import("zod").ZodLiteral<"enter-orchestration-mode">;
}, import("zod/v4/core").$strip>, import("zod").ZodObject<{
    _type: import("zod").ZodLiteral<"create">;
    intent: import("zod").ZodString;
    shape: import("zod").ZodUnion<readonly [import("zod").ZodObject<{
        _type: import("zod").ZodLiteral<"draw">;
        color: import("zod").ZodEnum<{
            red: "red";
            "light-red": "light-red";
            green: "green";
            "light-green": "light-green";
            blue: "blue";
            "light-blue": "light-blue";
            orange: "orange";
            yellow: "yellow";
            black: "black";
            violet: "violet";
            "light-violet": "light-violet";
            grey: "grey";
            white: "white";
        }>;
        fill: import("zod").ZodOptional<import("zod").ZodEnum<{
            none: "none";
            tint: "tint";
            background: "background";
            solid: "solid";
            pattern: "pattern";
        }>>;
        note: import("zod").ZodString;
        shapeId: import("zod").ZodString;
    }, import("zod/v4/core").$strip>, import("zod").ZodObject<{
        _type: import("zod").ZodEnum<{
            rectangle: "rectangle";
            ellipse: "ellipse";
            triangle: "triangle";
            diamond: "diamond";
            hexagon: "hexagon";
            pill: "pill";
            cloud: "cloud";
            "x-box": "x-box";
            "check-box": "check-box";
            heart: "heart";
            pentagon: "pentagon";
            octagon: "octagon";
            star: "star";
            "parallelogram-right": "parallelogram-right";
            "parallelogram-left": "parallelogram-left";
            trapezoid: "trapezoid";
            "fat-arrow-right": "fat-arrow-right";
            "fat-arrow-left": "fat-arrow-left";
            "fat-arrow-up": "fat-arrow-up";
            "fat-arrow-down": "fat-arrow-down";
        }>;
        color: import("zod").ZodEnum<{
            red: "red";
            "light-red": "light-red";
            green: "green";
            "light-green": "light-green";
            blue: "blue";
            "light-blue": "light-blue";
            orange: "orange";
            yellow: "yellow";
            black: "black";
            violet: "violet";
            "light-violet": "light-violet";
            grey: "grey";
            white: "white";
        }>;
        fill: import("zod").ZodEnum<{
            none: "none";
            tint: "tint";
            background: "background";
            solid: "solid";
            pattern: "pattern";
        }>;
        h: import("zod").ZodNumber;
        note: import("zod").ZodString;
        shapeId: import("zod").ZodString;
        text: import("zod").ZodOptional<import("zod").ZodString>;
        textAlign: import("zod").ZodOptional<import("zod").ZodEnum<{
            start: "start";
            middle: "middle";
            end: "end";
        }>>;
        w: import("zod").ZodNumber;
        x: import("zod").ZodNumber;
        y: import("zod").ZodNumber;
    }, import("zod/v4/core").$strip>, import("zod").ZodObject<{
        _type: import("zod").ZodLiteral<"line">;
        color: import("zod").ZodEnum<{
            red: "red";
            "light-red": "light-red";
            green: "green";
            "light-green": "light-green";
            blue: "blue";
            "light-blue": "light-blue";
            orange: "orange";
            yellow: "yellow";
            black: "black";
            violet: "violet";
            "light-violet": "light-violet";
            grey: "grey";
            white: "white";
        }>;
        note: import("zod").ZodString;
        shapeId: import("zod").ZodString;
        x1: import("zod").ZodNumber;
        x2: import("zod").ZodNumber;
        y1: import("zod").ZodNumber;
        y2: import("zod").ZodNumber;
    }, import("zod/v4/core").$strip>, import("zod").ZodObject<{
        _type: import("zod").ZodLiteral<"text">;
        anchor: import("zod").ZodEnum<{
            "bottom-center": "bottom-center";
            "bottom-left": "bottom-left";
            "bottom-right": "bottom-right";
            "center-left": "center-left";
            "center-right": "center-right";
            center: "center";
            "top-center": "top-center";
            "top-left": "top-left";
            "top-right": "top-right";
        }>;
        color: import("zod").ZodEnum<{
            red: "red";
            "light-red": "light-red";
            green: "green";
            "light-green": "light-green";
            blue: "blue";
            "light-blue": "light-blue";
            orange: "orange";
            yellow: "yellow";
            black: "black";
            violet: "violet";
            "light-violet": "light-violet";
            grey: "grey";
            white: "white";
        }>;
        fontSize: import("zod").ZodOptional<import("zod").ZodNumber>;
        note: import("zod").ZodString;
        shapeId: import("zod").ZodString;
        text: import("zod").ZodString;
        width: import("zod").ZodOptional<import("zod").ZodNumber>;
        wrap: import("zod").ZodOptional<import("zod").ZodBoolean>;
        x: import("zod").ZodNumber;
        y: import("zod").ZodNumber;
    }, import("zod/v4/core").$strip>, import("zod").ZodObject<{
        _type: import("zod").ZodLiteral<"arrow">;
        color: import("zod").ZodEnum<{
            red: "red";
            "light-red": "light-red";
            green: "green";
            "light-green": "light-green";
            blue: "blue";
            "light-blue": "light-blue";
            orange: "orange";
            yellow: "yellow";
            black: "black";
            violet: "violet";
            "light-violet": "light-violet";
            grey: "grey";
            white: "white";
        }>;
        fromId: import("zod").ZodNullable<import("zod").ZodString>;
        note: import("zod").ZodString;
        shapeId: import("zod").ZodString;
        text: import("zod").ZodOptional<import("zod").ZodString>;
        toId: import("zod").ZodNullable<import("zod").ZodString>;
        x1: import("zod").ZodNumber;
        x2: import("zod").ZodNumber;
        y1: import("zod").ZodNumber;
        y2: import("zod").ZodNumber;
        bend: import("zod").ZodOptional<import("zod").ZodNumber>;
    }, import("zod/v4/core").$strip>, import("zod").ZodObject<{
        _type: import("zod").ZodLiteral<"note">;
        color: import("zod").ZodEnum<{
            red: "red";
            "light-red": "light-red";
            green: "green";
            "light-green": "light-green";
            blue: "blue";
            "light-blue": "light-blue";
            orange: "orange";
            yellow: "yellow";
            black: "black";
            violet: "violet";
            "light-violet": "light-violet";
            grey: "grey";
            white: "white";
        }>;
        note: import("zod").ZodString;
        shapeId: import("zod").ZodString;
        text: import("zod").ZodOptional<import("zod").ZodString>;
        x: import("zod").ZodNumber;
        y: import("zod").ZodNumber;
    }, import("zod/v4/core").$strip>, import("zod").ZodObject<{
        _type: import("zod").ZodLiteral<"unknown">;
        note: import("zod").ZodString;
        shapeId: import("zod").ZodString;
        subType: import("zod").ZodString;
        x: import("zod").ZodNumber;
        y: import("zod").ZodNumber;
    }, import("zod/v4/core").$strip>]>;
}, import("zod/v4/core").$strip>, import("zod").ZodObject<{
    _type: import("zod").ZodLiteral<"delete">;
    intent: import("zod").ZodString;
    shapeId: import("zod").ZodString;
}, import("zod/v4/core").$strip>, import("zod").ZodObject<{
    _type: import("zod").ZodLiteral<"update">;
    intent: import("zod").ZodString;
    update: import("zod").ZodUnion<readonly [import("zod").ZodObject<{
        _type: import("zod").ZodLiteral<"draw">;
        color: import("zod").ZodEnum<{
            red: "red";
            "light-red": "light-red";
            green: "green";
            "light-green": "light-green";
            blue: "blue";
            "light-blue": "light-blue";
            orange: "orange";
            yellow: "yellow";
            black: "black";
            violet: "violet";
            "light-violet": "light-violet";
            grey: "grey";
            white: "white";
        }>;
        fill: import("zod").ZodOptional<import("zod").ZodEnum<{
            none: "none";
            tint: "tint";
            background: "background";
            solid: "solid";
            pattern: "pattern";
        }>>;
        note: import("zod").ZodString;
        shapeId: import("zod").ZodString;
    }, import("zod/v4/core").$strip>, import("zod").ZodObject<{
        _type: import("zod").ZodEnum<{
            rectangle: "rectangle";
            ellipse: "ellipse";
            triangle: "triangle";
            diamond: "diamond";
            hexagon: "hexagon";
            pill: "pill";
            cloud: "cloud";
            "x-box": "x-box";
            "check-box": "check-box";
            heart: "heart";
            pentagon: "pentagon";
            octagon: "octagon";
            star: "star";
            "parallelogram-right": "parallelogram-right";
            "parallelogram-left": "parallelogram-left";
            trapezoid: "trapezoid";
            "fat-arrow-right": "fat-arrow-right";
            "fat-arrow-left": "fat-arrow-left";
            "fat-arrow-up": "fat-arrow-up";
            "fat-arrow-down": "fat-arrow-down";
        }>;
        color: import("zod").ZodEnum<{
            red: "red";
            "light-red": "light-red";
            green: "green";
            "light-green": "light-green";
            blue: "blue";
            "light-blue": "light-blue";
            orange: "orange";
            yellow: "yellow";
            black: "black";
            violet: "violet";
            "light-violet": "light-violet";
            grey: "grey";
            white: "white";
        }>;
        fill: import("zod").ZodEnum<{
            none: "none";
            tint: "tint";
            background: "background";
            solid: "solid";
            pattern: "pattern";
        }>;
        h: import("zod").ZodNumber;
        note: import("zod").ZodString;
        shapeId: import("zod").ZodString;
        text: import("zod").ZodOptional<import("zod").ZodString>;
        textAlign: import("zod").ZodOptional<import("zod").ZodEnum<{
            start: "start";
            middle: "middle";
            end: "end";
        }>>;
        w: import("zod").ZodNumber;
        x: import("zod").ZodNumber;
        y: import("zod").ZodNumber;
    }, import("zod/v4/core").$strip>, import("zod").ZodObject<{
        _type: import("zod").ZodLiteral<"line">;
        color: import("zod").ZodEnum<{
            red: "red";
            "light-red": "light-red";
            green: "green";
            "light-green": "light-green";
            blue: "blue";
            "light-blue": "light-blue";
            orange: "orange";
            yellow: "yellow";
            black: "black";
            violet: "violet";
            "light-violet": "light-violet";
            grey: "grey";
            white: "white";
        }>;
        note: import("zod").ZodString;
        shapeId: import("zod").ZodString;
        x1: import("zod").ZodNumber;
        x2: import("zod").ZodNumber;
        y1: import("zod").ZodNumber;
        y2: import("zod").ZodNumber;
    }, import("zod/v4/core").$strip>, import("zod").ZodObject<{
        _type: import("zod").ZodLiteral<"text">;
        anchor: import("zod").ZodEnum<{
            "bottom-center": "bottom-center";
            "bottom-left": "bottom-left";
            "bottom-right": "bottom-right";
            "center-left": "center-left";
            "center-right": "center-right";
            center: "center";
            "top-center": "top-center";
            "top-left": "top-left";
            "top-right": "top-right";
        }>;
        color: import("zod").ZodEnum<{
            red: "red";
            "light-red": "light-red";
            green: "green";
            "light-green": "light-green";
            blue: "blue";
            "light-blue": "light-blue";
            orange: "orange";
            yellow: "yellow";
            black: "black";
            violet: "violet";
            "light-violet": "light-violet";
            grey: "grey";
            white: "white";
        }>;
        fontSize: import("zod").ZodOptional<import("zod").ZodNumber>;
        note: import("zod").ZodString;
        shapeId: import("zod").ZodString;
        text: import("zod").ZodString;
        width: import("zod").ZodOptional<import("zod").ZodNumber>;
        wrap: import("zod").ZodOptional<import("zod").ZodBoolean>;
        x: import("zod").ZodNumber;
        y: import("zod").ZodNumber;
    }, import("zod/v4/core").$strip>, import("zod").ZodObject<{
        _type: import("zod").ZodLiteral<"arrow">;
        color: import("zod").ZodEnum<{
            red: "red";
            "light-red": "light-red";
            green: "green";
            "light-green": "light-green";
            blue: "blue";
            "light-blue": "light-blue";
            orange: "orange";
            yellow: "yellow";
            black: "black";
            violet: "violet";
            "light-violet": "light-violet";
            grey: "grey";
            white: "white";
        }>;
        fromId: import("zod").ZodNullable<import("zod").ZodString>;
        note: import("zod").ZodString;
        shapeId: import("zod").ZodString;
        text: import("zod").ZodOptional<import("zod").ZodString>;
        toId: import("zod").ZodNullable<import("zod").ZodString>;
        x1: import("zod").ZodNumber;
        x2: import("zod").ZodNumber;
        y1: import("zod").ZodNumber;
        y2: import("zod").ZodNumber;
        bend: import("zod").ZodOptional<import("zod").ZodNumber>;
    }, import("zod/v4/core").$strip>, import("zod").ZodObject<{
        _type: import("zod").ZodLiteral<"note">;
        color: import("zod").ZodEnum<{
            red: "red";
            "light-red": "light-red";
            green: "green";
            "light-green": "light-green";
            blue: "blue";
            "light-blue": "light-blue";
            orange: "orange";
            yellow: "yellow";
            black: "black";
            violet: "violet";
            "light-violet": "light-violet";
            grey: "grey";
            white: "white";
        }>;
        note: import("zod").ZodString;
        shapeId: import("zod").ZodString;
        text: import("zod").ZodOptional<import("zod").ZodString>;
        x: import("zod").ZodNumber;
        y: import("zod").ZodNumber;
    }, import("zod/v4/core").$strip>, import("zod").ZodObject<{
        _type: import("zod").ZodLiteral<"unknown">;
        note: import("zod").ZodString;
        shapeId: import("zod").ZodString;
        subType: import("zod").ZodString;
        x: import("zod").ZodNumber;
        y: import("zod").ZodNumber;
    }, import("zod/v4/core").$strip>]>;
}, import("zod/v4/core").$strip>, import("zod").ZodObject<{
    _type: import("zod").ZodLiteral<"label">;
    intent: import("zod").ZodString;
    shapeId: import("zod").ZodString;
    text: import("zod").ZodString;
}, import("zod/v4/core").$strip>, import("zod").ZodObject<{
    _type: import("zod").ZodLiteral<"move">;
    intent: import("zod").ZodString;
    shapeId: import("zod").ZodString;
    x: import("zod").ZodNumber;
    y: import("zod").ZodNumber;
}, import("zod/v4/core").$strip>, import("zod").ZodObject<{
    _type: import("zod").ZodLiteral<"place">;
    align: import("zod").ZodEnum<{
        start: "start";
        end: "end";
        center: "center";
    }>;
    alignOffset: import("zod").ZodNumber;
    intent: import("zod").ZodString;
    referenceShapeId: import("zod").ZodString;
    side: import("zod").ZodEnum<{
        top: "top";
        bottom: "bottom";
        left: "left";
        right: "right";
    }>;
    sideOffset: import("zod").ZodNumber;
    shapeId: import("zod").ZodString;
}, import("zod/v4/core").$strip>, import("zod").ZodObject<{
    _type: import("zod").ZodLiteral<"bring-to-front">;
    intent: import("zod").ZodString;
    shapeIds: import("zod").ZodArray<import("zod").ZodString>;
}, import("zod/v4/core").$strip>, import("zod").ZodObject<{
    _type: import("zod").ZodLiteral<"send-to-back">;
    intent: import("zod").ZodString;
    shapeIds: import("zod").ZodArray<import("zod").ZodString>;
}, import("zod/v4/core").$strip>, import("zod").ZodObject<{
    _type: import("zod").ZodLiteral<"rotate">;
    centerY: import("zod").ZodNumber;
    degrees: import("zod").ZodNumber;
    intent: import("zod").ZodString;
    originX: import("zod").ZodNumber;
    originY: import("zod").ZodNumber;
    shapeIds: import("zod").ZodArray<import("zod").ZodString>;
}, import("zod/v4/core").$strip>, import("zod").ZodObject<{
    _type: import("zod").ZodLiteral<"resize">;
    intent: import("zod").ZodString;
    originX: import("zod").ZodNumber;
    originY: import("zod").ZodNumber;
    scaleX: import("zod").ZodNumber;
    scaleY: import("zod").ZodNumber;
    shapeIds: import("zod").ZodArray<import("zod").ZodString>;
}, import("zod/v4/core").$strip>, import("zod").ZodObject<{
    _type: import("zod").ZodLiteral<"align">;
    alignment: import("zod").ZodEnum<{
        top: "top";
        bottom: "bottom";
        left: "left";
        right: "right";
        "center-horizontal": "center-horizontal";
        "center-vertical": "center-vertical";
    }>;
    gap: import("zod").ZodNumber;
    intent: import("zod").ZodString;
    shapeIds: import("zod").ZodArray<import("zod").ZodString>;
}, import("zod/v4/core").$strip>, import("zod").ZodObject<{
    _type: import("zod").ZodLiteral<"distribute">;
    direction: import("zod").ZodEnum<{
        horizontal: "horizontal";
        vertical: "vertical";
    }>;
    intent: import("zod").ZodString;
    shapeIds: import("zod").ZodArray<import("zod").ZodString>;
}, import("zod/v4/core").$strip>, import("zod").ZodObject<{
    _type: import("zod").ZodLiteral<"stack">;
    direction: import("zod").ZodEnum<{
        horizontal: "horizontal";
        vertical: "vertical";
    }>;
    gap: import("zod").ZodNumber;
    intent: import("zod").ZodString;
    shapeIds: import("zod").ZodArray<import("zod").ZodString>;
}, import("zod/v4/core").$strip>, import("zod").ZodObject<{
    _type: import("zod").ZodLiteral<"pen">;
    color: import("zod").ZodEnum<{
        red: "red";
        "light-red": "light-red";
        green: "green";
        "light-green": "light-green";
        blue: "blue";
        "light-blue": "light-blue";
        orange: "orange";
        yellow: "yellow";
        black: "black";
        violet: "violet";
        "light-violet": "light-violet";
        grey: "grey";
        white: "white";
    }>;
    closed: import("zod").ZodBoolean;
    fill: import("zod").ZodEnum<{
        none: "none";
        tint: "tint";
        background: "background";
        solid: "solid";
        pattern: "pattern";
    }>;
    intent: import("zod").ZodString;
    points: import("zod").ZodArray<import("zod").ZodObject<{
        x: import("zod").ZodNumber;
        y: import("zod").ZodNumber;
    }, import("zod/v4/core").$strip>>;
    style: import("zod").ZodEnum<{
        smooth: "smooth";
        straight: "straight";
    }>;
}, import("zod/v4/core").$strip>, import("zod").ZodObject<{
    _type: import("zod").ZodLiteral<"imbue-personality">;
    imbuedMessage: import("zod").ZodString;
}, import("zod/v4/core").$strip>, import("zod").ZodObject<{
    _type: import("zod").ZodLiteral<"enter-orchestration-mode">;
}, import("zod/v4/core").$strip>, import("zod").ZodObject<{
    _type: import("zod").ZodLiteral<"start-project">;
    projectName: import("zod").ZodString;
    projectDescription: import("zod").ZodString;
    projectColor: import("zod").ZodEnum<{
        red: "red";
        "light-red": "light-red";
        green: "green";
        "light-green": "light-green";
        blue: "blue";
        "light-blue": "light-blue";
        orange: "orange";
        yellow: "yellow";
        black: "black";
        violet: "violet";
        "light-violet": "light-violet";
        grey: "grey";
        white: "white";
    }>;
    projectMemberIds: import("zod").ZodArray<import("zod").ZodString>;
}, import("zod/v4/core").$strip>, import("zod").ZodObject<{
    _type: import("zod").ZodLiteral<"end-current-project">;
}, import("zod/v4/core").$strip>, import("zod").ZodObject<{
    _type: import("zod").ZodLiteral<"assign-todo-item">;
    otherFairyId: import("zod").ZodString;
    todoItemIds: import("zod").ZodArray<import("zod").ZodNumber>;
}, import("zod/v4/core").$strip>];
/**
 * Prompt part schemas determine what information will be sent to the model.
 */
export declare const PROMPT_PART_SCHEMAS: readonly [import("zod").ZodObject<{
    type: import("zod").ZodLiteral<"blurryShapes">;
    shapes: import("zod").ZodArray<import("zod").ZodObject<{
        shapeId: import("zod").ZodString;
        text: import("zod").ZodOptional<import("zod").ZodString>;
        type: import("zod").ZodUnion<import("zod").ZodLiteral<"rectangle" | "ellipse" | "triangle" | "diamond" | "hexagon" | "pill" | "cloud" | "x-box" | "check-box" | "heart" | "pentagon" | "octagon" | "star" | "parallelogram-right" | "parallelogram-left" | "trapezoid" | "fat-arrow-right" | "fat-arrow-left" | "fat-arrow-up" | "fat-arrow-down" | "note" | "text" | "line" | "arrow" | "draw" | "unknown">[]>;
        x: import("zod").ZodNumber;
        y: import("zod").ZodNumber;
        w: import("zod").ZodNumber;
        h: import("zod").ZodNumber;
    }, import("zod/v4/core").$strip>>;
}, import("zod/v4/core").$strip>, import("zod").ZodObject<{
    type: import("zod").ZodLiteral<"chatHistory">;
    items: import("zod").ZodNullable<import("zod").ZodArray<import("zod").ZodAny>>;
}, import("zod/v4/core").$strip>, import("zod").ZodObject<{
    type: import("zod").ZodLiteral<"contextItems">;
    items: import("zod").ZodArray<import("zod").ZodAny>;
    requestType: import("zod").ZodEnum<{
        todo: "todo";
        user: "user";
        schedule: "schedule";
        "augment-user-prompt": "augment-user-prompt";
    }>;
}, import("zod/v4/core").$strip>, import("zod").ZodObject<{
    type: import("zod").ZodLiteral<"currentProject">;
    project: import("zod").ZodNullable<import("zod").ZodObject<{
        id: import("zod").ZodString;
        orchestratorId: import("zod").ZodString;
        name: import("zod").ZodString;
        description: import("zod").ZodString;
        color: import("zod").ZodEnum<{
            red: "red";
            "light-red": "light-red";
            green: "green";
            "light-green": "light-green";
            blue: "blue";
            "light-blue": "light-blue";
            orange: "orange";
            yellow: "yellow";
            black: "black";
            violet: "violet";
            "light-violet": "light-violet";
            grey: "grey";
            white: "white";
        }>;
        memberIds: import("zod").ZodArray<import("zod").ZodString>;
    }, import("zod/v4/core").$strip>>;
}, import("zod/v4/core").$strip>, import("zod").ZodObject<{
    type: import("zod").ZodLiteral<"data">;
    data: import("zod").ZodArray<import("zod").ZodType<import("tldraw").JsonValue, unknown, import("zod/v4/core").$ZodTypeInternals<import("tldraw").JsonValue, unknown>>>;
}, import("zod/v4/core").$strip>, import("zod").ZodObject<{
    type: import("zod").ZodLiteral<"messages">;
    messages: import("zod").ZodArray<import("zod").ZodString>;
    requestType: import("zod").ZodEnum<{
        todo: "todo";
        user: "user";
        schedule: "schedule";
    }>;
}, import("zod/v4/core").$strip>, import("zod").ZodObject<{
    type: import("zod").ZodLiteral<"peripheralShapes">;
    clusters: import("zod").ZodNullable<import("zod").ZodArray<import("zod").ZodObject<{
        bounds: import("zod").ZodObject<{
            x: import("zod").ZodNumber;
            y: import("zod").ZodNumber;
            w: import("zod").ZodNumber;
            h: import("zod").ZodNumber;
        }, import("zod/v4/core").$strip>;
        numberOfShapes: import("zod").ZodNumber;
    }, import("zod/v4/core").$strip>>>;
}, import("zod/v4/core").$strip>, import("zod").ZodObject<{
    type: import("zod").ZodLiteral<"screenshot">;
    screenshot: import("zod").ZodNullable<import("zod").ZodString>;
}, import("zod/v4/core").$strip>, import("zod").ZodObject<{
    type: import("zod").ZodLiteral<"selectedShapes">;
    shapes: import("zod").ZodNullable<import("zod").ZodArray<import("zod").ZodUnion<readonly [import("zod").ZodObject<{
        _type: import("zod").ZodLiteral<"draw">;
        color: import("zod").ZodEnum<{
            red: "red";
            "light-red": "light-red";
            green: "green";
            "light-green": "light-green";
            blue: "blue";
            "light-blue": "light-blue";
            orange: "orange";
            yellow: "yellow";
            black: "black";
            violet: "violet";
            "light-violet": "light-violet";
            grey: "grey";
            white: "white";
        }>;
        fill: import("zod").ZodOptional<import("zod").ZodEnum<{
            none: "none";
            tint: "tint";
            background: "background";
            solid: "solid";
            pattern: "pattern";
        }>>;
        note: import("zod").ZodString;
        shapeId: import("zod").ZodString;
    }, import("zod/v4/core").$strip>, import("zod").ZodObject<{
        _type: import("zod").ZodEnum<{
            rectangle: "rectangle";
            ellipse: "ellipse";
            triangle: "triangle";
            diamond: "diamond";
            hexagon: "hexagon";
            pill: "pill";
            cloud: "cloud";
            "x-box": "x-box";
            "check-box": "check-box";
            heart: "heart";
            pentagon: "pentagon";
            octagon: "octagon";
            star: "star";
            "parallelogram-right": "parallelogram-right";
            "parallelogram-left": "parallelogram-left";
            trapezoid: "trapezoid";
            "fat-arrow-right": "fat-arrow-right";
            "fat-arrow-left": "fat-arrow-left";
            "fat-arrow-up": "fat-arrow-up";
            "fat-arrow-down": "fat-arrow-down";
        }>;
        color: import("zod").ZodEnum<{
            red: "red";
            "light-red": "light-red";
            green: "green";
            "light-green": "light-green";
            blue: "blue";
            "light-blue": "light-blue";
            orange: "orange";
            yellow: "yellow";
            black: "black";
            violet: "violet";
            "light-violet": "light-violet";
            grey: "grey";
            white: "white";
        }>;
        fill: import("zod").ZodEnum<{
            none: "none";
            tint: "tint";
            background: "background";
            solid: "solid";
            pattern: "pattern";
        }>;
        h: import("zod").ZodNumber;
        note: import("zod").ZodString;
        shapeId: import("zod").ZodString;
        text: import("zod").ZodOptional<import("zod").ZodString>;
        textAlign: import("zod").ZodOptional<import("zod").ZodEnum<{
            start: "start";
            middle: "middle";
            end: "end";
        }>>;
        w: import("zod").ZodNumber;
        x: import("zod").ZodNumber;
        y: import("zod").ZodNumber;
    }, import("zod/v4/core").$strip>, import("zod").ZodObject<{
        _type: import("zod").ZodLiteral<"line">;
        color: import("zod").ZodEnum<{
            red: "red";
            "light-red": "light-red";
            green: "green";
            "light-green": "light-green";
            blue: "blue";
            "light-blue": "light-blue";
            orange: "orange";
            yellow: "yellow";
            black: "black";
            violet: "violet";
            "light-violet": "light-violet";
            grey: "grey";
            white: "white";
        }>;
        note: import("zod").ZodString;
        shapeId: import("zod").ZodString;
        x1: import("zod").ZodNumber;
        x2: import("zod").ZodNumber;
        y1: import("zod").ZodNumber;
        y2: import("zod").ZodNumber;
    }, import("zod/v4/core").$strip>, import("zod").ZodObject<{
        _type: import("zod").ZodLiteral<"text">;
        anchor: import("zod").ZodEnum<{
            "bottom-center": "bottom-center";
            "bottom-left": "bottom-left";
            "bottom-right": "bottom-right";
            "center-left": "center-left";
            "center-right": "center-right";
            center: "center";
            "top-center": "top-center";
            "top-left": "top-left";
            "top-right": "top-right";
        }>;
        color: import("zod").ZodEnum<{
            red: "red";
            "light-red": "light-red";
            green: "green";
            "light-green": "light-green";
            blue: "blue";
            "light-blue": "light-blue";
            orange: "orange";
            yellow: "yellow";
            black: "black";
            violet: "violet";
            "light-violet": "light-violet";
            grey: "grey";
            white: "white";
        }>;
        fontSize: import("zod").ZodOptional<import("zod").ZodNumber>;
        note: import("zod").ZodString;
        shapeId: import("zod").ZodString;
        text: import("zod").ZodString;
        width: import("zod").ZodOptional<import("zod").ZodNumber>;
        wrap: import("zod").ZodOptional<import("zod").ZodBoolean>;
        x: import("zod").ZodNumber;
        y: import("zod").ZodNumber;
    }, import("zod/v4/core").$strip>, import("zod").ZodObject<{
        _type: import("zod").ZodLiteral<"arrow">;
        color: import("zod").ZodEnum<{
            red: "red";
            "light-red": "light-red";
            green: "green";
            "light-green": "light-green";
            blue: "blue";
            "light-blue": "light-blue";
            orange: "orange";
            yellow: "yellow";
            black: "black";
            violet: "violet";
            "light-violet": "light-violet";
            grey: "grey";
            white: "white";
        }>;
        fromId: import("zod").ZodNullable<import("zod").ZodString>;
        note: import("zod").ZodString;
        shapeId: import("zod").ZodString;
        text: import("zod").ZodOptional<import("zod").ZodString>;
        toId: import("zod").ZodNullable<import("zod").ZodString>;
        x1: import("zod").ZodNumber;
        x2: import("zod").ZodNumber;
        y1: import("zod").ZodNumber;
        y2: import("zod").ZodNumber;
        bend: import("zod").ZodOptional<import("zod").ZodNumber>;
    }, import("zod/v4/core").$strip>, import("zod").ZodObject<{
        _type: import("zod").ZodLiteral<"note">;
        color: import("zod").ZodEnum<{
            red: "red";
            "light-red": "light-red";
            green: "green";
            "light-green": "light-green";
            blue: "blue";
            "light-blue": "light-blue";
            orange: "orange";
            yellow: "yellow";
            black: "black";
            violet: "violet";
            "light-violet": "light-violet";
            grey: "grey";
            white: "white";
        }>;
        note: import("zod").ZodString;
        shapeId: import("zod").ZodString;
        text: import("zod").ZodOptional<import("zod").ZodString>;
        x: import("zod").ZodNumber;
        y: import("zod").ZodNumber;
    }, import("zod/v4/core").$strip>, import("zod").ZodObject<{
        _type: import("zod").ZodLiteral<"unknown">;
        note: import("zod").ZodString;
        shapeId: import("zod").ZodString;
        subType: import("zod").ZodString;
        x: import("zod").ZodNumber;
        y: import("zod").ZodNumber;
    }, import("zod/v4/core").$strip>]>>>;
}, import("zod/v4/core").$strip>, import("zod").ZodObject<{
    type: import("zod").ZodLiteral<"time">;
    time: import("zod").ZodString;
}, import("zod/v4/core").$strip>, import("zod").ZodObject<{
    type: import("zod").ZodLiteral<"sharedTodoList">;
    items: import("zod").ZodArray<import("zod").ZodObject<{
        id: import("zod").ZodNumber;
        text: import("zod").ZodString;
        status: import("zod").ZodEnum<{
            todo: "todo";
            "in-progress": "in-progress";
            done: "done";
        }>;
        claimedById: import("zod").ZodOptional<import("zod").ZodString>;
        x: import("zod").ZodOptional<import("zod").ZodNumber>;
        y: import("zod").ZodOptional<import("zod").ZodNumber>;
        projectId: import("zod").ZodOptional<import("zod").ZodString>;
    }, import("zod/v4/core").$strip>>;
}, import("zod/v4/core").$strip>, import("zod").ZodObject<{
    type: import("zod").ZodLiteral<"userActionHistory">;
    added: import("zod").ZodArray<import("zod").ZodObject<{
        shapeId: import("zod").ZodString;
        type: import("zod").ZodUnion<import("zod").ZodLiteral<"rectangle" | "ellipse" | "triangle" | "diamond" | "hexagon" | "pill" | "cloud" | "x-box" | "check-box" | "heart" | "pentagon" | "octagon" | "star" | "parallelogram-right" | "parallelogram-left" | "trapezoid" | "fat-arrow-right" | "fat-arrow-left" | "fat-arrow-up" | "fat-arrow-down" | "note" | "text" | "line" | "arrow" | "draw" | "unknown">[]>;
    }, import("zod/v4/core").$strip>>;
    removed: import("zod").ZodArray<import("zod").ZodObject<{
        shapeId: import("zod").ZodString;
        type: import("zod").ZodUnion<import("zod").ZodLiteral<"rectangle" | "ellipse" | "triangle" | "diamond" | "hexagon" | "pill" | "cloud" | "x-box" | "check-box" | "heart" | "pentagon" | "octagon" | "star" | "parallelogram-right" | "parallelogram-left" | "trapezoid" | "fat-arrow-right" | "fat-arrow-left" | "fat-arrow-up" | "fat-arrow-down" | "note" | "text" | "line" | "arrow" | "draw" | "unknown">[]>;
    }, import("zod/v4/core").$strip>>;
    updated: import("zod").ZodArray<import("zod").ZodObject<{
        shapeId: import("zod").ZodString;
        type: import("zod").ZodUnion<import("zod").ZodLiteral<"rectangle" | "ellipse" | "triangle" | "diamond" | "hexagon" | "pill" | "cloud" | "x-box" | "check-box" | "heart" | "pentagon" | "octagon" | "star" | "parallelogram-right" | "parallelogram-left" | "trapezoid" | "fat-arrow-right" | "fat-arrow-left" | "fat-arrow-up" | "fat-arrow-down" | "note" | "text" | "line" | "arrow" | "draw" | "unknown">[]>;
        before: import("zod").ZodUnion<(import("zod").ZodObject<{
            _type: import("zod").ZodOptional<import("zod").ZodEnum<{
                rectangle: "rectangle";
                ellipse: "ellipse";
                triangle: "triangle";
                diamond: "diamond";
                hexagon: "hexagon";
                pill: "pill";
                cloud: "cloud";
                "x-box": "x-box";
                "check-box": "check-box";
                heart: "heart";
                pentagon: "pentagon";
                octagon: "octagon";
                star: "star";
                "parallelogram-right": "parallelogram-right";
                "parallelogram-left": "parallelogram-left";
                trapezoid: "trapezoid";
                "fat-arrow-right": "fat-arrow-right";
                "fat-arrow-left": "fat-arrow-left";
                "fat-arrow-up": "fat-arrow-up";
                "fat-arrow-down": "fat-arrow-down";
            }>>;
            color: import("zod").ZodOptional<import("zod").ZodEnum<{
                red: "red";
                "light-red": "light-red";
                green: "green";
                "light-green": "light-green";
                blue: "blue";
                "light-blue": "light-blue";
                orange: "orange";
                yellow: "yellow";
                black: "black";
                violet: "violet";
                "light-violet": "light-violet";
                grey: "grey";
                white: "white";
            }>>;
            fill: import("zod").ZodOptional<import("zod").ZodEnum<{
                none: "none";
                tint: "tint";
                background: "background";
                solid: "solid";
                pattern: "pattern";
            }>>;
            h: import("zod").ZodOptional<import("zod").ZodNumber>;
            note: import("zod").ZodOptional<import("zod").ZodString>;
            shapeId: import("zod").ZodOptional<import("zod").ZodString>;
            text: import("zod").ZodOptional<import("zod").ZodOptional<import("zod").ZodString>>;
            textAlign: import("zod").ZodOptional<import("zod").ZodOptional<import("zod").ZodEnum<{
                start: "start";
                middle: "middle";
                end: "end";
            }>>>;
            w: import("zod").ZodOptional<import("zod").ZodNumber>;
            x: import("zod").ZodOptional<import("zod").ZodNumber>;
            y: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strip> | import("zod").ZodObject<{
            _type: import("zod").ZodOptional<import("zod").ZodLiteral<"line">>;
            color: import("zod").ZodOptional<import("zod").ZodEnum<{
                red: "red";
                "light-red": "light-red";
                green: "green";
                "light-green": "light-green";
                blue: "blue";
                "light-blue": "light-blue";
                orange: "orange";
                yellow: "yellow";
                black: "black";
                violet: "violet";
                "light-violet": "light-violet";
                grey: "grey";
                white: "white";
            }>>;
            note: import("zod").ZodOptional<import("zod").ZodString>;
            shapeId: import("zod").ZodOptional<import("zod").ZodString>;
            x1: import("zod").ZodOptional<import("zod").ZodNumber>;
            x2: import("zod").ZodOptional<import("zod").ZodNumber>;
            y1: import("zod").ZodOptional<import("zod").ZodNumber>;
            y2: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strip> | import("zod").ZodObject<{
            _type: import("zod").ZodOptional<import("zod").ZodLiteral<"note">>;
            color: import("zod").ZodOptional<import("zod").ZodEnum<{
                red: "red";
                "light-red": "light-red";
                green: "green";
                "light-green": "light-green";
                blue: "blue";
                "light-blue": "light-blue";
                orange: "orange";
                yellow: "yellow";
                black: "black";
                violet: "violet";
                "light-violet": "light-violet";
                grey: "grey";
                white: "white";
            }>>;
            note: import("zod").ZodOptional<import("zod").ZodString>;
            shapeId: import("zod").ZodOptional<import("zod").ZodString>;
            text: import("zod").ZodOptional<import("zod").ZodOptional<import("zod").ZodString>>;
            x: import("zod").ZodOptional<import("zod").ZodNumber>;
            y: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strip> | import("zod").ZodObject<{
            _type: import("zod").ZodOptional<import("zod").ZodLiteral<"text">>;
            anchor: import("zod").ZodOptional<import("zod").ZodEnum<{
                "bottom-center": "bottom-center";
                "bottom-left": "bottom-left";
                "bottom-right": "bottom-right";
                "center-left": "center-left";
                "center-right": "center-right";
                center: "center";
                "top-center": "top-center";
                "top-left": "top-left";
                "top-right": "top-right";
            }>>;
            color: import("zod").ZodOptional<import("zod").ZodEnum<{
                red: "red";
                "light-red": "light-red";
                green: "green";
                "light-green": "light-green";
                blue: "blue";
                "light-blue": "light-blue";
                orange: "orange";
                yellow: "yellow";
                black: "black";
                violet: "violet";
                "light-violet": "light-violet";
                grey: "grey";
                white: "white";
            }>>;
            fontSize: import("zod").ZodOptional<import("zod").ZodOptional<import("zod").ZodNumber>>;
            note: import("zod").ZodOptional<import("zod").ZodString>;
            shapeId: import("zod").ZodOptional<import("zod").ZodString>;
            text: import("zod").ZodOptional<import("zod").ZodString>;
            width: import("zod").ZodOptional<import("zod").ZodOptional<import("zod").ZodNumber>>;
            wrap: import("zod").ZodOptional<import("zod").ZodOptional<import("zod").ZodBoolean>>;
            x: import("zod").ZodOptional<import("zod").ZodNumber>;
            y: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strip> | import("zod").ZodObject<{
            _type: import("zod").ZodOptional<import("zod").ZodLiteral<"arrow">>;
            color: import("zod").ZodOptional<import("zod").ZodEnum<{
                red: "red";
                "light-red": "light-red";
                green: "green";
                "light-green": "light-green";
                blue: "blue";
                "light-blue": "light-blue";
                orange: "orange";
                yellow: "yellow";
                black: "black";
                violet: "violet";
                "light-violet": "light-violet";
                grey: "grey";
                white: "white";
            }>>;
            fromId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
            note: import("zod").ZodOptional<import("zod").ZodString>;
            shapeId: import("zod").ZodOptional<import("zod").ZodString>;
            text: import("zod").ZodOptional<import("zod").ZodOptional<import("zod").ZodString>>;
            toId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
            x1: import("zod").ZodOptional<import("zod").ZodNumber>;
            x2: import("zod").ZodOptional<import("zod").ZodNumber>;
            y1: import("zod").ZodOptional<import("zod").ZodNumber>;
            y2: import("zod").ZodOptional<import("zod").ZodNumber>;
            bend: import("zod").ZodOptional<import("zod").ZodOptional<import("zod").ZodNumber>>;
        }, import("zod/v4/core").$strip> | import("zod").ZodObject<{
            _type: import("zod").ZodOptional<import("zod").ZodLiteral<"draw">>;
            color: import("zod").ZodOptional<import("zod").ZodEnum<{
                red: "red";
                "light-red": "light-red";
                green: "green";
                "light-green": "light-green";
                blue: "blue";
                "light-blue": "light-blue";
                orange: "orange";
                yellow: "yellow";
                black: "black";
                violet: "violet";
                "light-violet": "light-violet";
                grey: "grey";
                white: "white";
            }>>;
            fill: import("zod").ZodOptional<import("zod").ZodOptional<import("zod").ZodEnum<{
                none: "none";
                tint: "tint";
                background: "background";
                solid: "solid";
                pattern: "pattern";
            }>>>;
            note: import("zod").ZodOptional<import("zod").ZodString>;
            shapeId: import("zod").ZodOptional<import("zod").ZodString>;
        }, import("zod/v4/core").$strip> | import("zod").ZodObject<{
            _type: import("zod").ZodOptional<import("zod").ZodLiteral<"unknown">>;
            note: import("zod").ZodOptional<import("zod").ZodString>;
            shapeId: import("zod").ZodOptional<import("zod").ZodString>;
            subType: import("zod").ZodOptional<import("zod").ZodString>;
            x: import("zod").ZodOptional<import("zod").ZodNumber>;
            y: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strip>)[]>;
        after: import("zod").ZodUnion<(import("zod").ZodObject<{
            _type: import("zod").ZodOptional<import("zod").ZodEnum<{
                rectangle: "rectangle";
                ellipse: "ellipse";
                triangle: "triangle";
                diamond: "diamond";
                hexagon: "hexagon";
                pill: "pill";
                cloud: "cloud";
                "x-box": "x-box";
                "check-box": "check-box";
                heart: "heart";
                pentagon: "pentagon";
                octagon: "octagon";
                star: "star";
                "parallelogram-right": "parallelogram-right";
                "parallelogram-left": "parallelogram-left";
                trapezoid: "trapezoid";
                "fat-arrow-right": "fat-arrow-right";
                "fat-arrow-left": "fat-arrow-left";
                "fat-arrow-up": "fat-arrow-up";
                "fat-arrow-down": "fat-arrow-down";
            }>>;
            color: import("zod").ZodOptional<import("zod").ZodEnum<{
                red: "red";
                "light-red": "light-red";
                green: "green";
                "light-green": "light-green";
                blue: "blue";
                "light-blue": "light-blue";
                orange: "orange";
                yellow: "yellow";
                black: "black";
                violet: "violet";
                "light-violet": "light-violet";
                grey: "grey";
                white: "white";
            }>>;
            fill: import("zod").ZodOptional<import("zod").ZodEnum<{
                none: "none";
                tint: "tint";
                background: "background";
                solid: "solid";
                pattern: "pattern";
            }>>;
            h: import("zod").ZodOptional<import("zod").ZodNumber>;
            note: import("zod").ZodOptional<import("zod").ZodString>;
            shapeId: import("zod").ZodOptional<import("zod").ZodString>;
            text: import("zod").ZodOptional<import("zod").ZodOptional<import("zod").ZodString>>;
            textAlign: import("zod").ZodOptional<import("zod").ZodOptional<import("zod").ZodEnum<{
                start: "start";
                middle: "middle";
                end: "end";
            }>>>;
            w: import("zod").ZodOptional<import("zod").ZodNumber>;
            x: import("zod").ZodOptional<import("zod").ZodNumber>;
            y: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strip> | import("zod").ZodObject<{
            _type: import("zod").ZodOptional<import("zod").ZodLiteral<"line">>;
            color: import("zod").ZodOptional<import("zod").ZodEnum<{
                red: "red";
                "light-red": "light-red";
                green: "green";
                "light-green": "light-green";
                blue: "blue";
                "light-blue": "light-blue";
                orange: "orange";
                yellow: "yellow";
                black: "black";
                violet: "violet";
                "light-violet": "light-violet";
                grey: "grey";
                white: "white";
            }>>;
            note: import("zod").ZodOptional<import("zod").ZodString>;
            shapeId: import("zod").ZodOptional<import("zod").ZodString>;
            x1: import("zod").ZodOptional<import("zod").ZodNumber>;
            x2: import("zod").ZodOptional<import("zod").ZodNumber>;
            y1: import("zod").ZodOptional<import("zod").ZodNumber>;
            y2: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strip> | import("zod").ZodObject<{
            _type: import("zod").ZodOptional<import("zod").ZodLiteral<"note">>;
            color: import("zod").ZodOptional<import("zod").ZodEnum<{
                red: "red";
                "light-red": "light-red";
                green: "green";
                "light-green": "light-green";
                blue: "blue";
                "light-blue": "light-blue";
                orange: "orange";
                yellow: "yellow";
                black: "black";
                violet: "violet";
                "light-violet": "light-violet";
                grey: "grey";
                white: "white";
            }>>;
            note: import("zod").ZodOptional<import("zod").ZodString>;
            shapeId: import("zod").ZodOptional<import("zod").ZodString>;
            text: import("zod").ZodOptional<import("zod").ZodOptional<import("zod").ZodString>>;
            x: import("zod").ZodOptional<import("zod").ZodNumber>;
            y: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strip> | import("zod").ZodObject<{
            _type: import("zod").ZodOptional<import("zod").ZodLiteral<"text">>;
            anchor: import("zod").ZodOptional<import("zod").ZodEnum<{
                "bottom-center": "bottom-center";
                "bottom-left": "bottom-left";
                "bottom-right": "bottom-right";
                "center-left": "center-left";
                "center-right": "center-right";
                center: "center";
                "top-center": "top-center";
                "top-left": "top-left";
                "top-right": "top-right";
            }>>;
            color: import("zod").ZodOptional<import("zod").ZodEnum<{
                red: "red";
                "light-red": "light-red";
                green: "green";
                "light-green": "light-green";
                blue: "blue";
                "light-blue": "light-blue";
                orange: "orange";
                yellow: "yellow";
                black: "black";
                violet: "violet";
                "light-violet": "light-violet";
                grey: "grey";
                white: "white";
            }>>;
            fontSize: import("zod").ZodOptional<import("zod").ZodOptional<import("zod").ZodNumber>>;
            note: import("zod").ZodOptional<import("zod").ZodString>;
            shapeId: import("zod").ZodOptional<import("zod").ZodString>;
            text: import("zod").ZodOptional<import("zod").ZodString>;
            width: import("zod").ZodOptional<import("zod").ZodOptional<import("zod").ZodNumber>>;
            wrap: import("zod").ZodOptional<import("zod").ZodOptional<import("zod").ZodBoolean>>;
            x: import("zod").ZodOptional<import("zod").ZodNumber>;
            y: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strip> | import("zod").ZodObject<{
            _type: import("zod").ZodOptional<import("zod").ZodLiteral<"arrow">>;
            color: import("zod").ZodOptional<import("zod").ZodEnum<{
                red: "red";
                "light-red": "light-red";
                green: "green";
                "light-green": "light-green";
                blue: "blue";
                "light-blue": "light-blue";
                orange: "orange";
                yellow: "yellow";
                black: "black";
                violet: "violet";
                "light-violet": "light-violet";
                grey: "grey";
                white: "white";
            }>>;
            fromId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
            note: import("zod").ZodOptional<import("zod").ZodString>;
            shapeId: import("zod").ZodOptional<import("zod").ZodString>;
            text: import("zod").ZodOptional<import("zod").ZodOptional<import("zod").ZodString>>;
            toId: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
            x1: import("zod").ZodOptional<import("zod").ZodNumber>;
            x2: import("zod").ZodOptional<import("zod").ZodNumber>;
            y1: import("zod").ZodOptional<import("zod").ZodNumber>;
            y2: import("zod").ZodOptional<import("zod").ZodNumber>;
            bend: import("zod").ZodOptional<import("zod").ZodOptional<import("zod").ZodNumber>>;
        }, import("zod/v4/core").$strip> | import("zod").ZodObject<{
            _type: import("zod").ZodOptional<import("zod").ZodLiteral<"draw">>;
            color: import("zod").ZodOptional<import("zod").ZodEnum<{
                red: "red";
                "light-red": "light-red";
                green: "green";
                "light-green": "light-green";
                blue: "blue";
                "light-blue": "light-blue";
                orange: "orange";
                yellow: "yellow";
                black: "black";
                violet: "violet";
                "light-violet": "light-violet";
                grey: "grey";
                white: "white";
            }>>;
            fill: import("zod").ZodOptional<import("zod").ZodOptional<import("zod").ZodEnum<{
                none: "none";
                tint: "tint";
                background: "background";
                solid: "solid";
                pattern: "pattern";
            }>>>;
            note: import("zod").ZodOptional<import("zod").ZodString>;
            shapeId: import("zod").ZodOptional<import("zod").ZodString>;
        }, import("zod/v4/core").$strip> | import("zod").ZodObject<{
            _type: import("zod").ZodOptional<import("zod").ZodLiteral<"unknown">>;
            note: import("zod").ZodOptional<import("zod").ZodString>;
            shapeId: import("zod").ZodOptional<import("zod").ZodString>;
            subType: import("zod").ZodOptional<import("zod").ZodString>;
            x: import("zod").ZodOptional<import("zod").ZodNumber>;
            y: import("zod").ZodOptional<import("zod").ZodNumber>;
        }, import("zod/v4/core").$strip>)[]>;
    }, import("zod/v4/core").$strip>>;
}, import("zod/v4/core").$strip>, import("zod").ZodObject<{
    type: import("zod").ZodLiteral<"viewportBounds">;
    userBounds: import("zod").ZodNullable<import("zod").ZodObject<{
        x: import("zod").ZodNumber;
        y: import("zod").ZodNumber;
        w: import("zod").ZodNumber;
        h: import("zod").ZodNumber;
    }, import("zod/v4/core").$strip>>;
    agentBounds: import("zod").ZodNullable<import("zod").ZodObject<{
        x: import("zod").ZodNumber;
        y: import("zod").ZodNumber;
        w: import("zod").ZodNumber;
        h: import("zod").ZodNumber;
    }, import("zod/v4/core").$strip>>;
}, import("zod/v4/core").$strip>, import("zod").ZodObject<{
    type: import("zod").ZodLiteral<"otherFairies">;
    otherFairies: import("zod").ZodArray<import("zod").ZodObject<{
        id: import("zod").ZodString;
        name: import("zod").ZodString;
        position: import("zod").ZodObject<{
            x: import("zod").ZodNumber;
            y: import("zod").ZodNumber;
        }, import("zod/v4/core").$strip>;
        isGenerating: import("zod").ZodBoolean;
        bounds: import("zod").ZodNullable<import("zod").ZodObject<{
            x: import("zod").ZodNumber;
            y: import("zod").ZodNumber;
            w: import("zod").ZodNumber;
            h: import("zod").ZodNumber;
        }, import("zod/v4/core").$strip>>;
        personality: import("zod").ZodString;
        currentProjectId: import("zod").ZodNullable<import("zod").ZodString>;
    }, import("zod/v4/core").$strip>>;
    thisFairy: import("zod").ZodObject<{
        id: import("zod").ZodString;
        name: import("zod").ZodString;
        position: import("zod").ZodObject<{
            x: import("zod").ZodNumber;
            y: import("zod").ZodNumber;
        }, import("zod/v4/core").$strip>;
        isGenerating: import("zod").ZodBoolean;
        bounds: import("zod").ZodNullable<import("zod").ZodObject<{
            x: import("zod").ZodNumber;
            y: import("zod").ZodNumber;
            w: import("zod").ZodNumber;
            h: import("zod").ZodNumber;
        }, import("zod/v4/core").$strip>>;
        personality: import("zod").ZodString;
        currentProjectId: import("zod").ZodNullable<import("zod").ZodString>;
    }, import("zod/v4/core").$strip>;
}, import("zod/v4/core").$strip>, import("zod").ZodObject<{
    type: import("zod").ZodLiteral<"wand">;
    wand: import("zod").ZodString;
}, import("zod/v4/core").$strip>, import("zod").ZodObject<{
    type: import("zod").ZodLiteral<"personality">;
    personality: import("zod").ZodString;
}, import("zod/v4/core").$strip>];
export declare const AGENT_ACTION_TYPES: ("message" | "align" | "assign-todo-item" | "bring-to-front" | "create" | "delete" | "distribute" | "end-current-project" | "enter-orchestration-mode" | "fly-to-bounds" | "imbue-personality" | "label" | "move" | "pen" | "place" | "resize" | "review" | "rotate" | "send-to-back" | "update-todo-list" | "stack" | "start-project" | "think" | "update")[];
export declare const PROMPT_PART_TYPES: ("personality" | "blurryShapes" | "chatHistory" | "time" | "contextItems" | "currentProject" | "data" | "messages" | "peripheralShapes" | "screenshot" | "selectedShapes" | "sharedTodoList" | "userActionHistory" | "viewportBounds" | "otherFairies" | "wand")[];
//# sourceMappingURL=FairySchema.d.ts.map