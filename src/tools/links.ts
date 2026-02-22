import { z } from 'zod';
import type { TrackerClient } from '../tracker-client/index.js';
import type { ToolDefinition } from './types.js';
import { wrapExecute } from './types.js';

export function createLinkTools(client: TrackerClient): ToolDefinition[] {
  return [
    {
      name: 'issue_get_links',
      description: 'Get all related links for a Yandex Tracker issue (parent, child, related, depends on, etc.)',
      schema: z.object({
        issue_id: z.string().describe('Issue key (e.g., "MYQUEUE-42")'),
      }),
      execute: wrapExecute(async (args: { issue_id: string }) => {
        return client.issues.getLinks(args.issue_id);
      }),
    },
  ];
}
