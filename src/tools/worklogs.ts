import { z } from 'zod';
import type { TrackerClient } from '../tracker-client/index.js';
import type { ToolDefinition } from './types.js';
import { wrapExecute } from './types.js';

export function createWorklogTools(client: TrackerClient): ToolDefinition[] {
  return [
    {
      name: 'issue_get_worklogs',
      description: 'Get worklogs (time tracking entries) for a Yandex Tracker issue',
      schema: z.object({
        issue_ids: z.array(z.string()).describe('Array of issue keys'),
      }),
      execute: wrapExecute(async (args: { issue_ids: string[] }) => {
        const allWorklogs: any[] = [];
        for (const issueId of args.issue_ids) {
          const worklogs = await client.issues.getWorklogs(issueId);
          allWorklogs.push(...(Array.isArray(worklogs) ? worklogs : []));
        }
        return allWorklogs;
      }),
    },
  ];
}
