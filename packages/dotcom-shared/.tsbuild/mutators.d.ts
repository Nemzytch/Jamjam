import type { Transaction } from '@rocicorp/zero/out/zql/src/mutate/custom';
import { IndexKey } from '@tldraw/utils';
import { TlaFile, TlaFilePartial, TlaFileState, TlaFileStatePartial, TlaUser, TlaUserPartial } from './tlaSchema';
export type TlaMutators = ReturnType<typeof createMutators>;
export declare function createMutators(userId: string): {
    readonly user: {
        /** @deprecated */
        readonly insert: (tx: Transaction<{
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
        }>, user: TlaUser) => Promise<void>;
        readonly update: (tx: Transaction<{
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
        }>, user: TlaUserPartial) => Promise<void>;
        readonly updateFairyConfig: (tx: Transaction<{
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
        }>, { id, properties }: {
            id: string;
            properties: object;
        }) => Promise<void>;
        readonly deleteFairyConfig: (tx: Transaction<{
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
        }>, { id }: {
            id: string;
        }) => Promise<void>;
        readonly deleteAllFairyConfigs: (tx: Transaction<{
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
        }>) => Promise<void>;
    };
    readonly file: {
        /** @deprecated */
        readonly insertWithFileState: (tx: Transaction<{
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
        }>, { file, fileState }: {
            file: TlaFile;
            fileState: TlaFileState;
        }) => Promise<void>;
        /** @deprecated */
        readonly deleteOrForget: (tx: Transaction<{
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
        }>, { id }: {
            id: string;
        }) => Promise<void>;
        readonly update: (tx: Transaction<{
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
        }>, _file: TlaFilePartial) => Promise<void>;
    };
    readonly file_state: {
        /** @deprecated now update creates if not exists */
        readonly insert: (tx: Transaction<{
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
        }>, fileState: TlaFileState) => Promise<void>;
        readonly update: (tx: Transaction<{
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
        }>, props: TlaFileStatePartial) => Promise<void>;
        readonly updateFairies: (tx: Transaction<{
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
        }>, { fileId, fairyState }: {
            fileId: string;
            fairyState: string;
        }) => Promise<void>;
    };
    /** @deprecated */
    readonly init: (tx: Transaction<{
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
    }>, { user, time }: {
        user: TlaUser;
        time: number;
    }) => Promise<void>;
    readonly createFile: (tx: Transaction<{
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
    }>, { fileId, groupId, name, time, createSource, }: {
        fileId: string;
        groupId: string;
        name: string;
        time: number;
        createSource: string | null;
    }) => Promise<void>;
    readonly pinFile: (tx: Transaction<{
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
    }>, { fileId, groupId, index }: {
        fileId: string;
        groupId: string;
        index?: IndexKey;
    }) => Promise<void>;
    readonly unpinFile: (tx: Transaction<{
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
    }>, { fileId, groupId }: {
        fileId: string;
        groupId: string;
    }) => Promise<void>;
    readonly removeFileFromGroup: (tx: Transaction<{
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
    }>, { fileId, groupId }: {
        fileId: string;
        groupId: string;
    }) => Promise<void>;
    readonly onEnterFile: (tx: Transaction<{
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
    }>, { fileId, time }: {
        fileId: string;
        time: number;
    }) => Promise<void>;
};
//# sourceMappingURL=mutators.d.ts.map