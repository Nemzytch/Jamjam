import { MigrationId } from '@tldraw/store';
export declare const testSchema: import("../createTLSchema").TLSchema;
export declare function getTestMigration(migrationId: MigrationId): {
    down: (stuff: any) => any;
    id: `${string}/${number}`;
    up: (stuff: any) => any;
};
//# sourceMappingURL=migrationTestUtils.d.ts.map