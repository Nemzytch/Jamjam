import { DurableObject } from 'cloudflare:workers';
import { Environment } from '../environment';
import { AgentService } from './AgentService';
export declare class AgentDurableObject extends DurableObject<Environment> {
    service: AgentService;
    constructor(ctx: DurableObjectState, env: Environment);
    private readonly router;
    fetch(request: Request): Response | Promise<Response>;
    /**
     * Stream changes from the model.
     *
     * @param request - The request object containing the prompt.
     * @returns A Promise that resolves to a Response object containing the streamed changes.
     */
    private stream;
}
//# sourceMappingURL=AgentDurableObject.d.ts.map