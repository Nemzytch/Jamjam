/*!
 * This is a fork of wrap-ansi, adding the ability to customize the string inserted at the start of each wrapped line.
 * MIT License: https://github.com/chalk/wrap-ansi/blob/163b878a6eb5d8c32b7bbea65036eeadc0e4def9/license
 * Copyright (c) Sindre Sorhus <sindresorhus@gmail.com> (https://sindresorhus.com)
 * https://github.com/chalk/wrap-ansi/blob/163b878a6eb5d8c32b7bbea65036eeadc0e4def9/index.js
 */
interface WrapAnsiOptions {
    trim?: boolean;
    wordWrap?: boolean;
    hard?: boolean;
    indent?: string;
}
export declare function wrapAnsi(string: string, columns: number, options: WrapAnsiOptions): string;
export {};
//# sourceMappingURL=wrap-ansi.d.ts.map