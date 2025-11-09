import { Row } from '@rocicorp/zero';
import { IndexKey } from '@tldraw/utils';
export interface ZColumn {
    optional?: boolean;
    type: 'string' | 'number' | 'boolean';
}
export declare const user: import("@rocicorp/zero").TableBuilderWithColumns<{
    name: "user";
    columns: {
        readonly id: {
            type: "string";
            optional: false;
            customType: string;
        };
        readonly name: {
            type: "string";
            optional: false;
            customType: string;
        };
        readonly email: {
            type: "string";
            optional: false;
            customType: string;
        };
        readonly avatar: {
            type: "string";
            optional: false;
            customType: string;
        };
        readonly color: {
            type: "string";
            optional: false;
            customType: string;
        };
        readonly exportFormat: {
            type: "string";
            optional: false;
            customType: string;
        };
        readonly exportTheme: {
            type: "string";
            optional: false;
            customType: string;
        };
        readonly exportBackground: {
            type: "boolean";
            optional: false;
            customType: boolean;
        };
        readonly exportPadding: {
            type: "boolean";
            optional: false;
            customType: boolean;
        };
        readonly createdAt: {
            type: "number";
            optional: false;
            customType: number;
        };
        readonly updatedAt: {
            type: "number";
            optional: false;
            customType: number;
        };
        readonly flags: {
            type: "string";
            optional: false;
            customType: string;
        };
        readonly locale: Omit<{
            type: "string";
            optional: false;
            customType: string;
        }, "optional"> & {
            optional: true;
        };
        readonly animationSpeed: Omit<{
            type: "number";
            optional: false;
            customType: number;
        }, "optional"> & {
            optional: true;
        };
        readonly areKeyboardShortcutsEnabled: Omit<{
            type: "boolean";
            optional: false;
            customType: boolean;
        }, "optional"> & {
            optional: true;
        };
        readonly edgeScrollSpeed: Omit<{
            type: "number";
            optional: false;
            customType: number;
        }, "optional"> & {
            optional: true;
        };
        readonly colorScheme: Omit<{
            type: "string";
            optional: false;
            customType: string;
        }, "optional"> & {
            optional: true;
        };
        readonly isSnapMode: Omit<{
            type: "boolean";
            optional: false;
            customType: boolean;
        }, "optional"> & {
            optional: true;
        };
        readonly isWrapMode: Omit<{
            type: "boolean";
            optional: false;
            customType: boolean;
        }, "optional"> & {
            optional: true;
        };
        readonly isDynamicSizeMode: Omit<{
            type: "boolean";
            optional: false;
            customType: boolean;
        }, "optional"> & {
            optional: true;
        };
        readonly isPasteAtCursorMode: Omit<{
            type: "boolean";
            optional: false;
            customType: boolean;
        }, "optional"> & {
            optional: true;
        };
        readonly inputMode: Omit<{
            type: "string";
            optional: false;
            customType: string;
        }, "optional"> & {
            optional: true;
        };
        readonly enhancedA11yMode: Omit<{
            type: "boolean";
            optional: false;
            customType: boolean;
        }, "optional"> & {
            optional: true;
        };
        readonly allowAnalyticsCookie: Omit<{
            type: "boolean";
            optional: false;
            customType: boolean;
        }, "optional"> & {
            optional: true;
        };
    };
    primaryKey: readonly [string, ...string[]];
} & {
    primaryKey: ["id"];
}>;
export declare const file_state: import("@rocicorp/zero").TableBuilderWithColumns<{
    name: "file_state";
    columns: {
        readonly userId: {
            type: "string";
            optional: false;
            customType: string;
        };
        readonly fileId: {
            type: "string";
            optional: false;
            customType: string;
        };
        readonly firstVisitAt: Omit<{
            type: "number";
            optional: false;
            customType: number;
        }, "optional"> & {
            optional: true;
        };
        readonly lastEditAt: Omit<{
            type: "number";
            optional: false;
            customType: number;
        }, "optional"> & {
            optional: true;
        };
        readonly lastSessionState: Omit<{
            type: "string";
            optional: false;
            customType: string;
        }, "optional"> & {
            optional: true;
        };
        readonly lastVisitAt: Omit<{
            type: "number";
            optional: false;
            customType: number;
        }, "optional"> & {
            optional: true;
        };
        readonly isFileOwner: Omit<{
            type: "boolean";
            optional: false;
            customType: boolean;
        }, "optional"> & {
            optional: true;
        };
        readonly isPinned: Omit<{
            type: "boolean";
            optional: false;
            customType: boolean;
        }, "optional"> & {
            optional: true;
        };
    };
    primaryKey: readonly [string, ...string[]];
} & {
    primaryKey: ["userId", "fileId"];
}>;
export declare const file: import("@rocicorp/zero").TableBuilderWithColumns<{
    name: "file";
    columns: {
        readonly id: {
            type: "string";
            optional: false;
            customType: string;
        };
        readonly name: {
            type: "string";
            optional: false;
            customType: string;
        };
        readonly ownerId: Omit<{
            type: "string";
            optional: false;
            customType: string;
        }, "optional"> & {
            optional: true;
        };
        readonly owningGroupId: Omit<{
            type: "string";
            optional: false;
            customType: string;
        }, "optional"> & {
            optional: true;
        };
        readonly ownerName: {
            type: "string";
            optional: false;
            customType: string;
        };
        readonly ownerAvatar: {
            type: "string";
            optional: false;
            customType: string;
        };
        readonly thumbnail: {
            type: "string";
            optional: false;
            customType: string;
        };
        readonly shared: {
            type: "boolean";
            optional: false;
            customType: boolean;
        };
        readonly sharedLinkType: {
            type: "string";
            optional: false;
            customType: string;
        };
        readonly published: {
            type: "boolean";
            optional: false;
            customType: boolean;
        };
        readonly lastPublished: {
            type: "number";
            optional: false;
            customType: number;
        };
        readonly publishedSlug: {
            type: "string";
            optional: false;
            customType: string;
        };
        readonly createdAt: {
            type: "number";
            optional: false;
            customType: number;
        };
        readonly updatedAt: {
            type: "number";
            optional: false;
            customType: number;
        };
        readonly isEmpty: {
            type: "boolean";
            optional: false;
            customType: boolean;
        };
        readonly isDeleted: {
            type: "boolean";
            optional: false;
            customType: boolean;
        };
        readonly createSource: Omit<{
            type: "string";
            optional: false;
            customType: string;
        }, "optional"> & {
            optional: true;
        };
    };
    primaryKey: readonly [string, ...string[]];
} & {
    primaryKey: ["id"];
}>;
export declare const group: import("@rocicorp/zero").TableBuilderWithColumns<{
    name: "group";
    columns: {
        readonly id: {
            type: "string";
            optional: false;
            customType: string;
        };
        readonly name: {
            type: "string";
            optional: false;
            customType: string;
        };
        readonly inviteSecret: Omit<{
            type: "string";
            optional: false;
            customType: string;
        }, "optional"> & {
            optional: true;
        };
        readonly isDeleted: {
            type: "boolean";
            optional: false;
            customType: boolean;
        };
        readonly createdAt: {
            type: "number";
            optional: false;
            customType: number;
        };
        readonly updatedAt: {
            type: "number";
            optional: false;
            customType: number;
        };
    };
    primaryKey: readonly [string, ...string[]];
} & {
    primaryKey: ["id"];
}>;
export declare const group_user: import("@rocicorp/zero").TableBuilderWithColumns<{
    name: "group_user";
    columns: {
        readonly userId: {
            type: "string";
            optional: false;
            customType: string;
        };
        readonly groupId: {
            type: "string";
            optional: false;
            customType: string;
        };
        readonly createdAt: {
            type: "number";
            optional: false;
            customType: number;
        };
        readonly updatedAt: {
            type: "number";
            optional: false;
            customType: number;
        };
        readonly role: {
            type: "string";
            optional: false;
            customType: "admin" | "owner";
        };
        readonly userName: {
            type: "string";
            optional: false;
            customType: string;
        };
        readonly userColor: {
            type: "string";
            optional: false;
            customType: string;
        };
        readonly index: {
            type: "string";
            optional: false;
            customType: IndexKey;
        };
    };
    primaryKey: readonly [string, ...string[]];
} & {
    primaryKey: ["userId", "groupId"];
}>;
export declare const group_file: import("@rocicorp/zero").TableBuilderWithColumns<{
    name: "group_file";
    columns: {
        readonly fileId: {
            type: "string";
            optional: false;
            customType: string;
        };
        readonly groupId: {
            type: "string";
            optional: false;
            customType: string;
        };
        readonly createdAt: {
            type: "number";
            optional: false;
            customType: number;
        };
        readonly updatedAt: {
            type: "number";
            optional: false;
            customType: number;
        };
        readonly index: Omit<{
            type: "string";
            optional: false;
            customType: IndexKey;
        }, "optional"> & {
            optional: true;
        };
    };
    primaryKey: readonly [string, ...string[]];
} & {
    primaryKey: ["fileId", "groupId"];
}>;
export declare const user_fairies: import("@rocicorp/zero").TableBuilderWithColumns<{
    name: "user_fairies";
    columns: {
        readonly userId: {
            type: "string";
            optional: false;
            customType: string;
        };
        readonly fairies: {
            type: "string";
            optional: false;
            customType: string;
        };
    };
    primaryKey: readonly [string, ...string[]];
} & {
    primaryKey: ["userId"];
}>;
export declare const file_fairies: import("@rocicorp/zero").TableBuilderWithColumns<{
    name: "file_fairies";
    columns: {
        readonly fileId: {
            type: "string";
            optional: false;
            customType: string;
        };
        readonly userId: {
            type: "string";
            optional: false;
            customType: string;
        };
        readonly fairyState: {
            type: "string";
            optional: false;
            customType: string;
        };
    };
    primaryKey: readonly [string, ...string[]];
} & {
    primaryKey: ["fileId", "userId"];
}>;
export type TlaFilePartial = Partial<TlaFile> & {
    id: TlaFile['id'];
};
export type TlaFileStatePartial = Partial<TlaFileState> & {
    fileId: TlaFileState['fileId'];
    userId: TlaFileState['userId'];
};
export type TlaUserPartial = Partial<TlaUser> & {
    id: TlaUser['id'];
};
export type TlaGroupPartial = Partial<TlaGroup> & {
    id: TlaGroup['id'];
};
export type TlaGroupUserPartial = Partial<TlaGroupUser> & {
    userId: TlaGroupUser['userId'];
    groupId: TlaGroupUser['groupId'];
};
export type TlaGroupFilePartial = Partial<TlaGroupFile> & {
    fileId: TlaGroupFile['fileId'];
    groupId: TlaGroupFile['groupId'];
};
export type TlaUserFairyPartial = Partial<TlaUserFairy> & {
    userId: TlaUserFairy['userId'];
};
export type TlaFileFairyPartial = Partial<TlaFileFairy> & {
    fileId: TlaFileFairy['fileId'];
    userId: TlaFileFairy['userId'];
};
export type TlaRow = TlaFile | TlaFileState | TlaUser | TlaGroup | TlaGroupUser | TlaGroupFile | TlaUserFairy | TlaFileFairy;
export type TlaRowPartial = TlaFilePartial | TlaFileStatePartial | TlaUserPartial | TlaGroupPartial | TlaGroupUserPartial | TlaGroupFilePartial | TlaUserFairyPartial | TlaFileFairyPartial;
export interface TlaUserMutationNumber {
    userId: string;
    mutationNumber: number;
}
export declare const immutableColumns: {
    readonly user: Set<"id" | "name" | "email" | "avatar" | "color" | "exportFormat" | "exportTheme" | "exportBackground" | "exportPadding" | "createdAt" | "updatedAt" | "flags" | "locale" | "animationSpeed" | "areKeyboardShortcutsEnabled" | "edgeScrollSpeed" | "colorScheme" | "isSnapMode" | "isWrapMode" | "isDynamicSizeMode" | "isPasteAtCursorMode" | "inputMode" | "enhancedA11yMode" | "allowAnalyticsCookie">;
    readonly file: Set<"id" | "name" | "createdAt" | "updatedAt" | "ownerName" | "ownerAvatar" | "thumbnail" | "shared" | "sharedLinkType" | "published" | "lastPublished" | "publishedSlug" | "isEmpty" | "isDeleted" | "ownerId" | "owningGroupId" | "createSource">;
    readonly file_state: Set<"userId" | "fileId" | "firstVisitAt" | "lastEditAt" | "lastSessionState" | "lastVisitAt" | "isFileOwner" | "isPinned">;
};
export declare function isColumnMutable(tableName: keyof typeof immutableColumns, column: string): boolean;
export interface TlaAsset {
    objectName: string;
    fileId: string;
    userId: string | null;
}
export interface DB {
    file: TlaFile;
    file_state: TlaFileState;
    user: TlaUser;
    group: TlaGroup;
    group_user: TlaGroupUser;
    group_file: TlaGroupFile;
    user_fairies: TlaUserFairy;
    file_fairies: TlaFileFairy;
    user_mutation_number: TlaUserMutationNumber;
    asset: TlaAsset;
}
export declare const schema: {
    tables: {
        readonly user: {
            name: "user";
            columns: {
                readonly id: {
                    type: "string";
                    optional: false;
                    customType: string;
                };
                readonly name: {
                    type: "string";
                    optional: false;
                    customType: string;
                };
                readonly email: {
                    type: "string";
                    optional: false;
                    customType: string;
                };
                readonly avatar: {
                    type: "string";
                    optional: false;
                    customType: string;
                };
                readonly color: {
                    type: "string";
                    optional: false;
                    customType: string;
                };
                readonly exportFormat: {
                    type: "string";
                    optional: false;
                    customType: string;
                };
                readonly exportTheme: {
                    type: "string";
                    optional: false;
                    customType: string;
                };
                readonly exportBackground: {
                    type: "boolean";
                    optional: false;
                    customType: boolean;
                };
                readonly exportPadding: {
                    type: "boolean";
                    optional: false;
                    customType: boolean;
                };
                readonly createdAt: {
                    type: "number";
                    optional: false;
                    customType: number;
                };
                readonly updatedAt: {
                    type: "number";
                    optional: false;
                    customType: number;
                };
                readonly flags: {
                    type: "string";
                    optional: false;
                    customType: string;
                };
                readonly locale: Omit<{
                    type: "string";
                    optional: false;
                    customType: string;
                }, "optional"> & {
                    optional: true;
                };
                readonly animationSpeed: Omit<{
                    type: "number";
                    optional: false;
                    customType: number;
                }, "optional"> & {
                    optional: true;
                };
                readonly areKeyboardShortcutsEnabled: Omit<{
                    type: "boolean";
                    optional: false;
                    customType: boolean;
                }, "optional"> & {
                    optional: true;
                };
                readonly edgeScrollSpeed: Omit<{
                    type: "number";
                    optional: false;
                    customType: number;
                }, "optional"> & {
                    optional: true;
                };
                readonly colorScheme: Omit<{
                    type: "string";
                    optional: false;
                    customType: string;
                }, "optional"> & {
                    optional: true;
                };
                readonly isSnapMode: Omit<{
                    type: "boolean";
                    optional: false;
                    customType: boolean;
                }, "optional"> & {
                    optional: true;
                };
                readonly isWrapMode: Omit<{
                    type: "boolean";
                    optional: false;
                    customType: boolean;
                }, "optional"> & {
                    optional: true;
                };
                readonly isDynamicSizeMode: Omit<{
                    type: "boolean";
                    optional: false;
                    customType: boolean;
                }, "optional"> & {
                    optional: true;
                };
                readonly isPasteAtCursorMode: Omit<{
                    type: "boolean";
                    optional: false;
                    customType: boolean;
                }, "optional"> & {
                    optional: true;
                };
                readonly inputMode: Omit<{
                    type: "string";
                    optional: false;
                    customType: string;
                }, "optional"> & {
                    optional: true;
                };
                readonly enhancedA11yMode: Omit<{
                    type: "boolean";
                    optional: false;
                    customType: boolean;
                }, "optional"> & {
                    optional: true;
                };
                readonly allowAnalyticsCookie: Omit<{
                    type: "boolean";
                    optional: false;
                    customType: boolean;
                }, "optional"> & {
                    optional: true;
                };
            };
            primaryKey: readonly [string, ...string[]];
        } & {
            primaryKey: ["id"];
        };
        readonly file_state: {
            name: "file_state";
            columns: {
                readonly userId: {
                    type: "string";
                    optional: false;
                    customType: string;
                };
                readonly fileId: {
                    type: "string";
                    optional: false;
                    customType: string;
                };
                readonly firstVisitAt: Omit<{
                    type: "number";
                    optional: false;
                    customType: number;
                }, "optional"> & {
                    optional: true;
                };
                readonly lastEditAt: Omit<{
                    type: "number";
                    optional: false;
                    customType: number;
                }, "optional"> & {
                    optional: true;
                };
                readonly lastSessionState: Omit<{
                    type: "string";
                    optional: false;
                    customType: string;
                }, "optional"> & {
                    optional: true;
                };
                readonly lastVisitAt: Omit<{
                    type: "number";
                    optional: false;
                    customType: number;
                }, "optional"> & {
                    optional: true;
                };
                readonly isFileOwner: Omit<{
                    type: "boolean";
                    optional: false;
                    customType: boolean;
                }, "optional"> & {
                    optional: true;
                };
                readonly isPinned: Omit<{
                    type: "boolean";
                    optional: false;
                    customType: boolean;
                }, "optional"> & {
                    optional: true;
                };
            };
            primaryKey: readonly [string, ...string[]];
        } & {
            primaryKey: ["userId", "fileId"];
        };
        readonly file: {
            name: "file";
            columns: {
                readonly id: {
                    type: "string";
                    optional: false;
                    customType: string;
                };
                readonly name: {
                    type: "string";
                    optional: false;
                    customType: string;
                };
                readonly ownerId: Omit<{
                    type: "string";
                    optional: false;
                    customType: string;
                }, "optional"> & {
                    optional: true;
                };
                readonly owningGroupId: Omit<{
                    type: "string";
                    optional: false;
                    customType: string;
                }, "optional"> & {
                    optional: true;
                };
                readonly ownerName: {
                    type: "string";
                    optional: false;
                    customType: string;
                };
                readonly ownerAvatar: {
                    type: "string";
                    optional: false;
                    customType: string;
                };
                readonly thumbnail: {
                    type: "string";
                    optional: false;
                    customType: string;
                };
                readonly shared: {
                    type: "boolean";
                    optional: false;
                    customType: boolean;
                };
                readonly sharedLinkType: {
                    type: "string";
                    optional: false;
                    customType: string;
                };
                readonly published: {
                    type: "boolean";
                    optional: false;
                    customType: boolean;
                };
                readonly lastPublished: {
                    type: "number";
                    optional: false;
                    customType: number;
                };
                readonly publishedSlug: {
                    type: "string";
                    optional: false;
                    customType: string;
                };
                readonly createdAt: {
                    type: "number";
                    optional: false;
                    customType: number;
                };
                readonly updatedAt: {
                    type: "number";
                    optional: false;
                    customType: number;
                };
                readonly isEmpty: {
                    type: "boolean";
                    optional: false;
                    customType: boolean;
                };
                readonly isDeleted: {
                    type: "boolean";
                    optional: false;
                    customType: boolean;
                };
                readonly createSource: Omit<{
                    type: "string";
                    optional: false;
                    customType: string;
                }, "optional"> & {
                    optional: true;
                };
            };
            primaryKey: readonly [string, ...string[]];
        } & {
            primaryKey: ["id"];
        };
        readonly group: {
            name: "group";
            columns: {
                readonly id: {
                    type: "string";
                    optional: false;
                    customType: string;
                };
                readonly name: {
                    type: "string";
                    optional: false;
                    customType: string;
                };
                readonly inviteSecret: Omit<{
                    type: "string";
                    optional: false;
                    customType: string;
                }, "optional"> & {
                    optional: true;
                };
                readonly isDeleted: {
                    type: "boolean";
                    optional: false;
                    customType: boolean;
                };
                readonly createdAt: {
                    type: "number";
                    optional: false;
                    customType: number;
                };
                readonly updatedAt: {
                    type: "number";
                    optional: false;
                    customType: number;
                };
            };
            primaryKey: readonly [string, ...string[]];
        } & {
            primaryKey: ["id"];
        };
        readonly group_user: {
            name: "group_user";
            columns: {
                readonly userId: {
                    type: "string";
                    optional: false;
                    customType: string;
                };
                readonly groupId: {
                    type: "string";
                    optional: false;
                    customType: string;
                };
                readonly createdAt: {
                    type: "number";
                    optional: false;
                    customType: number;
                };
                readonly updatedAt: {
                    type: "number";
                    optional: false;
                    customType: number;
                };
                readonly role: {
                    type: "string";
                    optional: false;
                    customType: "admin" | "owner";
                };
                readonly userName: {
                    type: "string";
                    optional: false;
                    customType: string;
                };
                readonly userColor: {
                    type: "string";
                    optional: false;
                    customType: string;
                };
                readonly index: {
                    type: "string";
                    optional: false;
                    customType: IndexKey;
                };
            };
            primaryKey: readonly [string, ...string[]];
        } & {
            primaryKey: ["userId", "groupId"];
        };
        readonly group_file: {
            name: "group_file";
            columns: {
                readonly fileId: {
                    type: "string";
                    optional: false;
                    customType: string;
                };
                readonly groupId: {
                    type: "string";
                    optional: false;
                    customType: string;
                };
                readonly createdAt: {
                    type: "number";
                    optional: false;
                    customType: number;
                };
                readonly updatedAt: {
                    type: "number";
                    optional: false;
                    customType: number;
                };
                readonly index: Omit<{
                    type: "string";
                    optional: false;
                    customType: IndexKey;
                }, "optional"> & {
                    optional: true;
                };
            };
            primaryKey: readonly [string, ...string[]];
        } & {
            primaryKey: ["fileId", "groupId"];
        };
        readonly user_fairies: {
            name: "user_fairies";
            columns: {
                readonly userId: {
                    type: "string";
                    optional: false;
                    customType: string;
                };
                readonly fairies: {
                    type: "string";
                    optional: false;
                    customType: string;
                };
            };
            primaryKey: readonly [string, ...string[]];
        } & {
            primaryKey: ["userId"];
        };
        readonly file_fairies: {
            name: "file_fairies";
            columns: {
                readonly fileId: {
                    type: "string";
                    optional: false;
                    customType: string;
                };
                readonly userId: {
                    type: "string";
                    optional: false;
                    customType: string;
                };
                readonly fairyState: {
                    type: "string";
                    optional: false;
                    customType: string;
                };
            };
            primaryKey: readonly [string, ...string[]];
        } & {
            primaryKey: ["fileId", "userId"];
        };
    };
    relationships: {
        readonly file_state: {
            file: [{
                readonly sourceField: string[];
                readonly destField: ("id" | "name" | "createdAt" | "updatedAt" | "ownerName" | "ownerAvatar" | "thumbnail" | "shared" | "sharedLinkType" | "published" | "lastPublished" | "publishedSlug" | "isEmpty" | "isDeleted" | "ownerId" | "owningGroupId" | "createSource")[];
                readonly destSchema: "file";
                readonly cardinality: "one";
            }];
            user: [{
                readonly sourceField: string[];
                readonly destField: ("id" | "name" | "email" | "avatar" | "color" | "exportFormat" | "exportTheme" | "exportBackground" | "exportPadding" | "createdAt" | "updatedAt" | "flags" | "locale" | "animationSpeed" | "areKeyboardShortcutsEnabled" | "edgeScrollSpeed" | "colorScheme" | "isSnapMode" | "isWrapMode" | "isDynamicSizeMode" | "isPasteAtCursorMode" | "inputMode" | "enhancedA11yMode" | "allowAnalyticsCookie")[];
                readonly destSchema: "user";
                readonly cardinality: "one";
            }];
        };
        readonly file: {
            owner: [{
                readonly sourceField: string[];
                readonly destField: ("id" | "name" | "email" | "avatar" | "color" | "exportFormat" | "exportTheme" | "exportBackground" | "exportPadding" | "createdAt" | "updatedAt" | "flags" | "locale" | "animationSpeed" | "areKeyboardShortcutsEnabled" | "edgeScrollSpeed" | "colorScheme" | "isSnapMode" | "isWrapMode" | "isDynamicSizeMode" | "isPasteAtCursorMode" | "inputMode" | "enhancedA11yMode" | "allowAnalyticsCookie")[];
                readonly destSchema: "user";
                readonly cardinality: "one";
            }];
            states: [{
                readonly sourceField: string[];
                readonly destField: ("userId" | "fileId" | "firstVisitAt" | "lastEditAt" | "lastSessionState" | "lastVisitAt" | "isFileOwner" | "isPinned")[];
                readonly destSchema: "file_state";
                readonly cardinality: "many";
            }];
            groupFiles: [{
                readonly sourceField: string[];
                readonly destField: ("createdAt" | "updatedAt" | "fileId" | "groupId" | "index")[];
                readonly destSchema: "group_file";
                readonly cardinality: "many";
            }];
        };
        readonly group: {
            groupMembers: [{
                readonly sourceField: string[];
                readonly destField: ("createdAt" | "updatedAt" | "userId" | "groupId" | "userName" | "userColor" | "role" | "index")[];
                readonly destSchema: "group_user";
                readonly cardinality: "many";
            }];
            groupFiles: [{
                readonly sourceField: string[];
                readonly destField: ("createdAt" | "updatedAt" | "fileId" | "groupId" | "index")[];
                readonly destSchema: "group_file";
                readonly cardinality: "many";
            }];
        };
        readonly group_user: {
            user: [{
                readonly sourceField: string[];
                readonly destField: ("id" | "name" | "email" | "avatar" | "color" | "exportFormat" | "exportTheme" | "exportBackground" | "exportPadding" | "createdAt" | "updatedAt" | "flags" | "locale" | "animationSpeed" | "areKeyboardShortcutsEnabled" | "edgeScrollSpeed" | "colorScheme" | "isSnapMode" | "isWrapMode" | "isDynamicSizeMode" | "isPasteAtCursorMode" | "inputMode" | "enhancedA11yMode" | "allowAnalyticsCookie")[];
                readonly destSchema: "user";
                readonly cardinality: "one";
            }];
            group: [{
                readonly sourceField: string[];
                readonly destField: ("id" | "name" | "createdAt" | "updatedAt" | "isDeleted" | "inviteSecret")[];
                readonly destSchema: "group";
                readonly cardinality: "one";
            }];
            groupFiles: [{
                readonly sourceField: string[];
                readonly destField: ("createdAt" | "updatedAt" | "fileId" | "groupId" | "index")[];
                readonly destSchema: "group_file";
                readonly cardinality: "many";
            }];
            groupMembers: [{
                readonly sourceField: string[];
                readonly destField: ("createdAt" | "updatedAt" | "userId" | "groupId" | "userName" | "userColor" | "role" | "index")[];
                readonly destSchema: "group_user";
                readonly cardinality: "many";
            }];
        };
        readonly group_file: {
            file: [{
                readonly sourceField: string[];
                readonly destField: ("id" | "name" | "createdAt" | "updatedAt" | "ownerName" | "ownerAvatar" | "thumbnail" | "shared" | "sharedLinkType" | "published" | "lastPublished" | "publishedSlug" | "isEmpty" | "isDeleted" | "ownerId" | "owningGroupId" | "createSource")[];
                readonly destSchema: "file";
                readonly cardinality: "one";
            }];
            group: [{
                readonly sourceField: string[];
                readonly destField: ("id" | "name" | "createdAt" | "updatedAt" | "isDeleted" | "inviteSecret")[];
                readonly destSchema: "group";
                readonly cardinality: "one";
            }];
            groupMembers: [{
                readonly sourceField: string[];
                readonly destField: ("createdAt" | "updatedAt" | "userId" | "groupId" | "userName" | "userColor" | "role" | "index")[];
                readonly destSchema: "group_user";
                readonly cardinality: "many";
            }];
        };
    };
};
export type TlaSchema = typeof schema;
export type TlaUser = Row<typeof schema.tables.user>;
export type TlaFile = Row<typeof schema.tables.file>;
export type TlaFileState = Row<typeof schema.tables.file_state>;
export type TlaGroup = Row<typeof schema.tables.group>;
export type TlaGroupUser = Row<typeof schema.tables.group_user>;
export type TlaGroupFile = Row<typeof schema.tables.group_file>;
export type TlaUserFairy = Row<typeof schema.tables.user_fairies>;
export type TlaFileFairy = Row<typeof schema.tables.file_fairies>;
export declare const permissions: Promise<{
    tables: Record<string, {
        row?: {
            select?: ["allow", import("@rocicorp/zero").Condition][] | undefined;
            insert?: ["allow", import("@rocicorp/zero").Condition][] | undefined;
            update?: {
                preMutation?: ["allow", import("@rocicorp/zero").Condition][] | undefined;
                postMutation?: ["allow", import("@rocicorp/zero").Condition][] | undefined;
            } | undefined;
            delete?: ["allow", import("@rocicorp/zero").Condition][] | undefined;
        } | undefined;
        cell?: Record<string, {
            select?: ["allow", import("@rocicorp/zero").Condition][] | undefined;
            insert?: ["allow", import("@rocicorp/zero").Condition][] | undefined;
            update?: {
                preMutation?: ["allow", import("@rocicorp/zero").Condition][] | undefined;
                postMutation?: ["allow", import("@rocicorp/zero").Condition][] | undefined;
            } | undefined;
            delete?: ["allow", import("@rocicorp/zero").Condition][] | undefined;
        }> | undefined;
    }>;
} | undefined>;
export declare const TlaFlags: {
    groups_backend: "groups_backend";
};
export type TlaFlags = keyof typeof TlaFlags;
//# sourceMappingURL=tlaSchema.d.ts.map