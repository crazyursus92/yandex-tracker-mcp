import { z } from 'zod';
import type { TrackerClient } from '../tracker-client/index.js';
import type { ToolDefinition } from './types.js';
import { wrapExecute } from './types.js';

export function createAttachmentTools(client: TrackerClient): ToolDefinition[] {
  return [
    {
      name: 'issue_get_attachments',
      description: 'Get all attachments for a Yandex Tracker issue',
      schema: z.object({
        issue_id: z.string().describe('Issue key (e.g., "MYQUEUE-42")'),
      }),
      execute: wrapExecute(async (args: { issue_id: string }) => {
        return client.issues.getAttachments(args.issue_id);
      }),
    },
  ];
}
