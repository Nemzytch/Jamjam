import z from 'zod';
import { AgentHelpers } from '../AgentHelpers';
import { Streaming } from '../types/Streaming';
import { AgentActionUtil } from './AgentActionUtil';
declare const RandomWikipediaArticleAction: z.ZodObject<{
    _type: z.ZodLiteral<"getInspiration">;
}, z.core.$strip>;
type RandomWikipediaArticleAction = z.infer<typeof RandomWikipediaArticleAction>;
export declare class RandomWikipediaArticleActionUtil extends AgentActionUtil<RandomWikipediaArticleAction> {
    static type: "getInspiration";
    getSchema(): z.ZodObject<{
        _type: z.ZodLiteral<"getInspiration">;
    }, z.core.$strip>;
    getInfo(action: Streaming<RandomWikipediaArticleAction>): {
        icon: "search";
        description: string;
    };
    applyAction(action: Streaming<RandomWikipediaArticleAction>, _helpers: AgentHelpers): Promise<void>;
}
export declare function fetchRandomWikipediaArticle(): Promise<{
    title: string;
    extract: string;
    url: string;
    pageId: number;
}>;
export {};
//# sourceMappingURL=RandomWikipediaArticleActionUtil.d.ts.map