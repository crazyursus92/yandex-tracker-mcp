import { z } from 'zod';
import type { TrackerClient } from '../tracker-client/index.js';
import type { ToolDefinition } from './types.js';
import { wrapExecute } from './types.js';

export function createCommentTools(client: TrackerClient): ToolDefinition[] {
  return [
    {
      name: 'issue_get_comments',
      description: 'Get all comments for a Yandex Tracker issue',
      schema: z.object({
        issue_id: z.string().describe('Issue key (e.g., "MYQUEUE-42")'),
      }),
      execute: wrapExecute(async (args: { issue_id: string }) => {
        return client.issues.getComments(args.issue_id);
      }),
    },
    {
      name: 'issue_create_comment',
      description: 'Create a comment on a Yandex Tracker issue',
      schema: z.object({
        issue_id: z.string().describe('Issue key'),
        text: z.string().describe('Comment text'),
      }),
      execute: wrapExecute(async (args: { issue_id: string; text: string }) => {
        return client.issues.createComment(args.issue_id, { text: args.text });
      }),
    },
    {
      name: 'issue_update_comment',
      description: 'Update an existing comment on a Yandex Tracker issue',
      schema: z.object({
        issue_id: z.string().describe('Issue key'),
        comment_id: z.string().describe('Comment ID'),
        text: z.string().describe('New comment text'),
      }),
      execute: wrapExecute(async (args: { issue_id: string; comment_id: string; text: string }) => {
        return client.issues.updateComment(args.issue_id, args.comment_id, { text: args.text });
      }),
    },
    {
      name: 'issue_delete_comment',
      description: 'Delete a comment from a Yandex Tracker issue',
      schema: z.object({
        issue_id: z.string().describe('Issue key'),
        comment_id: z.string().describe('Comment ID'),
      }),
      execute: wrapExecute(async (args: { issue_id: string; comment_id: string }) => {
        await client.issues.deleteComment(args.issue_id, args.comment_id);
        return { success: true, message: 'Comment deleted' };
      }),
    },
  ];
}
