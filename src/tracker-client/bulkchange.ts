import type { TrackerClient } from './client.js';
import type {
  BulkChange,
  BulkUpdateParams,
  BulkTransitionParams,
  BulkMoveParams,
} from './types.js';

export class BulkChangeManager {
  constructor(private client: TrackerClient) {}

  async update(params: BulkUpdateParams): Promise<BulkChange> {
    const issueKeys = params.issues.map((issue) =>
      typeof issue === 'string' ? issue : issue.key
    );

    const body: any = { issues: issueKeys };

    if (params.priority) body.priority = params.priority;
    if (params.tags) body.tags = params.tags;
    if (params.assignee) {
      body.assignee = typeof params.assignee === 'string' ? params.assignee : params.assignee.login;
    }

    Object.keys(params).forEach((key) => {
      if (!['issues', 'priority', 'tags', 'assignee'].includes(key)) {
        body[key] = params[key as keyof BulkUpdateParams];
      }
    });

    return this.client.request<BulkChange>('POST', '/v2/bulkchange/_update', body);
  }

  async transition(params: BulkTransitionParams): Promise<BulkChange> {
    const issueKeys = params.issues.map((issue) =>
      typeof issue === 'string' ? issue : issue.key
    );

    const body: any = {
      issues: issueKeys,
      transition: params.transition,
    };

    if (params.priority) body.priority = params.priority;
    if (params.comment) body.comment = params.comment;

    Object.keys(params).forEach((key) => {
      if (!['issues', 'transition', 'priority', 'comment'].includes(key)) {
        body[key] = params[key as keyof BulkTransitionParams];
      }
    });

    return this.client.request<BulkChange>('POST', '/v2/bulkchange/_transition', body);
  }

  async move(params: BulkMoveParams): Promise<BulkChange> {
    const issueKeys = params.issues.map((issue) =>
      typeof issue === 'string' ? issue : issue.key
    );

    return this.client.request<BulkChange>('POST', '/v2/bulkchange/_move', {
      issues: issueKeys,
      queue: params.queue,
    });
  }
}
