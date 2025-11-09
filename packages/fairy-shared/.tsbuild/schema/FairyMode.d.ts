export type FairyMode = (typeof FAIRY_MODE_DEFINITIONS)[number];
export declare const FAIRY_MODE_DEFINITIONS: [{
    readonly id: "default";
    readonly availableWands: ("default" | "personality" | "pen" | "god" | "destroy" | "mouth" | "diagram" | "blindfold")[];
    readonly defaultWand: "default";
}, {
    readonly id: "orchestrator";
    readonly availableWands: ["orchestrator"];
    readonly defaultWand: "orchestrator";
}, {
    readonly id: "drone";
    readonly availableWands: ["drone"];
    readonly defaultWand: "drone";
}];
export declare const FAIRY_MODE_IDS: ("default" | "orchestrator" | "drone")[];
export declare const FAIRY_MODE_DEFINITIONS_MAP: {
    [k: string]: {
        readonly id: "default";
        readonly availableWands: ("default" | "personality" | "pen" | "god" | "destroy" | "mouth" | "diagram" | "blindfold")[];
        readonly defaultWand: "default";
    } | {
        readonly id: "orchestrator";
        readonly availableWands: ["orchestrator"];
        readonly defaultWand: "orchestrator";
    } | {
        readonly id: "drone";
        readonly availableWands: ["drone"];
        readonly defaultWand: "drone";
    };
};
export declare function getFairyMode(id: FairyMode['id']): FairyMode;
//# sourceMappingURL=FairyMode.d.ts.map