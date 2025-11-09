export declare function nicelog(...args: unknown[]): void;
export declare function isDirEmpty(path: string): boolean;
export declare function emptyDir(dir: string): void;
export declare function pathToName(path: string): string;
export declare function formatTargetDir(targetDir: string): string;
export declare function isValidPackageName(projectName: string): boolean;
export declare function toValidPackageName(projectName: string): string;
export declare function cancel(): never;
export declare function uncancel<T>(promise: Promise<T | symbol>): Promise<T>;
export type PackageManager = 'npm' | 'pnpm' | 'yarn';
export declare function getPackageManager(): PackageManager;
export declare function getInstallCommand(manager: PackageManager): string;
export declare function getRunCommand(manager: PackageManager, command: string): string;
//# sourceMappingURL=utils.d.ts.map