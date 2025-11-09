import { AnthropicProvider } from '@ai-sdk/anthropic';
import { GoogleGenerativeAIProvider } from '@ai-sdk/google';
import { OpenAIProvider } from '@ai-sdk/openai';
import { LanguageModel } from 'ai';
import { AgentAction } from '../../shared/types/AgentAction';
import { AgentPrompt } from '../../shared/types/AgentPrompt';
import { Streaming } from '../../shared/types/Streaming';
import { Environment } from '../environment';
import { AgentModelName } from '../models';
export declare class AgentService {
    openai: OpenAIProvider;
    anthropic: AnthropicProvider;
    google: GoogleGenerativeAIProvider;
    constructor(env: Environment);
    getModel(modelName: AgentModelName): LanguageModel;
    stream(prompt: AgentPrompt): AsyncGenerator<Streaming<AgentAction>>;
}
//# sourceMappingURL=AgentService.d.ts.map