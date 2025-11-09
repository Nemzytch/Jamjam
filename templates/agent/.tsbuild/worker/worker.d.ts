import { WorkerEntrypoint } from 'cloudflare:workers';
import { Environment } from './environment';
export default class extends WorkerEntrypoint<Environment> {
    fetch(request: Request): Promise<Response>;
}
export { AgentDurableObject } from './do/AgentDurableObject';
//# sourceMappingURL=worker.d.ts.map