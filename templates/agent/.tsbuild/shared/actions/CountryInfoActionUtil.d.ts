import { JsonValue } from 'tldraw';
import z from 'zod';
import { Streaming } from '../types/Streaming';
import { AgentActionUtil } from './AgentActionUtil';
declare const CountryInfoAction: z.ZodObject<{
    _type: z.ZodLiteral<"countryInfo">;
    code: z.ZodString;
}, z.core.$strip>;
type CountryInfoAction = z.infer<typeof CountryInfoAction>;
export declare class CountryInfoActionUtil extends AgentActionUtil<CountryInfoAction> {
    static type: "countryInfo";
    getSchema(): z.ZodObject<{
        _type: z.ZodLiteral<"countryInfo">;
        code: z.ZodString;
    }, z.core.$strip>;
    getInfo(action: Streaming<CountryInfoAction>): {
        icon: "search";
        description: string;
    };
    applyAction(action: Streaming<CountryInfoAction>): Promise<void>;
}
export declare function fetchCountryInfo(code: string): Promise<JsonValue>;
export {};
//# sourceMappingURL=CountryInfoActionUtil.d.ts.map