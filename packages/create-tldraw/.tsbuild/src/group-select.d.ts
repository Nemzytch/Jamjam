/*!
 * This is a fork of @clack/prompts's select prompt, but with the ability to group options by a string.
 * MIT License: https://github.com/bombshell-dev/clack/blob/1adb270af5509ead3d22c4fa602b465f39c7a8c2/packages/prompts/LICENSE
 * Copyright (c) Nate Moore
 * https://github.com/bombshell-dev/clack/blob/1adb270af5509ead3d22c4fa602b465f39c7a8c2/packages/prompts/src/select.ts
 */
import { Option, SelectOptions } from '@clack/prompts';
export type GroupSelectOption<Value> = Option<Value> & {
    group?: string;
    hint: string;
};
export interface GroupSelectOptions<Value> extends SelectOptions<Value> {
    options: GroupSelectOption<Value>[];
}
export declare function groupSelect<Value>(opts: GroupSelectOptions<Value>): Promise<Value | symbol>;
//# sourceMappingURL=group-select.d.ts.map